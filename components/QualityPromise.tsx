'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ShieldCheck, Award, HeartHandshake, Leaf, Droplets, Sparkles } from 'lucide-react';

export default function QualityPromise() {
  const { t } = useLanguage();

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-gold-300/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-gold-100 border border-gold-400 rounded-full px-4 py-1 mb-3">
            <Award className="w-4 h-4 text-gold-700" />
            <span className="text-xs font-bold uppercase tracking-wider text-burgundy-900">
              {t.promise.badge}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-espresso-900 tracking-tight">
            {t.promise.title}
          </h2>
        </div>

        {/* 4 Purity Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-ivory-50 p-6 rounded-2xl border border-gold-200 text-center hover:border-gold-400 transition-colors shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-burgundy-100 text-burgundy-800 flex items-center justify-center mx-auto mb-4">
              <Droplets className="w-6 h-6 text-burgundy-700" />
            </div>
            <h3 className="font-serif font-bold text-base text-espresso-900 mb-2">
              {t.promise.items[0].title}
            </h3>
            <p className="text-xs text-espresso-700 leading-relaxed">
              {t.promise.items[0].desc}
            </p>
          </div>

          <div className="bg-ivory-50 p-6 rounded-2xl border border-gold-200 text-center hover:border-gold-400 transition-colors shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-heritage-green/20 text-heritage-green flex items-center justify-center mx-auto mb-4">
              <Leaf className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-base text-espresso-900 mb-2">
              {t.promise.items[1].title}
            </h3>
            <p className="text-xs text-espresso-700 leading-relaxed">
              {t.promise.items[1].desc}
            </p>
          </div>

          <div className="bg-ivory-50 p-6 rounded-2xl border border-gold-200 text-center hover:border-gold-400 transition-colors shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-gold-200 text-gold-800 flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-gold-700" />
            </div>
            <h3 className="font-serif font-bold text-base text-espresso-900 mb-2">
              {t.promise.items[2].title}
            </h3>
            <p className="text-xs text-espresso-700 leading-relaxed">
              {t.promise.items[2].desc}
            </p>
          </div>

          <div className="bg-ivory-50 p-6 rounded-2xl border border-gold-200 text-center hover:border-gold-400 transition-colors shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-burgundy-100 text-burgundy-800 flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-6 h-6 text-burgundy-700" />
            </div>
            <h3 className="font-serif font-bold text-base text-espresso-900 mb-2">
              {t.promise.items[3].title}
            </h3>
            <p className="text-xs text-espresso-700 leading-relaxed">
              {t.promise.items[3].desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
