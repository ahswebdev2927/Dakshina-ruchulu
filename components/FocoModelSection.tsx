'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { ShieldCheck, Phone, CheckCircle2, TrendingUp, FileText, Building2, Users2, LineChart } from 'lucide-react';

export default function FocoModelSection() {
  const { t, language } = useLanguage();

  return (
    <section id="foco" className="py-16 lg:py-24 bg-white border-b border-gold-300/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-burgundy-50 border border-gold-400/50 rounded-full px-4 py-1 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-burgundy-800">
              {t.foco.sectionBadge}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-espresso-900 tracking-tight">
            {t.foco.headline}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-espresso-700 leading-relaxed font-normal">
            {t.foco.subheadline}
          </p>

          {/* Telugu Quote Box */}
          <div className="mt-6 bg-gradient-to-r from-ivory-100 via-gold-50 to-ivory-100 p-5 rounded-2xl border border-gold-300/80 shadow-sm text-center">
            <p className="text-base sm:text-lg font-serif italic text-burgundy-900 leading-relaxed">
              {t.foco.teluguQuote}
            </p>
            <div className="mt-3 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-gold-400" />
              <span className="text-xs uppercase tracking-widest font-bold text-gold-700">
                Dakshina Ruchulu FOCO Partnership
              </span>
              <span className="h-px w-10 bg-gold-400" />
            </div>
          </div>
        </div>

        {/* Investment Details & Visual Poster Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          {/* Left Column: Franchise Opportunity Breakdown */}
          <div className="lg:col-span-7 space-y-6">
            {/* The 4-Pillar Company Management Box */}
            <div className="bg-ivory-50 rounded-2xl p-6 sm:p-8 border border-gold-300/80 shadow-sm">
              <h3 className="text-xl sm:text-2xl font-serif text-burgundy-800 font-bold mb-3">
                {t.foco.responsibilities.title}
              </h3>
              <p className="text-sm text-espresso-700 mb-6">
                {t.foco.responsibilities.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Pillar 1 */}
                <div className="bg-white p-4 rounded-xl border border-gold-200 shadow-sm">
                  <div className="w-9 h-9 rounded-lg bg-burgundy-100 text-burgundy-800 flex items-center justify-center mb-3">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-espresso-900 mb-1">
                    {t.foco.responsibilities.items[0].title}
                  </h4>
                  <p className="text-xs text-espresso-700 leading-relaxed">
                    {t.foco.responsibilities.items[0].desc}
                  </p>
                </div>

                {/* Pillar 2 */}
                <div className="bg-white p-4 rounded-xl border border-gold-200 shadow-sm">
                  <div className="w-9 h-9 rounded-lg bg-burgundy-100 text-burgundy-800 flex items-center justify-center mb-3">
                    <Users2 className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-espresso-900 mb-1">
                    {t.foco.responsibilities.items[1].title}
                  </h4>
                  <p className="text-xs text-espresso-700 leading-relaxed">
                    {t.foco.responsibilities.items[1].desc}
                  </p>
                </div>

                {/* Pillar 3 */}
                <div className="bg-white p-4 rounded-xl border border-gold-200 shadow-sm">
                  <div className="w-9 h-9 rounded-lg bg-burgundy-100 text-burgundy-800 flex items-center justify-center mb-3">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-espresso-900 mb-1">
                    {t.foco.responsibilities.items[2].title}
                  </h4>
                  <p className="text-xs text-espresso-700 leading-relaxed">
                    {t.foco.responsibilities.items[2].desc}
                  </p>
                </div>

                {/* Pillar 4 */}
                <div className="bg-white p-4 rounded-xl border border-gold-200 shadow-sm">
                  <div className="w-9 h-9 rounded-lg bg-burgundy-100 text-burgundy-800 flex items-center justify-center mb-3">
                    <LineChart className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-espresso-900 mb-1">
                    {t.foco.responsibilities.items[3].title}
                  </h4>
                  <p className="text-xs text-espresso-700 leading-relaxed">
                    {t.foco.responsibilities.items[3].desc}
                  </p>
                </div>
              </div>

              {/* Land Security Reassurance Callout */}
              <div className="mt-6 bg-gradient-to-r from-burgundy-900 to-burgundy-800 text-ivory-100 p-4 sm:p-5 rounded-xl border border-gold-400 flex items-center gap-4">
                <div className="p-2.5 bg-gold-400 rounded-lg text-burgundy-950 flex-shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-gold-300">
                    {t.foco.investmentCard.landSecurityText}
                  </h4>
                  <p className="text-xs text-ivory-200/90 mt-0.5">
                    {t.foco.investmentCard.landSecurityNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Slogan Call to Action */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <a
                href="tel:8885993088"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-burgundy-700 hover:bg-burgundy-800 text-gold-300 border border-gold-400 px-7 py-3.5 rounded-xl font-bold text-sm shadow-md transition-all"
              >
                <Phone className="w-4 h-4 text-gold-400 animate-pulse" />
                <span>{t.foco.ctaCall}</span>
              </a>

              <a
                href="#lead-form"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-ivory-100 hover:bg-ivory-200 text-espresso-900 border border-gold-300 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all"
              >
                <FileText className="w-4 h-4 text-burgundy-700" />
                <span>{t.foco.ctaBrochure}</span>
              </a>
            </div>
          </div>

          {/* Right Column: High-Res Official FOCO Flyer Poster */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-gold-300/80 group max-w-md w-full">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/images/foco_franchise_poster.jpg"
                  alt="Dakshina Ruchulu FOCO Franchise Official Blueprint"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-burgundy-900/90 backdrop-blur-sm text-center border-t border-gold-400/50">
                <p className="text-xs text-gold-300 font-semibold">
                  Official Retail FOCO Franchise Blueprint
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
