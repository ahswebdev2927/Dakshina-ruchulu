'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { Truck, Store, Users, ShieldCheck, Phone, CheckCircle2, Award, Zap } from 'lucide-react';

export default function DistrictStockPointSection() {
  const { t } = useLanguage();

  return (
    <section id="districthub" className="py-16 lg:py-24 bg-gradient-to-b from-ivory-50 to-ivory-100 border-b border-gold-300/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-gold-100 border border-gold-400 rounded-full px-4 py-1 mb-3">
            <Award className="w-4 h-4 text-gold-700" />
            <span className="text-xs font-bold uppercase tracking-wider text-burgundy-900">
              {t.districtHub.badge}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-espresso-900 tracking-tight">
            {t.districtHub.title}
          </h2>
          <p className="mt-3 text-lg font-semibold text-burgundy-700">
            {t.districtHub.tagline}
          </p>
        </div>

        {/* Poster & Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Official Poster */}
          <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-gold-400/80 group max-w-md w-full">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/images/district_stock_point_poster.jpg"
                  alt="Dakshina Ruchulu District Stock Point Opportunity"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-burgundy-900/90 backdrop-blur-sm text-center border-t border-gold-400/50">
                <p className="text-xs text-gold-300 font-semibold">
                  Official District Stock Point Blueprint (₹20 Lakhs)
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Key Benefits & Returns */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            {/* Returns Highlight Box */}
            <div className="bg-gradient-to-br from-burgundy-900 to-burgundy-800 text-ivory-100 p-6 sm:p-7 rounded-2xl border border-gold-400/70 shadow-luxury">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold-400/30 pb-4 mb-5">
                <div>
                  <span className="text-xs uppercase tracking-wider text-gold-300 font-medium block">
                    {t.districtHub.investmentLabel}
                  </span>
                  <span className="text-3xl sm:text-4xl font-extrabold font-montserrat text-white">
                    {t.districtHub.investment}
                  </span>
                </div>
                <div className="bg-gold-500/20 border border-gold-400/50 px-3 py-1.5 rounded-lg text-gold-300 text-xs font-bold">
                  Exclusive District Territory
                </div>
              </div>

              {/* Dual Returns Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-burgundy-950/60 p-4 rounded-xl border border-gold-400/30">
                  <span className="text-3xl font-extrabold font-montserrat text-gold-400 block">
                    {t.districtHub.returns[0].rate}
                  </span>
                  <span className="text-xs text-ivory-200 mt-1 block">
                    {t.districtHub.returns[0].label}
                  </span>
                </div>
                <div className="bg-burgundy-950/60 p-4 rounded-xl border border-gold-400/30">
                  <span className="text-3xl font-extrabold font-montserrat text-gold-400 block">
                    {t.districtHub.returns[1].rate}
                  </span>
                  <span className="text-xs text-ivory-200 mt-1 block">
                    {t.districtHub.returns[1].label}
                  </span>
                </div>
              </div>
            </div>

            {/* 4 District Hub Strategic Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-4 sm:p-5 rounded-xl border border-gold-200 shadow-sm flex items-start gap-3">
                <div className="p-2.5 bg-gold-100 text-gold-800 rounded-lg flex-shrink-0">
                  <Zap className="w-5 h-5 text-gold-700" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-espresso-900 mb-1">
                    {t.districtHub.features[0].title}
                  </h4>
                  <p className="text-xs text-espresso-700 leading-relaxed">
                    {t.districtHub.features[0].desc}
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 sm:p-5 rounded-xl border border-gold-200 shadow-sm flex items-start gap-3">
                <div className="p-2.5 bg-burgundy-100 text-burgundy-800 rounded-lg flex-shrink-0">
                  <Store className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-espresso-900 mb-1">
                    {t.districtHub.features[1].title}
                  </h4>
                  <p className="text-xs text-espresso-700 leading-relaxed">
                    {t.districtHub.features[1].desc}
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 sm:p-5 rounded-xl border border-gold-200 shadow-sm flex items-start gap-3">
                <div className="p-2.5 bg-burgundy-100 text-burgundy-800 rounded-lg flex-shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-espresso-900 mb-1">
                    {t.districtHub.features[2].title}
                  </h4>
                  <p className="text-xs text-espresso-700 leading-relaxed">
                    {t.districtHub.features[2].desc}
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 sm:p-5 rounded-xl border border-gold-200 shadow-sm flex items-start gap-3">
                <div className="p-2.5 bg-heritage-green/20 text-heritage-green rounded-lg flex-shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-espresso-900 mb-1">
                    {t.districtHub.features[3].title}
                  </h4>
                  <p className="text-xs text-espresso-700 leading-relaxed">
                    {t.districtHub.features[3].desc}
                  </p>
                </div>
              </div>
            </div>

            {/* Action */}
            <div className="pt-2">
              <a
                href="#lead-form"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-espresso-900 px-8 py-3.5 rounded-xl font-bold text-sm shadow-md transition-all"
              >
                <span>{t.districtHub.ctaBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
