'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { Phone, Mail, Globe, Menu, X, ChevronRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'te' : 'en');
  };

  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full bg-ivory-100/95 backdrop-blur-md border-b border-gold-300/40 shadow-sm">
      {/* Top Utility Announcement Bar */}
      <div className="bg-burgundy-900 text-ivory-100 text-xs py-2 px-4 border-b border-gold-400/30">
        <div className="max-w-7xl mx-auto flex justify-between items-center flex-wrap gap-2">
          <div className="flex items-center space-x-4">
            <a 
              href="tel:8885993088" 
              className="flex items-center gap-1.5 hover:text-gold-300 transition-colors font-medium tracking-wide"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>{t.nav.callNow}: <strong className="font-montserrat text-gold-300">8885993088</strong></span>
            </a>
            <span className="hidden sm:inline text-gold-600">•</span>
            <a 
              href="mailto:dakshinaruchulu9@gmail.com" 
              className="hidden sm:flex items-center gap-1.5 hover:text-gold-300 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-gold-400" />
              <span>{t.nav.email}</span>
            </a>
          </div>

          <div className="flex items-center space-x-3 ml-auto">
            {/* Quick Land Security Badge */}
            <div className="hidden lg:flex items-center gap-1 text-[11px] bg-burgundy-800/80 px-2.5 py-0.5 rounded-full border border-gold-500/40 text-gold-200">
              <ShieldCheck className="w-3 h-3 text-gold-400" />
              <span>Company-Provided Land Security Backed</span>
            </div>

            {/* Language Switcher Pill */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-400/20 hover:bg-gold-400/30 border border-gold-400/60 text-gold-300 text-xs font-semibold transition-all hover:scale-105 active:scale-95 shadow-sm"
              title="Switch Language / భాషను మార్చండి"
            >
              <Globe className="w-3.5 h-3.5 text-gold-300" />
              <span>{language === 'en' ? 'తెలుగు' : 'English'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-48 sm:w-56 h-14">
              <Image
                src="/images/logo_burgundy.png"
                alt="Dakshina Ruchulu"
                fill
                className="object-contain object-left group-hover:opacity-95 transition-opacity"
                priority
              />
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-7 text-espresso-900 font-medium text-sm">
            <Link
              href="/"
              className={`py-2 relative transition-colors ${
                isActive('/') ? 'text-burgundy-700 font-bold' : 'hover:text-burgundy-600'
              }`}
            >
              <span>{t.nav.home}</span>
              {isActive('/') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-burgundy-700 rounded-full" />
              )}
            </Link>

            <Link
              href="/products"
              className={`py-2 relative transition-colors ${
                isActive('/products') ? 'text-burgundy-700 font-bold' : 'hover:text-burgundy-600'
              }`}
            >
              <span>{t.nav.products}</span>
              {isActive('/products') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-burgundy-700 rounded-full" />
              )}
            </Link>

            <Link
              href="/franchise"
              className={`py-2 relative transition-colors ${
                isActive('/franchise') ? 'text-burgundy-700 font-bold' : 'hover:text-burgundy-600'
              }`}
            >
              <span className="text-burgundy-800 font-semibold">{t.nav.franchise}</span>
              {isActive('/franchise') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-burgundy-700 rounded-full" />
              )}
            </Link>

            <Link
              href="/about-us"
              className={`py-2 relative transition-colors ${
                isActive('/about-us') ? 'text-burgundy-700 font-bold' : 'hover:text-burgundy-600'
              }`}
            >
              <span>{t.nav.about}</span>
              {isActive('/about-us') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-burgundy-700 rounded-full" />
              )}
            </Link>

            <Link
              href="/our-promise"
              className={`py-2 relative transition-colors ${
                isActive('/our-promise') ? 'text-burgundy-700 font-bold' : 'hover:text-burgundy-600'
              }`}
            >
              <span>{t.nav.promise}</span>
              {isActive('/our-promise') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-burgundy-700 rounded-full" />
              )}
            </Link>

            <Link
              href="/contact-us"
              className={`py-2 relative transition-colors ${
                isActive('/contact-us') ? 'text-burgundy-700 font-bold' : 'hover:text-burgundy-600'
              }`}
            >
              <span>{t.nav.contact}</span>
              {isActive('/contact-us') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-burgundy-700 rounded-full" />
              )}
            </Link>
          </nav>

          {/* Desktop Right Action: High-Impact Gold Button */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-burgundy-700 to-burgundy-800 text-ivory-100 hover:from-burgundy-800 hover:to-burgundy-900 border border-gold-400 px-5 py-2.5 rounded-lg text-sm font-semibold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span>{t.nav.enquireBtn}</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={toggleLanguage}
              className="px-2.5 py-1 rounded bg-gold-400/20 text-burgundy-800 border border-gold-400/50 text-xs font-semibold"
            >
              {language === 'en' ? 'తె' : 'EN'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-espresso-900 hover:text-burgundy-600 hover:bg-ivory-200 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-ivory-100 border-b border-gold-300 px-4 pt-2 pb-6 space-y-3 shadow-xl animate-in slide-in-from-top-2">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between py-2 text-espresso-900 font-medium border-b border-gold-200/50"
          >
            <span>{t.nav.home}</span>
            <ChevronRight className="w-4 h-4 text-gold-600" />
          </Link>
          <Link
            href="/#products"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between py-2 text-espresso-900 font-medium border-b border-gold-200/50"
          >
            <span>{t.nav.products}</span>
            <ChevronRight className="w-4 h-4 text-gold-600" />
          </Link>
          <Link
            href="/#franchise"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between py-2 text-burgundy-800 font-bold border-b border-gold-200/50"
          >
            <span>{t.nav.franchise} (₹6 Lakhs)</span>
            <ChevronRight className="w-4 h-4 text-gold-600" />
          </Link>
          <Link
            href="/about-us"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between py-2 text-espresso-900 font-medium border-b border-gold-200/50"
          >
            <span>{t.nav.about}</span>
            <ChevronRight className="w-4 h-4 text-gold-600" />
          </Link>
          <Link
            href="/our-promise"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between py-2 text-espresso-900 font-medium border-b border-gold-200/50"
          >
            <span>{t.nav.promise}</span>
            <ChevronRight className="w-4 h-4 text-gold-600" />
          </Link>
          <Link
            href="/contact-us"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between py-2 text-espresso-900 font-medium border-b border-gold-200/50"
          >
            <span>{t.nav.contact}</span>
            <ChevronRight className="w-4 h-4 text-gold-600" />
          </Link>

          <div className="pt-2">
            <Link
              href="/contact-us"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-burgundy-700 text-ivory-100 py-3 rounded-lg font-semibold shadow-md"
            >
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span>{t.nav.enquireBtn}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
