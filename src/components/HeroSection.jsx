import React, { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Box, ChevronDown, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SHOP_INFO, UI_TEXT, buildWhatsAppUrl } from '../data/shopData';
import { useInViewport, useWebGLSupport } from '../hooks/useWebGLSupport';
import { CanvasErrorBoundary, HeroStaticFallback } from './WebGLFallback';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load heavy Three.js / R3F bundle so mobile text & CTAs paint immediately
const HeroRoomCanvas = lazy(() => import('../three/HeroRoomCanvas'));

export default function HeroSection({ lang, selectedProductName }) {
  const sectionRef = useRef(null);
  const canvasWrapRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const webglSupported = useWebGLSupport();
  const isVisible = useInViewport(canvasWrapRef, '150px');

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      gsap.from('.hero-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const whatsappUrl = buildWhatsAppUrl(lang, selectedProductName);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[88svh] overflow-hidden bg-maroon-950 text-cream-50 lg:min-h-[90svh]"
    >
      {/* Full-bleed 3D Room Canvas */}
      <div ref={canvasWrapRef} className="absolute inset-0 z-0">
        {webglSupported ? (
          <CanvasErrorBoundary fallback={<HeroStaticFallback lang={lang} />}>
            <Suspense
              fallback={
                <div className="relative h-full w-full">
                  <HeroStaticFallback lang={lang} />
                </div>
              }
            >
              <HeroRoomCanvas
                scrollProgressRef={scrollProgressRef}
                active={isVisible}
                lang={lang}
              />
            </Suspense>
          </CanvasErrorBoundary>
        ) : (
          <HeroStaticFallback lang={lang} />
        )}
      </div>

      {/* Warm maroon-to-transparent readability gradient (visiting card inspired) */}
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-maroon-950/92 via-maroon-900/58 to-maroon-950/35 sm:bg-gradient-to-r sm:from-maroon-950/90 sm:via-maroon-900/55 sm:to-transparent"
        aria-hidden="true"
      />

      {/* Decorative top gold stripe */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1 bg-gradient-to-r from-gold-600 via-gold-300 to-gold-600" />

      {/* Hero Foreground Content */}
      <div className="relative z-20 mx-auto flex min-h-[88svh] max-w-6xl flex-col justify-end px-4 pb-10 pt-24 sm:justify-center sm:px-6 sm:pb-16 lg:min-h-[90svh]">
        <div className="max-w-2xl">
          {/* Location badge */}
          <div className="hero-reveal mb-4 inline-flex items-center gap-2 rounded-full border border-gold-300/70 bg-maroon-900/80 px-4 py-1.5 text-sm font-semibold text-gold-200 backdrop-blur-sm">
            <MapPin className="h-4 w-4 text-gold-300" />
            <span>{UI_TEXT.hero.badge[lang]}</span>
          </div>

          {/* Exact Shop Name */}
          <h1
            className={`hero-reveal text-3xl font-bold leading-[1.22] tracking-tight text-gold-300 drop-shadow-[0_3px_14px_rgba(0,0,0,0.6)] sm:text-4xl lg:text-5xl ${
              lang === 'mr' ? 'font-display-mr' : 'font-display-en'
            }`}
          >
            {SHOP_INFO.name[lang]}
          </h1>

          {/* Proprietor Line */}
          <p className="hero-reveal mt-3 inline-block rounded-lg border-l-4 border-gold-400 bg-maroon-950/65 px-3.5 py-1.5 text-base font-semibold text-cream-100 backdrop-blur-sm sm:text-lg">
            {SHOP_INFO.proprietorLabel[lang]}: <span className="text-gold-200">{SHOP_INFO.proprietor[lang]}</span>
          </p>

          {/* Tagline */}
          <p className="hero-reveal mt-4 max-w-xl text-base leading-relaxed text-cream-100/95 drop-shadow sm:text-lg">
            {UI_TEXT.hero.tagline[lang]}
          </p>

          {/* Primary Mobile-Friendly CTAs */}
          <div className="hero-reveal mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#showroom"
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-400 to-gold-300 px-6 py-3 text-base font-bold text-maroon-950 shadow-goldGlow transition hover:brightness-105 active:scale-[0.99]"
            >
              <Box className="h-5 w-5" />
              <span>{UI_TEXT.hero.ctaShowroom[lang]}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#1B8F4E] px-6 py-3 text-base font-bold text-white shadow-lg transition hover:bg-[#177a42] active:scale-[0.99]"
            >
              <MessageCircle className="h-5 w-5" />
              <span>{UI_TEXT.hero.ctaWhatsapp[lang]}</span>
            </a>

            <a
              href={`tel:${SHOP_INFO.phones[0].tel}`}
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-gold-300/80 bg-maroon-900/75 px-5 py-3 text-base font-bold text-gold-200 backdrop-blur-sm transition hover:bg-maroon-800 sm:hidden"
            >
              <Phone className="h-5 w-5" />
              <span>{SHOP_INFO.phones[0].display}</span>
            </a>
          </div>
        </div>

        {/* Scroll hint */}
        <a
          href="#showroom"
          className="mt-8 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-gold-200/90 transition hover:text-gold-300 sm:mt-12"
        >
          <ChevronDown className="h-4 w-4 animate-bounce" />
          <span>{UI_TEXT.hero.scrollHint[lang]}</span>
        </a>
      </div>
    </section>
  );
}
