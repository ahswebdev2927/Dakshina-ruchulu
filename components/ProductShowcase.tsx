'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import type { ProductItem } from '@/dictionaries/content';
import {
  MessageCircle,
  Phone,
  Sparkles,
  Expand,
  X,
  ChevronLeft,
  ChevronRight,
  Images,
  ArrowRight,
  Loader2,
} from 'lucide-react';

interface ProductShowcaseProps {
  maxItems?: number;
}

function getOptimizedImageUrl(url: string, width = 800): string {
  if (!url) return '';
  if (url.includes('res.cloudinary.com') && url.includes('/image/upload/') && !url.includes('/f_auto')) {
    return url.replace('/image/upload/', `/image/upload/f_auto,q_auto,w_${width}/`);
  }
  return url;
}

export default function ProductShowcase({ maxItems }: ProductShowcaseProps) {
  const { t, language } = useLanguage();
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const catParam = new URLSearchParams(window.location.search).get('category');
      if (catParam) {
        setSelectedCategory(catParam);
      }
    }
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch('/api/products', { cache: 'no-store' })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || 'Failed to load products');
        }
        return data;
      })
      .then((data) => {
        if (active && Array.isArray(data?.products)) {
          setProducts(data.products);
          setLoadError('');
        }
      })
      .catch((err) => {
        if (active) {
          setLoadError(err instanceof Error ? err.message : 'Unable to load products');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((item) => item.category === selectedCategory);

  const visibleProducts =
    typeof maxItems === 'number' && maxItems > 0
      ? filteredProducts.slice(0, maxItems)
      : filteredProducts;

  const hasMore =
    typeof maxItems === 'number' && filteredProducts.length > maxItems;

  const getCategoryCount = (cat: string) => {
    if (cat === 'all') return products.length;
    return products.filter((p) => p.category === cat).length;
  };

  const getCategoryLabel = (cat: string) => {
    const map: Record<string, string> = {
      snacks: t.categories.tabs.snacks,
      chikkis: t.categories.tabs.chikkis,
      pickles: t.categories.tabs.pickles,
      masalas: t.categories.tabs.masalas,
      millets: t.categories.tabs.millets,
      staples: t.categories.tabs.staples,
    };
    return map[cat] || cat;
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredProducts.length);
  };

  const prevImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredProducts.length) % filteredProducts.length);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const activeLightboxItem =
    lightboxIndex !== null ? filteredProducts[lightboxIndex] : null;

  return (
    <section id="products" className="py-16 lg:py-24 bg-ivory-50 border-b border-gold-300/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-burgundy-50 border border-gold-400/50 rounded-full px-4 py-1 mb-3">
            <Sparkles className="w-4 h-4 text-gold-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-burgundy-800">
              {language === 'te' ? 'సాంప్రదాయ ఆహార శ్రేణి' : 'Authentic South Indian Pantry'}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-espresso-900 tracking-tight">
            {t.categories.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-espresso-700 leading-relaxed">
            {t.categories.subtitle}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {(
            [
              'all',
              'snacks',
              'chikkis',
              'pickles',
              'masalas',
              'millets',
              'staples',
            ] as const
          ).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                selectedCategory === cat
                  ? 'bg-burgundy-700 text-gold-200 border-gold-400 shadow-md'
                  : 'bg-white text-espresso-800 border-gold-200 hover:bg-ivory-100'
              }`}
            >
              {t.categories.tabs[cat]} ({getCategoryCount(cat)})
            </button>
          ))}
        </div>

        {/* Pure Visual Image Gallery Grid */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-gold-200 p-16 text-center text-espresso-600 flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-burgundy-700" />
            <span className="text-sm font-medium">
              {language === 'te' ? 'ఉత్పత్తుల ఫోటోలు లోడ్ అవుతున్నాయి...' : 'Loading product gallery...'}
            </span>
          </div>
        ) : loadError ? (
          <div className="bg-red-50 rounded-2xl border border-red-200 p-10 text-center text-red-800 space-y-2">
            <p className="text-sm font-bold">Could not load product gallery</p>
            <p className="text-xs">{loadError}</p>
          </div>
        ) : visibleProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gold-200 p-16 text-center text-espresso-600 flex flex-col items-center gap-2">
            <Images className="w-8 h-8 text-gold-600" />
            <span className="text-sm font-medium">
              {language === 'te'
                ? 'ఈ విభాగంలో త్వరలోనే ఫోటోలు జతచేయబడతాయి.'
                : 'Product photos for this category will be added soon.'}
            </span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {visibleProducts.map((product, index) => (
              <button
                key={product.id}
                type="button"
                onClick={() => openLightbox(index)}
                className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-gold-300/80 bg-ivory-100 shadow-sm hover:shadow-luxury transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-burgundy-700"
                aria-label={`View ${getCategoryLabel(product.category)} image`}
              >
                <Image
                  src={getOptimizedImageUrl(product.image, 700)}
                  alt={getCategoryLabel(product.category)}
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-espresso-900/80 backdrop-blur-sm text-gold-300 p-2 rounded-lg border border-gold-400/40">
                  <Expand className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* View More Button (shown on Home page when limited to 2 rows) */}
        {hasMore && (
          <div className="mt-10 flex justify-center">
            <Link
              href={
                selectedCategory === 'all'
                  ? '/products'
                  : `/products?category=${selectedCategory}`
              }
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-burgundy-700 to-burgundy-900 hover:from-burgundy-800 hover:to-burgundy-950 text-gold-200 hover:text-white border border-gold-400/80 px-8 py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-luxury hover:shadow-luxury-hover transition-all transform hover:-translate-y-0.5 group"
            >
              <span>
                {language === 'te'
                  ? `మరిన్ని చూడండి (${filteredProducts.length})`
                  : `View More (${filteredProducts.length} Photos)`}
              </span>
              <ArrowRight className="w-4 h-4 text-gold-400 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}

        {/* Quick Direct Enquiry Strip */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={`https://wa.me/918885993088?text=${encodeURIComponent(
              `Hello Dakshina Ruchulu, I would like to enquire about your ${
                selectedCategory === 'all' ? 'products' : getCategoryLabel(selectedCategory)
              }.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white px-7 py-3.5 rounded-xl font-bold text-sm shadow-md transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-white stroke-[#25D366]" />
            <span>{t.categories.enquireWhatsapp}</span>
          </a>

          <a
            href="tel:8885993088"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-ivory-100 text-burgundy-800 border border-gold-300 px-7 py-3.5 rounded-xl font-bold text-sm shadow-sm transition-all"
          >
            <Phone className="w-4 h-4 text-burgundy-700" />
            <span>{t.categories.callToOrder}: 8885993088</span>
          </a>
        </div>

        {/* Bottom Banner: Cross-promoting the FOCO Franchise */}
        <div className="mt-14 bg-gradient-to-r from-burgundy-900 via-burgundy-800 to-burgundy-900 text-ivory-100 rounded-2xl p-6 sm:p-8 border border-gold-400/60 shadow-luxury flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
              Franchise Expansion
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
              Love our traditional taste? Bring Dakshina Ruchulu to your city!
            </h3>
            <p className="text-xs sm:text-sm text-ivory-200">
              Partner with us through our ₹6 Lakhs FOCO model with Land Security and 100% company operations.
            </p>
          </div>

          <a
            href="#franchise"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-espresso-950 font-bold text-sm px-6 py-3 rounded-xl shadow-md transition-all whitespace-nowrap"
          >
            <span>Explore Franchise Opportunity</span>
          </a>
        </div>
      </div>

      {/* FULLSCREEN IMAGE LIGHTBOX */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4"
          onClick={closeLightbox}
        >
          {/* Top Bar */}
          <div
            className="w-full max-w-5xl flex items-center justify-between text-ivory-100 mb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gold-300">
              {getCategoryLabel(activeLightboxItem.category)} • {lightboxIndex + 1} /{' '}
              {filteredProducts.length}
            </span>
            <button
              onClick={closeLightbox}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image Container */}
          <div
            className="relative w-full max-w-4xl aspect-[4/3] max-h-[70vh] rounded-2xl overflow-hidden border border-gold-400/50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={getOptimizedImageUrl(activeLightboxItem.image, 1400)}
              alt={getCategoryLabel(activeLightboxItem.category)}
              fill
              unoptimized
              className="object-contain bg-black/40"
              sizes="100vw"
            />

            {filteredProducts.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-gold-400 text-white hover:text-espresso-950 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextImage}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-gold-400 text-white hover:text-espresso-950 flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Lightbox Footer CTAs */}
          <div
            className="mt-5 flex flex-wrap items-center justify-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href={`https://wa.me/918885993088?text=${encodeURIComponent(
                `Hello Dakshina Ruchulu, I would like to enquire about items in ${getCategoryLabel(
                  activeLightboxItem.category
                )}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm"
            >
              <MessageCircle className="w-4 h-4 fill-white stroke-[#25D366]" />
              <span>{t.categories.enquireWhatsapp}</span>
            </a>

            <a
              href="tel:8885993088"
              className="inline-flex items-center gap-2 bg-burgundy-700 hover:bg-burgundy-800 text-gold-200 border border-gold-400/60 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm"
            >
              <Phone className="w-4 h-4 text-gold-400" />
              <span>Call 8885993088</span>
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
