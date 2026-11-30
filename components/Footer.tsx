'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { Phone, Mail, MapPin, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-burgundy-950 text-ivory-100 pt-16 pb-24 lg:pb-16 border-t-2 border-gold-400/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-gold-400/20">
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative w-56 h-14">
                <Image
                  src="/images/logo_white.png"
                  alt="Dakshina Ruchulu Logo"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-sm font-semibold text-gold-300">
              {t.footer.tagline}
            </p>
            <p className="text-xs text-ivory-200/80 max-w-sm leading-relaxed">
              {t.footer.description}
            </p>
            <div className="inline-flex items-center gap-2 text-xs bg-burgundy-900/80 px-3 py-1.5 rounded-full border border-gold-400/40 text-gold-300">
              <ShieldCheck className="w-4 h-4 text-gold-400" />
              <span>Company-Provided Land Security Backed</span>
            </div>
          </div>

          {/* Quick Navigation to the 4 Dedicated Pages */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-widest text-gold-400">
              {t.footer.quickLinksHeader}
            </h4>
            <ul className="space-y-2 text-xs text-ivory-200/90 font-medium">
              <li>
                <Link href="/" className="hover:text-gold-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-gold-300 transition-colors">
                  About Us (Our Story & Vision)
                </Link>
              </li>
              <li>
                <Link href="/our-promise" className="hover:text-gold-300 transition-colors">
                  Our Promise (Purity Standards)
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-gold-300 transition-colors">
                  Contact Us (Franchise Desk)
                </Link>
              </li>
              <li>
                <Link href="/#products" className="hover:text-gold-300 transition-colors">
                  6 Heritage Product Categories
                </Link>
              </li>
              <li>
                <Link href="/#franchise" className="hover:text-gold-300 transition-colors">
                  FOCO Franchise (₹6 Lakhs) & District Hub
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contacts */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-widest text-gold-400">
              {t.footer.contactHeader}
            </h4>
            <div className="space-y-2.5 text-xs text-ivory-200/90">
              <a
                href="tel:8885993088"
                className="flex items-center gap-2 hover:text-gold-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span className="font-montserrat text-sm font-bold text-gold-300">8885993088</span>
              </a>
              <a
                href="mailto:dakshinaruchulu9@gmail.com"
                className="flex items-center gap-2 hover:text-gold-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>dakshinaruchulu9@gmail.com</span>
              </a>
              <div className="flex items-start gap-2 pt-1 text-ivory-300">
                <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <span>
                  Expanding rapidly across Telangana and Andhra Pradesh. Flagship outlets & district hubs in progress.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer & Copyright */}
        <div className="pt-8 text-xs text-ivory-300/70 space-y-3">
          <p className="leading-relaxed">
            <strong>{t.footer.legalHeader}:</strong> {t.footer.disclaimerText}
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-3 border-t border-gold-400/10 text-[11px]">
            <p>© {new Date().getFullYear()} {t.footer.rights}</p>
            <p className="flex items-center gap-1 text-gold-400/80">
              <span>Authentic Telugu Flavors</span>
              <span>•</span>
              <span>Handcrafted for Excellence</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
