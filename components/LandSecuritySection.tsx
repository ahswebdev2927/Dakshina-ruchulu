'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ShieldCheck, FileCheck2, Scale, Lock, CheckCircle2 } from 'lucide-react';

export default function LandSecuritySection() {
  const { t } = useLanguage();

  return (
    <section id="landsecurity" className="py-16 lg:py-24 bg-white border-b border-gold-300/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-burgundy-50 border border-gold-400/50 rounded-full px-4 py-1 mb-3">
            <ShieldCheck className="w-4 h-4 text-burgundy-700" />
            <span className="text-xs font-bold uppercase tracking-wider text-burgundy-800">
              {t.landSecurity.badge}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-espresso-900 tracking-tight">
            {t.landSecurity.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-espresso-700 leading-relaxed">
            {t.landSecurity.description}
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Pillar 1 */}
          <div className="bg-ivory-50 p-6 sm:p-7 rounded-2xl border border-gold-300 shadow-sm relative overflow-hidden group hover:shadow-luxury transition-all">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-burgundy-700 to-burgundy-900 text-gold-300 flex items-center justify-center mb-5 shadow-md">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-espresso-900 mb-2">
              {t.landSecurity.pillars[0].title}
            </h3>
            <p className="text-xs sm:text-sm text-espresso-700 leading-relaxed">
              {t.landSecurity.pillars[0].desc}
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="bg-ivory-50 p-6 sm:p-7 rounded-2xl border border-gold-300 shadow-sm relative overflow-hidden group hover:shadow-luxury transition-all">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-burgundy-700 to-burgundy-900 text-gold-300 flex items-center justify-center mb-5 shadow-md">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-espresso-900 mb-2">
              {t.landSecurity.pillars[1].title}
            </h3>
            <p className="text-xs sm:text-sm text-espresso-700 leading-relaxed">
              {t.landSecurity.pillars[1].desc}
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="bg-ivory-50 p-6 sm:p-7 rounded-2xl border border-gold-300 shadow-sm relative overflow-hidden group hover:shadow-luxury transition-all">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-burgundy-700 to-burgundy-900 text-gold-300 flex items-center justify-center mb-5 shadow-md">
              <Scale className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-espresso-900 mb-2">
              {t.landSecurity.pillars[2].title}
            </h3>
            <p className="text-xs sm:text-sm text-espresso-700 leading-relaxed">
              {t.landSecurity.pillars[2].desc}
            </p>
          </div>
        </div>

        {/* Comparison Table: Traditional Franchise vs Dakshina Ruchulu FOCO */}
        <div className="bg-gradient-to-r from-ivory-100 to-gold-50/50 rounded-2xl border border-gold-300 p-6 sm:p-8 overflow-x-auto shadow-sm">
          <h3 className="font-serif font-bold text-xl text-burgundy-900 mb-4 text-center">
            How Dakshina Ruchulu Protects You Better Than Ordinary Franchises
          </h3>

          <div className="min-w-[600px]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-gold-300/80 text-espresso-600 uppercase text-[11px] tracking-wider">
                  <th className="pb-3 font-semibold">Key Feature</th>
                  <th className="pb-3 font-semibold text-red-700">Ordinary Retail Franchises</th>
                  <th className="pb-3 font-bold text-burgundy-800">Dakshina Ruchulu FOCO Model</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold-200/60">
                <tr>
                  <td className="py-3 font-medium text-espresso-900">Capital Security</td>
                  <td className="py-3 text-espresso-700">Zero security. 100% loss risk if store shuts down.</td>
                  <td className="py-3 font-bold text-burgundy-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                    <span>Company-Provided Land Security Backed</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 font-medium text-espresso-900">Store Rent & Lease</td>
                  <td className="py-3 text-espresso-700">Franchisee pays rent every month out of pocket.</td>
                  <td className="py-3 font-bold text-burgundy-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                    <span>Company 100% pays & handles store lease</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 font-medium text-espresso-900">Staff Hiring & Salaries</td>
                  <td className="py-3 text-espresso-700">Franchisee must recruit, train, and pay wages.</td>
                  <td className="py-3 font-bold text-burgundy-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                    <span>Company recruits & disburses all salaries</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 font-medium text-espresso-900">Daily Presence Required</td>
                  <td className="py-3 text-espresso-700">Must sit in store 10–12 hours every day.</td>
                  <td className="py-3 font-bold text-burgundy-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                    <span>Zero presence required. Track sales on mobile</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
