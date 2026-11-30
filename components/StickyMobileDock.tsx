'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Phone, MessageCircle } from 'lucide-react';

export default function StickyMobileDock() {
  const { t } = useLanguage();

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-2.5 bg-ivory-100/95 backdrop-blur-md border-t border-gold-400/50 shadow-2xl flex items-center justify-between gap-2.5">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/918885993088?text=Hello%20Dakshina%20Ruchulu%2C%20I%20am%20interested%20in%20the%20FOCO%20Franchise%20Opportunity.%20Please%20share%20details."
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white py-3 px-3 rounded-lg font-bold text-sm shadow-md transition-transform active:scale-95"
      >
        <MessageCircle className="w-5 h-5 fill-white stroke-[#25D366]" />
        <span>{t.nav.whatsapp}</span>
      </a>

      {/* Direct Call Button */}
      <a
        href="tel:8885993088"
        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-burgundy-700 to-burgundy-900 text-gold-200 border border-gold-400/60 py-3 px-3 rounded-lg font-bold text-sm shadow-md transition-transform active:scale-95"
      >
        <Phone className="w-4 h-4 text-gold-400 animate-pulse" />
        <span>{t.nav.callNow}</span>
      </a>
    </div>
  );
}
