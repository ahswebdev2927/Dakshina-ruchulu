'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Trash2,
  LogOut,
  ExternalLink,
  UploadCloud,
  Loader2,
  CheckCircle2,
  Eye,
  EyeOff,
  Images,
  AlertTriangle,
} from 'lucide-react';
import type { DbProduct } from '@/lib/db';

const CATEGORIES = [
  { value: 'snacks', label: 'Snacks & Savouries' },
  { value: 'chikkis', label: 'Traditional Chikkis' },
  { value: 'pickles', label: 'Pickles (Veg & Non-Veg)' },
  { value: 'masalas', label: 'Masalas & Podis' },
  { value: 'millets', label: 'Millets & Health' },
  { value: 'staples', label: 'Kitchen Staples & Rice' },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [products, setProducts] = useState<DbProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState('all');

  // Upload state
  const [uploadCategory, setUploadCategory] = useState('snacks');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [toast, setToast] = useState('');

  // Delete confirmation
  const [deleteTarget, setDeleteTarget] = useState<DbProduct | null>(null);
  const [deleting, setDeleting] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/products');
      if (res.status === 401) {
        router.push('/admin/login');
        return;
      }
      const data = await res.json();
      setProducts(data.products || []);
    } catch {
      showToast('Failed to load gallery.');
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  const handleFilesUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const files = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
    if (files.length === 0) {
      setUploadError('Please select valid image files (JPG, PNG, or WebP).');
      return;
    }

    const oversized = files.find((f) => f.size > 5 * 1024 * 1024);
    if (oversized) {
      setUploadError(`"${oversized.name}" exceeds 5 MB. Please upload images under 5 MB.`);
      return;
    }

    setUploadError('');
    setUploading(true);

    let successCount = 0;

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        setUploadProgress(`Uploading ${i + 1} of ${files.length}...`);

        // 1. Get Cloudinary signature
        const signRes = await fetch('/api/admin/cloudinary-sign', { method: 'POST' });
        if (!signRes.ok) {
          throw new Error('Failed to get Cloudinary upload signature.');
        }
        const { cloudName, apiKey, timestamp, folder, signature } = await signRes.json();

        // 2. Upload image directly to Cloudinary
        const formData = new FormData();
        formData.append('file', file);
        formData.append('api_key', apiKey);
        formData.append('timestamp', String(timestamp));
        formData.append('folder', folder);
        formData.append('signature', signature);

        const cloudRes = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
          {
            method: 'POST',
            body: formData,
          }
        );
        const cloudJson = await cloudRes.json();
        if (!cloudRes.ok) {
          throw new Error(cloudJson?.error?.message || 'Cloudinary upload failed.');
        }

        // 3. Save image to Turso under selected category
        const saveRes = await fetch('/api/admin/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            category: uploadCategory,
            image: cloudJson.secure_url,
            imagePublicId: cloudJson.public_id,
            isActive: true,
          }),
        });

        if (!saveRes.ok) {
          const errJson = await saveRes.json();
          throw new Error(errJson?.error || 'Failed to save image to database.');
        }

        successCount++;
      }

      await fetchProducts();
      setFilterCategory(uploadCategory);
      showToast(
        `${successCount} ${successCount === 1 ? 'image' : 'images'} added to ${
          CATEGORIES.find((c) => c.value === uploadCategory)?.label || uploadCategory
        }!`
      );
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
      setUploadProgress('');
    }
  };

  const handleToggleActive = async (product: DbProduct) => {
    try {
      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !product.isActive }),
      });
      if (res.ok) {
        setProducts((prev) =>
          prev.map((p) => (p.id === product.id ? { ...p, isActive: !p.isActive } : p))
        );
        showToast(product.isActive ? 'Image hidden from website' : 'Image is now visible');
      }
    } catch {
      showToast('Failed to update visibility.');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/products/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
        setDeleteTarget(null);
        showToast('Image deleted.');
      } else {
        showToast('Failed to delete image.');
      }
    } catch {
      showToast('Network error while deleting.');
    } finally {
      setDeleting(false);
    }
  };

  const getCount = (cat: string) =>
    cat === 'all' ? products.length : products.filter((p) => p.category === cat).length;

  const filteredProducts =
    filterCategory === 'all'
      ? products
      : products.filter((p) => p.category === filterCategory);

  return (
    <div className="min-h-screen bg-ivory-100 text-espresso-900">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 bg-burgundy-900 text-gold-200 border border-gold-400 px-4 py-3 rounded-xl shadow-xl text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-gold-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Admin Header */}
      <header className="bg-burgundy-950 text-ivory-100 border-b-2 border-gold-400/60 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative w-36 h-9">
              <Image
                src="/images/logo_white.png"
                alt="Dakshina Ruchulu"
                fill
                className="object-contain object-left"
              />
            </div>
            <span className="hidden sm:inline-block text-[11px] font-bold uppercase tracking-wider bg-gold-400/20 text-gold-300 border border-gold-400/40 px-2.5 py-0.5 rounded-full">
              Category Image Admin
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/products"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 hover:text-white border border-gold-400/40 px-3 py-1.5 rounded-lg transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View Live Gallery</span>
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 px-3 py-1.5 rounded-lg border border-white/15 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* UPLOAD IMAGES TO CATEGORY CARD */}
        <section className="bg-white rounded-2xl border-2 border-gold-300 shadow-luxury p-6 sm:p-8 space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-burgundy-900">
              Upload Product Images by Category
            </h1>
            <p className="text-xs sm:text-sm text-espresso-600 mt-1">
              Select a category below and upload one or multiple product photos directly to Cloudinary.
            </p>
          </div>

          {/* Step 1: Select Category */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-espresso-800">
              1. Choose Category
            </label>
            <div className="flex flex-wrap gap-2.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setUploadCategory(cat.value)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                    uploadCategory === cat.value
                      ? 'bg-burgundy-700 text-gold-200 border-gold-400 shadow-md'
                      : 'bg-ivory-50 text-espresso-800 border-gold-200 hover:bg-ivory-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Drag & Drop Multi-Image Upload Zone */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-espresso-800">
              2. Upload Images to{' '}
              <span className="text-burgundy-700">
                {CATEGORIES.find((c) => c.value === uploadCategory)?.label}
              </span>
            </label>

            {uploadError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-300 text-xs font-medium text-red-800">
                {uploadError}
              </div>
            )}

            <label
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                if (!uploading) handleFilesUpload(e.dataTransfer.files);
              }}
              className={`flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-8 sm:p-10 cursor-pointer transition-all ${
                isDragging
                  ? 'border-burgundy-700 bg-burgundy-50'
                  : 'border-gold-400 bg-ivory-50/70 hover:bg-ivory-100'
              }`}
            >
              {uploading ? (
                <div className="flex flex-col items-center gap-2 text-burgundy-800">
                  <Loader2 className="w-8 h-8 animate-spin text-burgundy-700" />
                  <span className="text-sm font-bold">{uploadProgress || 'Uploading...'}</span>
                </div>
              ) : (
                <>
                  <div className="w-12 h-12 rounded-full bg-burgundy-100 text-burgundy-800 flex items-center justify-center mb-3">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  <span className="text-sm sm:text-base font-bold text-burgundy-900 text-center">
                    Click to Select or Drag & Drop Product Images
                  </span>
                  <span className="text-xs text-espresso-600 mt-1 text-center">
                    Supports selecting multiple images at once (JPG, PNG, WebP • Max 5 MB each)
                  </span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                disabled={uploading}
                onChange={(e) => {
                  handleFilesUpload(e.target.files);
                  e.target.value = '';
                }}
              />
            </label>
          </div>
        </section>

        {/* GALLERY MANAGEMENT SECTION */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-xl font-serif font-bold text-espresso-900">
              Uploaded Category Gallery ({filteredProducts.length})
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex overflow-x-auto pb-2 gap-2 no-scrollbar">
            <button
              onClick={() => setFilterCategory('all')}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                filterCategory === 'all'
                  ? 'bg-burgundy-700 text-gold-200 border-gold-400 shadow-sm'
                  : 'bg-white text-espresso-800 border-gold-200 hover:bg-ivory-50'
              }`}
            >
              All ({getCount('all')})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setFilterCategory(cat.value)}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                  filterCategory === cat.value
                    ? 'bg-burgundy-700 text-gold-200 border-gold-400 shadow-sm'
                    : 'bg-white text-espresso-800 border-gold-200 hover:bg-ivory-50'
                }`}
              >
                {cat.label} ({getCount(cat.value)})
              </button>
            ))}
          </div>

          {/* Image Grid */}
          {loading ? (
            <div className="bg-white rounded-2xl border border-gold-200 p-16 text-center text-espresso-600 flex flex-col items-center gap-3">
              <Loader2 className="w-7 h-7 animate-spin text-burgundy-700" />
              <span className="text-sm font-medium">Loading gallery from Turso...</span>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gold-200 p-16 text-center text-espresso-600 flex flex-col items-center gap-2">
              <Images className="w-8 h-8 text-gold-600" />
              <span className="text-sm font-medium">
                No images in this category yet. Upload images above!
              </span>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {filteredProducts.map((item) => (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl overflow-hidden border shadow-sm transition-all flex flex-col ${
                    item.isActive ? 'border-gold-300' : 'border-gray-300 opacity-75'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full bg-ivory-100">
                    <Image
                      src={
                        item.image.includes('res.cloudinary.com') &&
                        item.image.includes('/image/upload/') &&
                        !item.image.includes('/f_auto')
                          ? item.image.replace('/image/upload/', '/image/upload/f_auto,q_auto,w_500/')
                          : item.image
                      }
                      alt={item.category}
                      fill
                      unoptimized
                      className="object-cover"
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-espresso-900/85 backdrop-blur-sm text-gold-300 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-3 flex items-center justify-between gap-2 bg-ivory-50 border-t border-gold-200/60">
                    <button
                      onClick={() => handleToggleActive(item)}
                      className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1.5 rounded-lg border transition-colors ${
                        item.isActive
                          ? 'bg-green-50 text-heritage-green border-green-300 hover:bg-green-100'
                          : 'bg-gray-100 text-gray-600 border-gray-300 hover:bg-gray-200'
                      }`}
                    >
                      {item.isActive ? (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Visible</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Hidden</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => setDeleteTarget(item)}
                      className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 transition-colors"
                      title="Delete Image"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-2xl border border-red-300 p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-red-700">
              <div className="p-2.5 bg-red-100 rounded-xl">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-espresso-900">Delete Image?</h3>
                <p className="text-xs text-espresso-600">This removes the image from the website.</p>
              </div>
            </div>
            <div className="relative aspect-[4/3] w-40 rounded-xl overflow-hidden border border-gold-200 mx-auto">
              <Image src={deleteTarget.image} alt="Delete preview" fill className="object-cover" />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl border border-gold-300 text-xs font-bold text-espresso-800"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white px-5 py-2 rounded-xl text-xs font-bold disabled:opacity-60"
              >
                {deleting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                <span>Delete Image</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
