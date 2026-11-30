'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StickyMobileDock from '@/components/StickyMobileDock';
import LeadForm from '@/components/LeadForm';
import { useLanguage } from '@/context/LanguageContext';
import { Phone, Mail, MapPin, MessageCircle, Sparkles, ChevronRight, Clock, ShieldCheck } from 'lucide-react';

export default function ContactUsPage() {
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
            <span className="text-ivory-100 font-semibold">Contact Us</span>
          </div>

          <div className="inline-flex items-center gap-2 bg-burgundy-800/80 border border-gold-400/50 rounded-full px-4 py-1 mb-4 shadow-sm">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
              {language === 'te' ? 'నేరుగా సంప్రదించండి' : 'Direct Inquiry Desk'}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight">
            {language === 'te' ? 'దక్షిణ రుచులు బిజినెస్ డెస్క్' : 'Get in Touch with Dakshina Ruchulu'}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gold-200/90 max-w-2xl mx-auto leading-relaxed">
            {language === 'te'
              ? 'ఫ్రాంచైజ్ వివరాలు, డిస్ట్రిక్ట్ స్టాక్ పాయింట్ లేదా ఆహార ఉత్పత్తుల సమాచారం కోసం మా టీమ్ తో మాట్లాడండి.'
              : 'Speak directly with our franchise expansion directors, enquire about FOCO partnerships, or connect regarding bulk orders.'}
          </p>
        </div>
      </section>

      {/* 3 Direct Contact Channels */}
      <section className="py-12 bg-white border-b border-gold-300/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Phone Channel */}
            <div className="bg-ivory-50 p-6 sm:p-7 rounded-2xl border border-gold-300 shadow-sm text-center flex flex-col justify-between hover:shadow-luxury transition-all">
              <div>
                <div className="w-12 h-12 rounded-xl bg-burgundy-100 text-burgundy-800 flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-burgundy-700 animate-pulse" />
                </div>
                <h3 className="font-serif font-bold text-lg text-espresso-900 mb-1">
                  Franchise Hotline
                </h3>
                <p className="text-xs text-espresso-600 mb-4">
                  Direct line to our Business Expansion Team
                </p>
                <span className="text-2xl font-extrabold font-montserrat text-burgundy-700 block mb-4">
                  8885993088
                </span>
              </div>
              <a
                href="tel:8885993088"
                className="w-full inline-flex items-center justify-center gap-2 bg-burgundy-700 hover:bg-burgundy-800 text-gold-200 py-3 rounded-xl font-bold text-xs shadow-md transition-all"
              >
                <Phone className="w-4 h-4 text-gold-400" />
                <span>Call Now: 8885993088</span>
              </a>
            </div>

            {/* WhatsApp Channel */}
            <div className="bg-ivory-50 p-6 sm:p-7 rounded-2xl border border-gold-300 shadow-sm text-center flex flex-col justify-between hover:shadow-luxury transition-all">
              <div>
                <div className="w-12 h-12 rounded-xl bg-green-100 text-[#25D366] flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-6 h-6 fill-[#25D366] stroke-white" />
                </div>
                <h3 className="font-serif font-bold text-lg text-espresso-900 mb-1">
                  Instant WhatsApp Desk
                </h3>
                <p className="text-xs text-espresso-600 mb-4">
                  Chat instantly & receive digital brochures
                </p>
                <span className="text-2xl font-extrabold font-montserrat text-heritage-green block mb-4">
                  +91 8885993088
                </span>
              </div>
              <a
                href="https://wa.me/918885993088?text=Hello%20Dakshina%20Ruchulu%2C%20I%20am%20interested%20in%20the%20FOCO%20Franchise%20Opportunity.%20Please%20share%20the%20dossier."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white py-3 rounded-xl font-bold text-xs shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white stroke-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Email Channel */}
            <div className="bg-ivory-50 p-6 sm:p-7 rounded-2xl border border-gold-300 shadow-sm text-center flex flex-col justify-between hover:shadow-luxury transition-all">
              <div>
                <div className="w-12 h-12 rounded-xl bg-gold-200 text-gold-900 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-gold-800" />
                </div>
                <h3 className="font-serif font-bold text-lg text-espresso-900 mb-1">
                  Corporate Inquiries
                </h3>
                <p className="text-xs text-espresso-600 mb-4">
                  For documentation & partnership inquiries
                </p>
                <span className="text-xs sm:text-sm font-semibold text-espresso-900 block mb-4 break-all">
                  dakshinaruchulu9@gmail.com
                </span>
              </div>
              <a
                href="mailto:dakshinaruchulu9@gmail.com"
                className="w-full inline-flex items-center justify-center gap-2 bg-espresso-900 hover:bg-espresso-950 text-gold-300 py-3 rounded-xl font-bold text-xs shadow-md transition-all"
              >
                <Mail className="w-4 h-4 text-gold-400" />
                <span>Send Corporate Email</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Lead Form Section */}
      <LeadForm />

      {/* Expansion Network Note */}
      <section className="py-12 bg-white border-b border-gold-300/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-burgundy-50 border border-gold-400/50 rounded-full px-4 py-1">
            <MapPin className="w-4 h-4 text-burgundy-700" />
            <span className="text-xs font-bold uppercase tracking-wider text-burgundy-800">
              Expansion Footprint
            </span>
          </div>
          <h3 className="text-2xl font-serif font-bold text-espresso-900">
            Expanding Rapidly Across Andhra Pradesh & Telangana
          </h3>
          <p className="text-xs sm:text-sm text-espresso-700 max-w-2xl mx-auto leading-relaxed">
            We are actively identifying prime commercial retail locations and district stock point territories in Hyderabad, Warangal, Karimnagar, Nizamabad, Khammam, Vijayawada, Guntur, Vizag, Tirupati, Kurnool, and Rajahmundry.
          </p>
          <div className="pt-2">
            <div className="inline-flex items-center gap-2 text-xs bg-gold-50 border border-gold-300 px-4 py-2 rounded-xl text-espresso-800 font-semibold">
              <ShieldCheck className="w-4 h-4 text-heritage-green" />
              <span>All franchise agreements backed by Company-Provided Land Security</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <StickyMobileDock />
    </main>
  );
}
