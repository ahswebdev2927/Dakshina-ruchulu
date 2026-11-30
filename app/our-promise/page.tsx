'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StickyMobileDock from '@/components/StickyMobileDock';
import { useLanguage } from '@/context/LanguageContext';
import { Award, ShieldCheck, Droplets, Leaf, Sparkles, CheckCircle2, ChevronRight, XCircle, ArrowRight } from 'lucide-react';

export default function OurPromisePage() {
  const { t, language } = useLanguage();

  return (
    <main className="min-h-screen flex flex-col bg-ivory-100">
      <Navbar />

      {/* Hero / Breadcrumb */}
      <section className="bg-gradient-to-b from-burgundy-950 via-burgundy-900 to-burgundy-950 text-ivory-100 py-16 lg:py-20 border-b-2 border-gold-400/60 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="flex items-center justify-center gap-2 text-xs text-gold-300 mb-4 font-medium">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gold-500" />
            <span className="text-ivory-100 font-semibold">Our Promise</span>
          </div>

          <div className="inline-flex items-center gap-2 bg-burgundy-800/80 border border-gold-400/50 rounded-full px-4 py-1 mb-4 shadow-sm">
            <Award className="w-4 h-4 text-gold-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
              {language === 'te' ? 'నాణ్యతా ప్రతిజ్ఞ' : 'The Purity Manifesto'}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight">
            {t.promise.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gold-200/90 max-w-2xl mx-auto leading-relaxed">
            {language === 'te'
              ? 'ఎలాంటి కల్తీలు, కృత్రిమ రంగులు, పామాయిల్ మరియు రసాయనాలు లేని స్వచ్ఛమైన భారతీయ సాంప్రదాయ ఆహారం.'
              : 'Our unwavering commitment to zero palm oil, zero synthetic preservatives, cold-pressed oils, and certified hygiene.'}
          </p>
        </div>
      </section>

      {/* 4 Pillars of Excellence */}
      <section className="py-16 lg:py-24 bg-white border-b border-gold-300/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Pillar 1 */}
            <div className="bg-ivory-50 p-8 rounded-2xl border border-gold-300 shadow-sm relative overflow-hidden group hover:border-gold-500 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-burgundy-100 text-burgundy-800 flex items-center justify-center mb-5 shadow-sm">
                <Droplets className="w-7 h-7 text-burgundy-700" />
              </div>
              <h3 className="font-serif font-bold text-xl text-espresso-900 mb-2">
                {t.promise.items[0].title}
              </h3>
              <p className="text-sm text-espresso-700 leading-relaxed mb-4">
                {t.promise.items[0].desc}
              </p>
              <div className="space-y-1.5 text-xs text-espresso-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                  <span>Wood-pressed (Ghani) groundnut & sesame extraction</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                  <span>A2 Vedic cultured cow ghee for aromatic richness</span>
                </div>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="bg-ivory-50 p-8 rounded-2xl border border-gold-300 shadow-sm relative overflow-hidden group hover:border-gold-500 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-heritage-green/20 text-heritage-green flex items-center justify-center mb-5 shadow-sm">
                <Leaf className="w-7 h-7" />
              </div>
              <h3 className="font-serif font-bold text-xl text-espresso-900 mb-2">
                {t.promise.items[1].title}
              </h3>
              <p className="text-sm text-espresso-700 leading-relaxed mb-4">
                {t.promise.items[1].desc}
              </p>
              <div className="space-y-1.5 text-xs text-espresso-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                  <span>Cured with natural Guntur rock salt & turmeric</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                  <span>Zero sodium benzoate or artificial vinegar acidity</span>
                </div>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="bg-ivory-50 p-8 rounded-2xl border border-gold-300 shadow-sm relative overflow-hidden group hover:border-gold-500 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-gold-200 text-gold-900 flex items-center justify-center mb-5 shadow-sm">
                <Sparkles className="w-7 h-7 text-gold-700" />
              </div>
              <h3 className="font-serif font-bold text-xl text-espresso-900 mb-2">
                {t.promise.items[2].title}
              </h3>
              <p className="text-sm text-espresso-700 leading-relaxed mb-4">
                {t.promise.items[2].desc}
              </p>
              <div className="space-y-1.5 text-xs text-espresso-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                  <span>Low-heat stone grinding protects volatile spice oils</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                  <span>Fresh small batches ground weekly for maximum fragrance</span>
                </div>
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="bg-ivory-50 p-8 rounded-2xl border border-gold-300 shadow-sm relative overflow-hidden group hover:border-gold-500 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-burgundy-100 text-burgundy-800 flex items-center justify-center mb-5 shadow-sm">
                <ShieldCheck className="w-7 h-7 text-burgundy-700" />
              </div>
              <h3 className="font-serif font-bold text-xl text-espresso-900 mb-2">
                {t.promise.items[3].title}
              </h3>
              <p className="text-sm text-espresso-700 leading-relaxed mb-4">
                {t.promise.items[3].desc}
              </p>
              <div className="space-y-1.5 text-xs text-espresso-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                  <span>Commercial-grade SS304 food-contact stainless steel</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                  <span>Air-tight multi-layer food grade barrier packaging</span>
                </div>
              </div>
            </div>
          </div>

          {/* Rigorous Comparison Table */}
          <div className="bg-ivory-50 rounded-2xl border border-gold-300 p-6 sm:p-8 overflow-x-auto shadow-sm">
            <h3 className="font-serif font-bold text-xl text-burgundy-900 mb-4 text-center">
              The Quality Benchmark: Commercial Market vs. Dakshina Ruchulu
            </h3>
            <div className="min-w-[600px]">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-gold-300/80 text-espresso-600 uppercase text-[11px] tracking-wider">
                    <th className="pb-3 font-semibold">Quality Dimension</th>
                    <th className="pb-3 font-semibold text-red-700">Commercial Market Brands</th>
                    <th className="pb-3 font-bold text-burgundy-800">Dakshina Ruchulu Standard</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold-200/60">
                  <tr>
                    <td className="py-3.5 font-medium text-espresso-900">Cooking Medium</td>
                    <td className="py-3.5 text-espresso-700 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                      <span>Cheap palm oil or reused refined oil</span>
                    </td>
                    <td className="py-3.5 font-bold text-burgundy-800 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                      <span>100% Cold-pressed wood-pressed groundnut & sesame oil</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 font-medium text-espresso-900">Preservation</td>
                    <td className="py-3.5 text-espresso-700 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                      <span>Chemical preservatives (Benzoates, sorbates)</span>
                    </td>
                    <td className="py-3.5 font-bold text-burgundy-800 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                      <span>100% Natural: Rock salt, turmeric, lemon & oil curing</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 font-medium text-espresso-900">Spice Aroma & Heat</td>
                    <td className="py-3.5 text-espresso-700 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                      <span>High-speed pulverized powder with burned oils</span>
                    </td>
                    <td className="py-3.5 font-bold text-burgundy-800 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                      <span>Slow stone grinding retaining volatile aromatic oils</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 font-medium text-espresso-900">Rice & Staples Aging</td>
                    <td className="py-3.5 text-espresso-700 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                      <span>Double-polished new crop with high starch</span>
                    </td>
                    <td className="py-3.5 font-bold text-burgundy-800 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                      <span>Naturally aged 12+ months single-polished BPT & Sona Masoori</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Partner & Investment Surety Section */}
          <div className="bg-gradient-to-br from-burgundy-950 via-burgundy-900 to-burgundy-950 text-ivory-100 rounded-2xl border-2 border-gold-400/70 p-7 sm:p-10 shadow-luxury space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 bg-gold-400/15 border border-gold-400/50 rounded-full px-3.5 py-1">
                  <ShieldCheck className="w-4 h-4 text-gold-400" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gold-300">
                    {language === 'te' ? 'పెట్టుబడి & ల్యాండ్ సెక్యూరిటీ భరోసా' : 'Our Business & Investment Surety'}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  {language === 'te'
                    ? 'కంపెనీ ద్వారా ల్యాండ్ సెక్యూరిటీ భరోసా'
                    : 'Backed by Company-Provided Land Security'}
                </h3>
                <p className="text-xs sm:text-sm text-ivory-200/90 leading-relaxed">
                  {language === 'te'
                    ? 'మా ఫ్రాంచైజ్ భాగస్వాముల పెట్టుబడికి రక్షణగా కంపెనీ చట్టబద్ధమైన అగ్రిమెంట్ మరియు డాక్యుమెంటేషన్ నిబంధనలకు లోబడి ల్యాండ్ సెక్యూరిటీ భరోసాను అందిస్తుంది. షాప్ అద్దె, సిబ్బంది జీతాలు మరియు రోజువారీ నిర్వహణ పూర్తిగా కంపెనీయే చూసుకుంటుంది.'
                    : 'Beyond food purity, we stand behind our franchise and district stock point partners with company-provided land security—subject to formal bilateral documentation and agreement terms. Store rent, staff salaries, and daily operations are 100% managed by the company with transparent daily sales reports.'}
                </p>
              </div>
              <Link
                href="/franchise"
                className="inline-flex items-center justify-center gap-2 bg-gold-400 hover:bg-gold-300 text-espresso-950 font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-md transition-all whitespace-nowrap flex-shrink-0"
              >
                <span>{language === 'te' ? 'ఫ్రాంచైజ్ వివరాలు చూడండి' : 'Explore FOCO Surety'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Action Box */}
          <div className="bg-gradient-to-r from-burgundy-900 to-burgundy-800 text-ivory-100 p-8 rounded-2xl border border-gold-400/60 shadow-luxury flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-serif font-bold text-white">
                {language === 'te' ? 'స్వచ్ఛమైన ఆహారాన్ని మీ ఇంటికి తెచ్చుకోండి' : 'Taste the purity of Dakshina Ruchulu today'}
              </h3>
              <p className="text-xs sm:text-sm text-ivory-200 mt-1">
                {language === 'te' ? 'మా 6 రకాల రుచులను వీక్షించి వాట్సాప్ ద్వారా సమాచారం పొందండి.' : 'Browse our 6 culinary ranges and enquire directly on WhatsApp.'}
              </p>
            </div>
            <Link
              href="/#products"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 text-espresso-950 font-bold px-6 py-3 rounded-xl shadow-md transition-all whitespace-nowrap"
            >
              <span>Explore Products</span>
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
