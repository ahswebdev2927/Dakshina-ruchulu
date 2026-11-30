'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Calculator, TrendingUp, ShieldCheck, HelpCircle } from 'lucide-react';

export default function RoiCalculator() {
  const { t, language } = useLanguage();
  const [modelType, setModelType] = useState<'foco' | 'stockpoint'>('foco');
  
  // FOCO Slider: Monthly store sales (₹2 Lakhs to ₹20 Lakhs)
  const [focoMonthlySales, setFocoMonthlySales] = useState<number>(600000);
  
  // District Hub Slider: Total district monthly sales (₹15 Lakhs to ₹1 Crore)
  const [hubMonthlySales, setHubMonthlySales] = useState<number>(3500000);

  // FOCO Calculations
  const focoMonthlyCommission = focoMonthlySales * 0.10;
  const focoAnnualReturn = focoMonthlyCommission * 12;
  const focoRoiPercent = Math.round((focoAnnualReturn / 600000) * 100);

  // Hub Calculations (2% on district sales + 1% retaining bonus on ₹20L = ₹20,000/mo)
  const hubMonthlyCommission = (hubMonthlySales * 0.02) + 20000;
  const hubAnnualReturn = hubMonthlyCommission * 12;
  const hubRoiPercent = Math.round((hubAnnualReturn / 2000000) * 100);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <section id="calculator" className="py-16 lg:py-24 bg-white border-b border-gold-300/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-burgundy-50 border border-gold-400/50 rounded-full px-4 py-1 mb-3">
            <Calculator className="w-4 h-4 text-burgundy-700" />
            <span className="text-xs font-bold uppercase tracking-wider text-burgundy-800">
              Interactive ROI Simulator
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-espresso-900 tracking-tight">
            {t.roiCalculator.title}
          </h2>
          <p className="mt-3 text-base text-espresso-700">
            {t.roiCalculator.subtitle}
          </p>

          {/* Model Switcher Tabs */}
          <div className="mt-6 inline-flex p-1 bg-ivory-100 rounded-xl border border-gold-300/60 shadow-sm">
            <button
              onClick={() => setModelType('foco')}
              className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all ${
                modelType === 'foco'
                  ? 'bg-burgundy-700 text-gold-200 shadow-md'
                  : 'text-espresso-700 hover:text-burgundy-800'
              }`}
            >
              Retail FOCO Model (₹6 Lakhs)
            </button>
            <button
              onClick={() => setModelType('stockpoint')}
              className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all ${
                modelType === 'stockpoint'
                  ? 'bg-burgundy-700 text-gold-200 shadow-md'
                  : 'text-espresso-700 hover:text-burgundy-800'
              }`}
            >
              District Stock Point (₹20 Lakhs)
            </button>
          </div>
        </div>

        {/* Calculator Body Card */}
        <div className="bg-gradient-to-br from-ivory-50 via-white to-ivory-50 rounded-2xl border-2 border-gold-300 p-6 sm:p-10 shadow-luxury">
          {modelType === 'foco' ? (
            <div>
              {/* FOCO Investment Context */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-gold-200">
                <div>
                  <span className="text-xs text-espresso-600 uppercase font-medium block">Franchise Model</span>
                  <span className="text-lg font-bold text-burgundy-800">FOCO Retail Outlet (10% Sales Commission)</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-espresso-600 uppercase font-medium block">Total Capital Outlay</span>
                  <span className="text-2xl font-bold font-montserrat text-burgundy-700">₹6,00,000</span>
                </div>
              </div>

              {/* Slider Control */}
              <div className="py-8">
                <div className="flex justify-between items-center mb-3">
                  <label htmlFor="foco-slider" className="text-sm font-semibold text-espresso-900">
                    {t.roiCalculator.sliderLabel}
                  </label>
                  <span className="text-2xl font-extrabold font-montserrat text-burgundy-700">
                    {formatCurrency(focoMonthlySales)}
                  </span>
                </div>

                <input
                  id="foco-slider"
                  type="range"
                  min={200000}
                  max={2000000}
                  step={50000}
                  value={focoMonthlySales}
                  onChange={(e) => setFocoMonthlySales(Number(e.target.value))}
                  className="w-full h-3 bg-gold-200 rounded-lg appearance-none cursor-pointer accent-burgundy-700"
                />

                <div className="flex justify-between text-xs text-espresso-600 mt-2 font-montserrat">
                  <span>₹2,00,000 / mo</span>
                  <span>₹10,00,000 / mo</span>
                  <span>₹20,00,000 / mo</span>
                </div>
              </div>

              {/* Result Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="bg-gradient-to-br from-burgundy-900 to-burgundy-800 text-ivory-100 p-5 rounded-xl border border-gold-400/50 shadow-md">
                  <span className="text-xs text-gold-300 font-medium block">
                    {t.roiCalculator.monthlyCommissionLabel}
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold font-montserrat text-gold-400 mt-1 block">
                    {formatCurrency(focoMonthlyCommission)}
                  </span>
                  <span className="text-[11px] text-ivory-200/80 mt-1 block">Direct monthly payout</span>
                </div>

                <div className="bg-ivory-100 p-5 rounded-xl border border-gold-300 shadow-sm">
                  <span className="text-xs text-espresso-600 font-medium block">
                    {t.roiCalculator.annualReturnLabel}
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold font-montserrat text-burgundy-800 mt-1 block">
                    {formatCurrency(focoAnnualReturn)}
                  </span>
                  <span className="text-[11px] text-espresso-700 mt-1 block">Estimated 12-month earnings</span>
                </div>

                <div className="bg-gold-50 p-5 rounded-xl border border-gold-400 shadow-sm">
                  <span className="text-xs text-espresso-600 font-medium block">
                    Projected Annual Yield
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold font-montserrat text-gold-700 mt-1 block">
                    ~{focoRoiPercent}%
                  </span>
                  <span className="text-[11px] text-espresso-700 mt-1 block">Backed by Land Security</span>
                </div>
              </div>
            </div>
          ) : (
            <div>
              {/* District Hub Context */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-gold-200">
                <div>
                  <span className="text-xs text-espresso-600 uppercase font-medium block">Franchise Model</span>
                  <span className="text-lg font-bold text-burgundy-800">District Stock Point (2% Sales + 1% Retaining Bonus)</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-espresso-600 uppercase font-medium block">Total Capital Outlay</span>
                  <span className="text-2xl font-bold font-montserrat text-burgundy-700">₹20,00,000</span>
                </div>
              </div>

              {/* Slider Control */}
              <div className="py-8">
                <div className="flex justify-between items-center mb-3">
                  <label htmlFor="hub-slider" className="text-sm font-semibold text-espresso-900">
                    Estimated Total Monthly District Sales (Outlets + Direct Agents):
                  </label>
                  <span className="text-2xl font-extrabold font-montserrat text-burgundy-700">
                    {formatCurrency(hubMonthlySales)}
                  </span>
                </div>

                <input
                  id="hub-slider"
                  type="range"
                  min={1000000}
                  max={10000000}
                  step={250000}
                  value={hubMonthlySales}
                  onChange={(e) => setHubMonthlySales(Number(e.target.value))}
                  className="w-full h-3 bg-gold-200 rounded-lg appearance-none cursor-pointer accent-burgundy-700"
                />

                <div className="flex justify-between text-xs text-espresso-600 mt-2 font-montserrat">
                  <span>₹10,00,000 / mo</span>
                  <span>₹50,00,000 / mo</span>
                  <span>₹1,00,00,000 / mo</span>
                </div>
              </div>

              {/* Result Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="bg-gradient-to-br from-burgundy-900 to-burgundy-800 text-ivory-100 p-5 rounded-xl border border-gold-400/50 shadow-md">
                  <span className="text-xs text-gold-300 font-medium block">
                    Monthly Returns (2% + 1% Bonus)
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold font-montserrat text-gold-400 mt-1 block">
                    {formatCurrency(hubMonthlyCommission)}
                  </span>
                  <span className="text-[11px] text-ivory-200/80 mt-1 block">Includes ₹20,000/mo retaining bonus</span>
                </div>

                <div className="bg-ivory-100 p-5 rounded-xl border border-gold-300 shadow-sm">
                  <span className="text-xs text-espresso-600 font-medium block">
                    Projected Annual Return
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold font-montserrat text-burgundy-800 mt-1 block">
                    {formatCurrency(hubAnnualReturn)}
                  </span>
                  <span className="text-[11px] text-espresso-700 mt-1 block">Estimated 12-month earnings</span>
                </div>

                <div className="bg-gold-50 p-5 rounded-xl border border-gold-400 shadow-sm">
                  <span className="text-xs text-espresso-600 font-medium block">
                    Annual Capital Yield
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold font-montserrat text-gold-700 mt-1 block">
                    ~{hubRoiPercent}%
                  </span>
                  <span className="text-[11px] text-espresso-700 mt-1 block">With EV Auto distribution</span>
                </div>
              </div>
            </div>
          )}

          {/* Legal Disclaimer */}
          <div className="mt-8 pt-5 border-t border-gold-200 text-xs text-espresso-600 flex items-start gap-2">
            <HelpCircle className="w-4 h-4 text-gold-600 flex-shrink-0 mt-0.5" />
            <p>{t.roiCalculator.disclaimer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
