'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StickyMobileDock from '@/components/StickyMobileDock';
import { useLanguage } from '@/context/LanguageContext';
import { History, Sparkles, CheckCircle2, ChevronRight, Award, Users, HeartHandshake, ShieldCheck, ArrowRight } from 'lucide-react';

export default function AboutUsPage() {
  const { t, language } = useLanguage();

  return (
    <main className="min-h-screen flex flex-col bg-ivory-100">
      <Navbar />

      {/* Page Header / Breadcrumb */}
      <section className="bg-gradient-to-b from-burgundy-950 via-burgundy-900 to-burgundy-950 text-ivory-100 py-16 lg:py-20 border-b-2 border-gold-400/60 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 text-xs text-gold-300 mb-4 font-medium">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gold-500" />
            <span className="text-ivory-100 font-semibold">About Us</span>
          </div>

          <div className="inline-flex items-center gap-2 bg-burgundy-800/80 border border-gold-400/50 rounded-full px-4 py-1 mb-4 shadow-sm">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
              {language === 'te' ? 'మా గురించి & వారసత్వం' : 'Our Heritage & Philosophy'}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight">
            {language === 'te' ? 'తెలుగు వారి సాంప్రదాయ ఆహార వైభవం' : 'The Soul of South Indian Heritage Foods'}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gold-200/90 max-w-2xl mx-auto leading-relaxed">
            {language === 'te'
              ? 'ప్రాచీన తెలుగు రుచులను, గానుగ నూనెలను, రోట్లో దంచిన పొడులను మళ్లీ ప్రతి ఇంటికీ అందించాలనే గొప్ప సంకల్పం.'
              : 'Reviving heirloom culinary treasures with zero preservatives and empowering working professionals through stress-free FOCO franchise ownership.'}
          </p>
        </div>
      </section>

      {/* Detailed Story & Heritage Section */}
      <section className="py-16 lg:py-24 bg-white border-b border-gold-300/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Origin Story */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600 block">
                {language === 'te' ? 'మా ప్రారంభ ప్రయాణం' : 'The Genesis of Dakshina Ruchulu'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-espresso-900 font-bold leading-tight">
                {language === 'te' 
                  ? 'కల్తీ లేని అసలైన రుచులు... మన సంస్కృతికి ప్రతీక'
                  : 'A Return to Pure Origins in an Era of Industrial Food'}
              </h2>
              <p className="text-base text-espresso-800 leading-relaxed">
                {t.about.story}
              </p>
              <p className="text-sm text-espresso-700 leading-relaxed">
                {language === 'te'
                  ? 'ఆంధ్రప్రదేశ్, తెలంగాణ ప్రాంతాల్లోని ప్రతి పల్లెటూరులో అమ్మమ్మలు, నానమ్మలు ఎంతో శ్రద్ధతో తయారుచేసిన పిండివంటలు, ఘాటైన నాటుకోడి, మటన్, రొయ్యల పచ్చళ్ళు, ఆవకాయల రుచిని నేటి తరానికి అందించడమే మా కర్తవ్యం.'
                  : 'From Rayalaseema to the Coastal Circars and Telangana, our heirloom recipes are prepared using cold-pressed groundnut oil, stone-ground spices, and pure unpolished grains directly sourced from local farming communities.'}
              </p>
            </div>

            <div className="md:col-span-5">
              <div className="bg-gradient-to-br from-burgundy-900 to-burgundy-950 text-ivory-100 p-8 rounded-2xl border-2 border-gold-400/60 shadow-luxury space-y-4 text-center">
                <div className="w-16 h-16 rounded-full bg-gold-400/20 border border-gold-400 flex items-center justify-center mx-auto text-gold-300">
                  <History className="w-8 h-8" />
                </div>
                <h3 className="font-serif font-bold text-2xl text-gold-300">
                  Dakshina Ruchulu
                </h3>
                <p className="text-xs text-ivory-200/90 leading-relaxed font-light">
                  {language === 'te'
                    ? 'సాంప్రదాయ రుచులు. ఆధునిక వ్యాపార అవకాశం. మీ పెట్టుబడికి ల్యాండ్ సెక్యూరిటీ భరోసా.'
                    : 'Authentic Indian Food Culture combined with a professionally managed, asset-backed FOCO business opportunity.'}
                </p>
                <div className="pt-4 border-t border-gold-400/30 flex justify-around text-xs text-gold-300 font-semibold">
                  <span>100% Purity</span>
                  <span>•</span>
                  <span>FOCO Model</span>
                  <span>•</span>
                  <span>Land Security</span>
                </div>
              </div>
            </div>
          </div>

          {/* Core Mission Cards */}
          <div className="pt-8">
            <h3 className="text-2xl font-serif font-bold text-burgundy-900 text-center mb-8">
              {t.about.missionTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-ivory-50 p-7 rounded-2xl border border-gold-300 shadow-sm flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-burgundy-700 text-gold-300 flex items-center justify-center flex-shrink-0">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-base text-espresso-900 mb-1">
                    {language === 'te' ? '1. గృహస్తులకు స్వచ్ఛమైన ఆహారం' : '1. Wholesome Food for Every Household'}
                  </h4>
                  <p className="text-xs sm:text-sm text-espresso-700 leading-relaxed">
                    {t.about.missionPoints[0]}
                  </p>
                </div>
              </div>

              <div className="bg-ivory-50 p-7 rounded-2xl border border-gold-300 shadow-sm flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold-500 text-espresso-950 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-base text-espresso-900 mb-1">
                    {language === 'te' ? '2. ఉద్యోగులకు లాభదాయక వ్యాపార అవకాశం' : '2. Asset-Backed Passive Wealth for Professionals'}
                  </h4>
                  <p className="text-xs sm:text-sm text-espresso-700 leading-relaxed">
                    {t.about.missionPoints[1]}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Brand Pillars */}
          <div className="pt-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-white rounded-xl border border-gold-200 shadow-sm">
                <span className="text-2xl font-bold font-montserrat text-burgundy-700 block">6+</span>
                <span className="text-xs text-espresso-700 font-medium mt-1 block">Culinary Ranges</span>
              </div>
              <div className="p-4 bg-white rounded-xl border border-gold-200 shadow-sm">
                <span className="text-2xl font-bold font-montserrat text-gold-600 block">100%</span>
                <span className="text-xs text-espresso-700 font-medium mt-1 block">Cold-Pressed Oils</span>
              </div>
              <div className="p-4 bg-white rounded-xl border border-gold-200 shadow-sm">
                <span className="text-2xl font-bold font-montserrat text-burgundy-700 block">10%</span>
                <span className="text-xs text-espresso-700 font-medium mt-1 block">FOCO Sales Commission</span>
              </div>
              <div className="p-4 bg-white rounded-xl border border-gold-200 shadow-sm">
                <span className="text-2xl font-bold font-montserrat text-heritage-green block">FSSAI</span>
                <span className="text-xs text-espresso-700 font-medium mt-1 block">Quality Certified</span>
              </div>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="bg-gradient-to-r from-burgundy-900 to-burgundy-800 text-ivory-100 p-8 rounded-2xl border border-gold-400/60 shadow-luxury flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-serif font-bold text-white">
                {language === 'te' ? 'మా రుచులను చూడాలనుకుంటున్నారా?' : 'Ready to explore our authentic product lineup?'}
              </h3>
              <p className="text-xs sm:text-sm text-ivory-200 mt-1">
                {language === 'te' 
                  ? 'పిండివంటలు, నాన్-వెజ్ పచ్చళ్ళు, చిక్కీలు, మిల్లెట్ ఉత్పత్తులను వీక్షించండి.'
                  : 'Discover authentic South Indian snacks, non-veg pickles, stone-ground podis, and millets.'}
              </p>
            </div>
            <Link
              href="/#products"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 text-espresso-950 font-bold px-6 py-3 rounded-xl shadow-md transition-all whitespace-nowrap"
            >
              <span>{language === 'te' ? 'ఉత్పత్తులను చూడండి' : 'View Products'}</span>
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
