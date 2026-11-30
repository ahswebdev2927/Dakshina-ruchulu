'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { ChevronLeft, ChevronRight, ArrowRight, Pause, Play, Phone } from 'lucide-react';

interface SlideData {
  id: string;
  indicator: string;
  eyebrowEn: string;
  eyebrowTe: string;
  headlineEn: string;
  headlineTe: string;
  subheadingEn: string;
  subheadingTe: string;
  descriptionEn: string;
  descriptionTe: string;
  ctaTextEn: string;
  ctaTextTe: string;
  ctaHref: string;
  imageSrc: string;
  imageAltEn: string;
  imageAltTe: string;
}

const slides: SlideData[] = [
  {
    id: 'slide-products',
    indicator: '01 / 02',
    eyebrowEn: 'AUTHENTIC INDIAN FOOD COLLECTION',
    eyebrowTe: 'అచ్చమైన భారతీయ సాంప్రదాయ ఆహార శ్రేణి',
    headlineEn: 'Tradition in Every Taste.',
    headlineTe: 'ప్రతి రుచిలోనూ మన సాంప్రదాయం.',
    subheadingEn: 'Discover Our Product Collection',
    subheadingTe: 'మా ఆహార ఉత్పత్తుల శ్రేణిని వీక్షించండి',
    descriptionEn: 'Snacks, Chikkis, Pickles, Masalas, Millets and Everyday Kitchen Essentials.',
    descriptionTe: 'పిండివంటలు, చిక్కీలు, పచ్చళ్ళు, మసాలాలు, మిల్లెట్స్ మరియు నిత్యావసరాలు.',
    ctaTextEn: 'EXPLORE OUR PRODUCTS',
    ctaTextTe: 'ఉత్పత్తులను చూడండి',
    ctaHref: '/products',
    imageSrc: '/images/dakshina-food-hero.webp',
    imageAltEn:
      'Authentic Indian food collection by Dakshina Ruchulu featuring traditional snacks, chikkis, pickles in glass jars, and spices on a rustic wooden table',
    imageAltTe:
      'దక్షిణ రుచులు సాంప్రదాయ పిండివంటలు, చిక్కీలు, ఆవకాయ మరియు సుగంధ ద్రవ్యాల ఆహార సమాహారం',
  },
  {
    id: 'slide-franchise',
    indicator: '02 / 02',
    eyebrowEn: 'YOUR BUSINESS OWNERSHIP JOURNEY STARTS HERE',
    eyebrowTe: 'మీ వ్యాపార ఓనర్ షిప్ ప్రయాణం ఇక్కడే మొదలు',
    headlineEn: 'Own Your Business. Let Us Manage It.',
    headlineTe: 'వ్యాపార యజమాని అవ్వండి. నిర్వహణ మాదే.',
    subheadingEn: 'Become a Dakshina Ruchulu Franchise Partner',
    subheadingTe: 'దక్షిణ రుచులు FOCO ఫ్రాంచైజ్ పార్టనర్ అవ్వండి',
    descriptionEn:
      'Join our FOCO franchise model with a proposed investment of ₹6 Lakhs and company-managed daily operations.',
    descriptionTe:
      'ప్రతిపాదిత ₹6 లక్షల పెట్టుబడి మరియు కంపెనీ నిర్వహణతో FOCO ఫ్రాంచైజ్ మోడల్ లో భాగస్వామ్యం అవ్వండి.',
    ctaTextEn: 'EXPLORE FRANCHISE OPPORTUNITY',
    ctaTextTe: 'ఫ్రాంచైజ్ అవకాశం చూడండి',
    ctaHref: '/franchise',
    imageSrc: '/images/dakshina-franchise-hero.webp',
    imageAltEn:
      'Modern boutique retail store interior of Dakshina Ruchulu showcasing artisanal wooden shelving, pickle jars, and a brass-accented counter',
    imageAltTe:
      'దక్షిణ రుచులు ఆధునిక రిటైల్ అవుట్‌లెట్ ఇంటీరియర్ మరియు ఆహార ఉత్పత్తుల ప్రదర్శన',
  },
];

export default function HeroCarousel() {
  const { language } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalSlides = slides.length;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  useEffect(() => {
    if (reducedMotion || isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      nextSlide();
    }, 5500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, reducedMotion, nextSlide]);

  // Mobile Touch Swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > 50) nextSlide();
    if (distance < -50) prevSlide();
  };

  // Keyboard Navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-[#1D0B0E] text-ivory-100 select-none focus:outline-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Dakshina Ruchulu Featured Highlights"
    >
      {/* SLIDES WRAPPER */}
      <div className="relative w-full md:h-[650px] lg:h-[700px]">
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;
          const eyebrow = language === 'te' ? slide.eyebrowTe : slide.eyebrowEn;
          const headline = language === 'te' ? slide.headlineTe : slide.headlineEn;
          const subheading = language === 'te' ? slide.subheadingTe : slide.subheadingEn;
          const description = language === 'te' ? slide.descriptionTe : slide.descriptionEn;
          const ctaText = language === 'te' ? slide.ctaTextTe : slide.ctaTextEn;
          const altText = language === 'te' ? slide.imageAltTe : slide.imageAltEn;

          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${slide.indicator}`}
              aria-hidden={!isActive}
              className={`w-full md:absolute md:inset-0 transition-opacity ${
                reducedMotion ? 'duration-0' : 'duration-700 ease-out'
              } ${
                isActive
                  ? 'opacity-100 z-10 relative'
                  : 'opacity-0 z-0 pointer-events-none hidden md:block'
              }`}
            >
              {/* FULL-BLEED BACKGROUND PHOTOGRAPHY (Desktop) & TOP CINEMA BANNER (Mobile) */}
              <div className="relative w-full h-[270px] sm:h-[340px] md:absolute md:inset-0 md:h-full overflow-hidden">
                <Image
                  src={slide.imageSrc}
                  alt={altText}
                  fill
                  priority={index === 0}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  sizes="100vw"
                  className={`object-cover object-right md:object-center ${
                    !reducedMotion && isActive ? 'md:scale-105 transition-transform duration-[7000ms] ease-out' : ''
                  }`}
                />

                {/* Mobile bottom fade into dark burgundy editorial block */}
                <div className="md:hidden absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1D0B0E] to-transparent pointer-events-none" />

                {/* Desktop Editorial Left-to-Right Gradient Scrim */}
                <div
                  className="hidden md:block absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(26, 9, 12, 0.94) 0%, rgba(29, 11, 14, 0.82) 38%, rgba(29, 11, 14, 0.35) 62%, rgba(29, 11, 14, 0.05) 100%)',
                  }}
                />
                {/* Subtle bottom scrim on desktop for crisp pagination controls */}
                <div className="hidden md:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#160609]/80 via-[#160609]/30 to-transparent pointer-events-none" />
              </div>

              {/* EDITORIAL CONTENT OVERLAY */}
              <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-full flex items-center pb-20 pt-4 md:py-0">
                <div className="max-w-xl lg:max-w-2xl space-y-4 sm:space-y-5">
                  {/* Eyebrow with Champagne Gold Hairline */}
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-[1.5px] bg-gold-400 inline-block flex-shrink-0" />
                    <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-gold-300">
                      {eyebrow}
                    </span>
                  </div>

                  {/* Main Display Headline */}
                  <h1 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-serif font-bold text-ivory-50 leading-[1.08] tracking-tight drop-shadow-sm">
                    {headline}
                  </h1>

                  {/* Editorial Subheading */}
                  <p className="text-lg sm:text-2xl font-cormorant italic text-gold-300 font-semibold tracking-wide">
                    {subheading}
                  </p>

                  {/* Concise Description */}
                  <p className="text-sm sm:text-base text-ivory-200/90 leading-relaxed max-w-lg font-normal">
                    {description}
                  </p>

                  {/* Primary CTA + Clean Hotline Link */}
                  <div className="pt-2 sm:pt-3 flex flex-col sm:flex-row sm:items-center gap-4">
                    <Link
                      href={slide.ctaHref}
                      tabIndex={isActive ? 0 : -1}
                      className="inline-flex items-center justify-center gap-3 bg-gold-400 hover:bg-gold-300 text-espresso-950 px-7 py-3.5 sm:py-4 rounded-lg font-bold text-xs sm:text-sm tracking-wider uppercase shadow-gold-glow transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 group w-full sm:w-auto"
                    >
                      <span>{ctaText}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>

                    <a
                      href="tel:8885993088"
                      tabIndex={isActive ? 0 : -1}
                      className="inline-flex items-center justify-center sm:justify-start gap-2 text-xs sm:text-sm text-ivory-200 hover:text-gold-300 transition-colors py-1"
                    >
                      <Phone className="w-3.5 h-3.5 text-gold-400" />
                      <span>
                        Call <strong className="font-montserrat text-gold-300">8885993088</strong>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CINEMA BOTTOM CONTROLS BAR */}
      <div className="absolute bottom-0 inset-x-0 z-20 border-t border-white/10 bg-[#160609]/60 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          {/* Left: Arrows + Pause/Play */}
          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              aria-label="Previous Slide"
              className="w-9 h-9 rounded-full bg-black/35 hover:bg-gold-400 text-ivory-100 hover:text-espresso-950 border border-white/25 hover:border-gold-400 transition-all flex items-center justify-center active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next Slide"
              className="w-9 h-9 rounded-full bg-black/35 hover:bg-gold-400 text-ivory-100 hover:text-espresso-950 border border-white/25 hover:border-gold-400 transition-all flex items-center justify-center active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsPaused(!isPaused)}
              aria-label={isPaused ? 'Resume Autoplay' : 'Pause Autoplay'}
              title={isPaused ? 'Resume Autoplay' : 'Pause Autoplay'}
              className="ml-1 w-8 h-8 rounded-full text-ivory-200/80 hover:text-gold-300 transition-colors flex items-center justify-center"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Center: Sleek Cinema Indicator Bars */}
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Slide Pagination">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => goToSlide(idx)}
                role="tab"
                aria-selected={idx === currentSlide}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1 rounded-full transition-all duration-300 ${
                  idx === currentSlide
                    ? 'w-10 bg-gold-400'
                    : 'w-5 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          {/* Right: Active Slide Counter */}
          <div className="font-montserrat text-xs sm:text-sm font-bold tracking-[0.2em] text-gold-300">
            {slides[currentSlide].indicator}
          </div>
        </div>
      </div>
    </section>
  );
}
