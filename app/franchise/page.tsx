'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StickyMobileDock from '@/components/StickyMobileDock';
import FocoModelSection from '@/components/FocoModelSection';
import DistrictStockPointSection from '@/components/DistrictStockPointSection';
import RoiCalculator from '@/components/RoiCalculator';
import LandSecuritySection from '@/components/LandSecuritySection';
import LeadForm from '@/components/LeadForm';
import { useLanguage } from '@/context/LanguageContext';
import { ShieldCheck, ChevronRight, Sparkles, Building2, TrendingUp, CheckCircle2 } from 'lucide-react';

export default function FranchisePage() {
  const { t, language } = useLanguage();

  return (
    <main className="min-h-screen flex flex-col bg-ivory-100">
      <Navbar />

      {/* Page Header / Breadcrumb */}
      <section className="bg-gradient-to-b from-burgundy-950 via-burgundy-900 to-burgundy-950 text-ivory-100 py-16 lg:py-20 border-b-2 border-gold-400/60 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="flex items-center justify-center gap-2 text-xs text-gold-300 mb-4 font-medium">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gold-500" />
            <span className="text-ivory-100 font-semibold">Franchise</span>
          </div>

          <div className="inline-flex items-center gap-2 bg-burgundy-800/80 border border-gold-400/50 rounded-full px-4 py-1 mb-4 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-gold-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
              {language === 'te' ? 'వ్యాపార అవకాశం' : 'FOCO Franchise Business Opportunity'}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight">
            {language === 'te' ? 'మీ బిజినెస్ ఓనర్ షిప్ ప్రయాణం ఇక్కడే మొదలు' : 'Own Your Business. Let Us Manage It.'}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gold-200/90 max-w-2xl mx-auto leading-relaxed">
            {language === 'te'
              ? 'ప్రతిపాదిత ₹6 లక్షల పెట్టుబడితో FOCO ఫ్రాంచైజ్ పార్టనర్ అవ్వండి. షాప్ నిర్వహణ, సిబ్బంది, రోజువారీ ఆపరేషన్స్ అన్నీ కంపెనీయే చూసుకుంటుంది.'
              : 'Join our FOCO franchise model with a proposed investment of ₹6 Lakhs, company-managed daily operations, and company-provided land security.'}
          </p>
        </div>
      </section>

      {/* FOCO Section */}
      <FocoModelSection />

      {/* District Stock Point Hub */}
      <DistrictStockPointSection />

      {/* Interactive ROI Calculator */}
      <RoiCalculator />

      {/* Land Security Detail */}
      <LandSecuritySection />

      {/* Direct Callback Form */}
      <LeadForm />

      <Footer />
      <StickyMobileDock />
    </main>
  );
}
