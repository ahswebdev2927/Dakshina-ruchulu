'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StickyMobileDock from '@/components/StickyMobileDock';
import ProductShowcase from '@/components/ProductShowcase';
import { useLanguage } from '@/context/LanguageContext';
import { Sparkles, ChevronRight, Store, ArrowRight } from 'lucide-react';

export default function ProductsPage() {
  const { t, language } = useLanguage();

  return (
    <main className="min-h-screen flex flex-col bg-ivory-100">
      <Navbar />

      {/* Page Header / Breadcrumbs */}
      <section className="bg-gradient-to-b from-burgundy-950 via-burgundy-900 to-burgundy-950 text-ivory-100 py-16 lg:py-20 border-b-2 border-gold-400/60 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="flex items-center justify-center gap-2 text-xs text-gold-300 mb-4 font-medium">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gold-500" />
            <span className="text-ivory-100 font-semibold">Products</span>
          </div>

          <div className="inline-flex items-center gap-2 bg-burgundy-800/80 border border-gold-400/50 rounded-full px-4 py-1 mb-4 shadow-sm">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
              {language === 'te' ? 'సాంప్రదాయ ఆహార శ్రేణి' : 'Authentic Indian Food Collection'}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight">
            {language === 'te' ? 'అచ్చమైన తెలుగు పిండివంటలు & పచ్చళ్ళు' : 'Tradition in Every Taste'}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gold-200/90 max-w-2xl mx-auto leading-relaxed">
            {language === 'te'
              ? 'మురుకులు, చెకోడీలు, చిక్కీలు, నాన్-వెజ్ పచ్చళ్ళు, రాతి రోట్లో దంచిన పొడులు మరియు ఆర్గానిక్ మిల్లెట్ ఉత్పత్తులు.'
              : 'Crisp traditional snacks, peanut jaggery chikkis, authentic pickles in glass jars, stone-ground masalas, millets and kitchen staples.'}
          </p>
        </div>
      </section>

      {/* Complete Product Catalog Showcase */}
      <ProductShowcase />

      {/* Franchise Opportunity Teaser */}
      <section className="py-12 bg-white border-t border-gold-300/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-burgundy-900 to-burgundy-800 text-ivory-100 p-8 rounded-2xl border border-gold-400/60 shadow-luxury flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold block mb-1">
                Franchise Opportunity
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                Own a Dakshina Ruchulu Store in Your City
              </h3>
              <p className="text-xs sm:text-sm text-ivory-200 mt-1">
                Proposed investment of ₹6 Lakhs with company-managed daily operations and land security.
              </p>
            </div>
            <Link
              href="/franchise"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 text-espresso-950 font-bold px-6 py-3 rounded-xl shadow-md transition-all whitespace-nowrap hover:scale-105 active:scale-95"
            >
              <span>Explore Franchise</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <StickyMobileDock />
    </main>
  );
}
