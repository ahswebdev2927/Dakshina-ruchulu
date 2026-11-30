'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Phone, Mail, Send, CheckCircle2, Sparkles, MessageCircle } from 'lucide-react';

export default function LeadForm() {
  const { t, language } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    model: 'foco',
  });

  const getWhatsAppUrl = () => {
    const modelLabel =
      formData.model === 'stockpoint'
        ? 'District Stock Point Hub (₹20,00,000)'
        : formData.model === 'general'
        ? 'Product Inquiry / Retail Partnership'
        : 'FOCO Retail Franchise (₹6,00,000)';

    const text = `Hello Dakshina Ruchulu,\nI would like to enquire about: ${modelLabel}\nName: ${formData.name}\nMobile: ${formData.phone}\nCity/District: ${formData.city}`;
    return `https://wa.me/918885993088?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const waUrl = getWhatsAppUrl();
    const opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.href = waUrl;
    }
  };

  return (
    <section id="lead-form" className="py-16 lg:py-24 bg-gradient-to-b from-ivory-50 to-ivory-100 border-b border-gold-300/40 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border-2 border-gold-300 shadow-luxury p-6 sm:p-10 relative overflow-hidden">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 bg-burgundy-50 border border-gold-400/50 rounded-full px-4 py-1 mb-3">
              <Sparkles className="w-4 h-4 text-gold-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-burgundy-800">
                {t.leadForm.badge}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-espresso-900 tracking-tight">
              {t.leadForm.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-espresso-700">
              {t.leadForm.subtitle}
            </p>
          </div>

          {submitted ? (
            <div className="bg-ivory-50 border border-gold-400 rounded-2xl p-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-heritage-green/20 text-heritage-green flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif font-bold text-2xl text-burgundy-900">
                {t.leadForm.successMessage}
              </h3>
              <p className="text-xs sm:text-sm text-espresso-700 max-w-md mx-auto">
                Our Senior Business Expansion Director will contact you on <strong>{formData.phone || 'your phone'}</strong>.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md"
                >
                  <MessageCircle className="w-4 h-4 fill-white stroke-[#25D366]" />
                  <span>Connect Instantly on WhatsApp</span>
                </a>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-3 rounded-xl border border-gold-300 text-espresso-800 text-xs font-semibold hover:bg-ivory-100"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-espresso-800 uppercase tracking-wider mb-1.5">
                    {t.leadForm.nameLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Suresh Reddy"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gold-300 bg-ivory-50/50 text-sm text-espresso-900 focus:outline-none focus:ring-2 focus:ring-burgundy-600 focus:bg-white shadow-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-espresso-800 uppercase tracking-wider mb-1.5">
                    {t.leadForm.phoneLabel} *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gold-300 bg-ivory-50/50 text-sm text-espresso-900 focus:outline-none focus:ring-2 focus:ring-burgundy-600 focus:bg-white shadow-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-espresso-800 uppercase tracking-wider mb-1.5">
                    {t.leadForm.cityLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Hyderabad / Warangal / Vijayawada"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gold-300 bg-ivory-50/50 text-sm text-espresso-900 focus:outline-none focus:ring-2 focus:ring-burgundy-600 focus:bg-white shadow-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-espresso-800 uppercase tracking-wider mb-1.5">
                    {t.leadForm.modelLabel} *
                  </label>
                  <select
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gold-300 bg-ivory-50/50 text-sm text-espresso-900 focus:outline-none focus:ring-2 focus:ring-burgundy-600 focus:bg-white shadow-sm"
                  >
                    <option value="foco">{t.leadForm.models.foco}</option>
                    <option value="stockpoint">{t.leadForm.models.stockPoint}</option>
                    <option value="general">{t.leadForm.models.general}</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-burgundy-700 via-burgundy-800 to-burgundy-900 hover:from-burgundy-800 hover:to-burgundy-950 text-gold-200 border border-gold-400 py-4 rounded-xl font-bold text-base shadow-luxury transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Send className="w-4 h-4 text-gold-400" />
                <span>{t.leadForm.submitBtn}</span>
              </button>
            </form>
          )}

          {/* Immediate Phone Hotline Alternative */}
          <div className="mt-8 pt-6 border-t border-gold-200 text-center">
            <p className="text-xs text-espresso-600 font-medium">
              {t.leadForm.callImmediate}
            </p>
            <a
              href="tel:8885993088"
              className="inline-flex items-center gap-2 text-xl sm:text-2xl font-extrabold font-montserrat text-burgundy-700 hover:text-burgundy-800 mt-1"
            >
              <Phone className="w-5 h-5 text-gold-600 animate-pulse" />
              <span>8885993088</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
