'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { Phone, ShieldCheck, TrendingUp, Sparkles, Store, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Hero() {
  const { t, language } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ivory-100 via-ivory-50 to-ivory-100 pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-gold-300/40">
      {/* Decorative Gold & Burgundy Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-burgundy-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Floating Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 bg-burgundy-900/5 border border-gold-400/50 rounded-full px-4 py-1.5 shadow-sm">
            <Sparkles className="w-4 h-4 text-gold-600" />
            <span className="text-xs sm:text-sm font-semibold text-burgundy-800 tracking-wide">
              {t.hero.badge}
            </span>
          </div>
        </div>

        {/* Dual-Column Main Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Brand & Dual Value Declaration */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-espresso-900 leading-[1.15] tracking-tight">
              <span className="block text-burgundy-700">{t.hero.titlePrimary}</span>
              <span className="block text-gold-600 mt-1">{t.hero.titleSecondary}</span>
            </h1>

            <p className="text-base sm:text-lg text-espresso-800 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {t.hero.description}
            </p>

            {/* Slogan Pill */}
            <div className="bg-gold-50 border-l-4 border-gold-500 p-4 rounded-r-lg max-w-xl mx-auto lg:mx-0 shadow-sm">
              <p className="text-burgundy-800 font-bold text-base sm:text-lg">
                {language === 'te' 
                  ? 'మీ ఇన్వెస్ట్‌మెంట్. మీ ఫ్రాంచైజ్. మా మేనేజ్‌మెంట్!'
                  : 'Mee Investment. Mee Franchise. Maa Management!'}
              </p>
              <p className="text-espresso-700 text-xs sm:text-sm mt-0.5 font-medium">
                {t.foco.sloganSub}
              </p>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#foco"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-burgundy-700 via-burgundy-800 to-burgundy-900 text-gold-200 hover:text-white border border-gold-400/80 px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-luxury hover:shadow-luxury-hover transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{t.hero.btnFranchise}</span>
                <ArrowRight className="w-4 h-4 text-gold-400" />
              </a>

              <a
                href="#products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-ivory-200 text-espresso-900 border border-gold-300 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base shadow-sm hover:shadow transition-all"
              >
                <Store className="w-4 h-4 text-burgundy-700" />
                <span>{t.hero.btnProducts}</span>
              </a>
            </div>

            {/* 4 Metric Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-2xl mx-auto lg:mx-0">
              <div className="bg-white/80 backdrop-blur-sm border border-gold-200/80 p-3 rounded-lg text-center shadow-sm">
                <span className="block text-xl sm:text-2xl font-bold font-montserrat text-burgundy-700">₹6 Lakhs</span>
                <span className="text-[11px] text-espresso-700 font-medium">{t.hero.stats.focoInvestmentLabel}</span>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-gold-200/80 p-3 rounded-lg text-center shadow-sm">
                <span className="block text-xl sm:text-2xl font-bold font-montserrat text-gold-600">10%</span>
                <span className="text-[11px] text-espresso-700 font-medium">{t.hero.stats.commissionLabel}</span>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-gold-200/80 p-3 rounded-lg text-center shadow-sm">
                <span className="block text-xl sm:text-2xl font-bold font-montserrat text-burgundy-700">100%</span>
                <span className="text-[11px] text-espresso-700 font-medium">{t.hero.stats.companyManagedLabel}</span>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-gold-200/80 p-3 rounded-lg text-center shadow-sm">
                <div className="flex items-center justify-center gap-1 text-heritage-green">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xl sm:text-2xl font-bold font-montserrat">100%</span>
                </div>
                <span className="text-[11px] text-espresso-700 font-medium">{t.hero.stats.landSecurityLabel}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Showcase Card with High-Impact FOCO Offer */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl p-1 bg-gradient-to-br from-gold-400 via-burgundy-600 to-gold-500 shadow-luxury">
              <div className="bg-ivory-50 rounded-[14px] p-6 sm:p-7 relative overflow-hidden">
                {/* Gold Crest Badge */}
                <div className="flex items-center justify-between border-b border-gold-200 pb-4 mb-5">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-burgundy-700 flex items-center justify-center text-gold-300 font-serif font-bold text-sm">
                      DR
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-wider text-burgundy-700 font-bold block">
                        FOCO Business Model
                      </span>
                      <span className="text-[11px] text-espresso-600">Franchisee Owned, Company Operated</span>
                    </div>
                  </div>
                  <span className="bg-burgundy-100 text-burgundy-800 text-[11px] font-bold px-2.5 py-1 rounded-full border border-burgundy-300">
                    Hot Opportunity
                  </span>
                </div>

                {/* Investment & Commission Banner */}
                <div className="bg-gradient-to-r from-burgundy-900 to-burgundy-800 text-ivory-100 rounded-xl p-5 mb-5 border border-gold-400/50 shadow-inner">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-xs text-gold-300 uppercase tracking-wider block font-medium">Investment</span>
                      <span className="text-2xl sm:text-3xl font-extrabold font-montserrat text-white">₹6,00,000</span>
                    </div>
                    <div className="h-10 w-px bg-gold-400/30" />
                    <div className="text-right">
                      <span className="text-xs text-gold-300 uppercase tracking-wider block font-medium">Commission</span>
                      <span className="text-2xl sm:text-3xl font-extrabold font-montserrat text-gold-400">10%</span>
                      <span className="text-[10px] text-gold-200/80 block">on store sales</span>
                    </div>
                  </div>
                </div>

                {/* Land Security Guarantee Feature */}
                <div className="bg-gold-50/80 border border-gold-300/80 rounded-xl p-3.5 mb-5 flex items-start gap-3">
                  <div className="p-2 bg-gold-500 rounded-lg text-white mt-0.5">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-burgundy-900">
                      Company-Provided Land Security
                    </h4>
                    <p className="text-xs text-espresso-700 mt-0.5">
                      Backed by formal bilateral agreement documentation to safeguard investor capital.
                    </p>
                  </div>
                </div>

                {/* What Company Manages */}
                <div className="space-y-2.5 mb-6 text-xs text-espresso-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                    <span><strong>Shop Rent & Lease:</strong> 100% paid & managed by company</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                    <span><strong>Staff & Salaries:</strong> Complete recruitment & monthly payroll</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                    <span><strong>Daily Operations:</strong> Inventory refills, POS & billing handled</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                    <span><strong>No Daily Presence Required:</strong> Track sales on your phone</span>
                  </div>
                </div>

                {/* Card Action */}
                <div className="pt-2">
                  <a
                    href="tel:8885993088"
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-burgundy-700 to-burgundy-800 hover:from-burgundy-800 hover:to-burgundy-900 text-gold-300 border border-gold-400 py-3 rounded-xl font-bold text-sm shadow-md transition-all"
                  >
                    <Phone className="w-4 h-4 text-gold-400 animate-pulse" />
                    <span>Enquire Now: 8885993088</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
