'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Heart, Sparkles, CheckCircle2, History } from 'lucide-react';

export default function HeritageStory() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-16 lg:py-24 bg-ivory-100/60 border-b border-gold-300/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Visual Storytelling */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative rounded-2xl overflow-hidden border-2 border-gold-300 p-8 bg-gradient-to-br from-burgundy-900 via-burgundy-800 to-burgundy-950 text-ivory-100 shadow-luxury">
              <div className="w-12 h-12 rounded-full bg-gold-400/20 border border-gold-400 flex items-center justify-center text-gold-300 mb-6">
                <History className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-gold-300 mb-3">
                Dakshina Ruchulu
              </h3>
              <p className="text-xs sm:text-sm text-ivory-200/90 leading-relaxed font-light">
                Rooted in the timeless culinary landscapes of Andhra Pradesh, Telangana, and the Deccan Plateau.
                We bridge grandmother heirloom secrets with modern hygienic food production and professional franchise governance.
              </p>
              <div className="mt-6 pt-5 border-t border-gold-400/30 flex items-center justify-between text-xs text-gold-300">
                <span>Traditional Taste</span>
                <span>•</span>
                <span>Uncompromised Purity</span>
                <span>•</span>
                <span>Equitable Growth</span>
              </div>
            </div>
          </div>

          {/* Right Column: Mission & Soul */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-burgundy-50 border border-gold-400/50 rounded-full px-4 py-1">
              <Sparkles className="w-4 h-4 text-gold-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-burgundy-800">
                {t.about.badge}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif text-espresso-900 tracking-tight">
              {t.about.title}
            </h2>

            <p className="text-base text-espresso-800 leading-relaxed">
              {t.about.story}
            </p>

            <div className="bg-white p-6 rounded-2xl border border-gold-300/80 shadow-sm space-y-3">
              <h4 className="font-serif font-bold text-base text-burgundy-800">
                {t.about.missionTitle}
              </h4>
              <div className="space-y-2.5">
                {t.about.missionPoints.map((point, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-espresso-700">
                    <CheckCircle2 className="w-4 h-4 text-gold-600 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
