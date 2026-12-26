import React from 'react';
import { ArrowDown, Phone } from 'lucide-react';
import { SHOP_INFO, UI_TEXT } from '../data/shopData';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="hero-video-section text-cream-50"
      style={{ backgroundColor: '#080C14' }}
    >
      {/* Background video (desktop landscape) / Full-width 16:9 video first (mobile & portrait) */}
      <div className="hero-video-media">
        <video
          className="hero-video-el"
          src={SHOP_INFO.heroVideoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Rakhunde Furniture, Aluminium & Glass House, Wani"
        />
      </div>

      {/* Left-only subtle dark scrim on desktop landscape for text legibility */}
      <div className="hero-video-scrim" aria-hidden="true" />

      {/* Left-aligned hero copy (max 40% width on desktop) / strictly below video on mobile & portrait */}
      <div className="hero-video-content">
        <div className="hero-video-text">
          <h1 className="font-display-en text-3xl font-bold leading-[1.14] tracking-tight text-gold-300 drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] sm:text-4xl lg:text-5xl">
            {UI_TEXT.hero.heading}
          </h1>

          <p className="mt-2 text-lg font-semibold text-cream-50 sm:text-xl lg:text-2xl">
            {UI_TEXT.hero.subheading}
          </p>

          <p className="mt-1 font-display-mr text-base font-medium text-gold-200 sm:text-lg">
            {UI_TEXT.hero.marathiName}
          </p>

          <p className="mt-3 text-base leading-relaxed text-cream-200/95 sm:text-lg">
            {UI_TEXT.hero.line}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={`tel:${SHOP_INFO.primaryPhone.tel}`}
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-400 to-gold-300 px-6 py-3 text-base font-bold text-maroon-950 shadow-goldGlow transition hover:brightness-105 active:scale-[0.99]"
            >
              <Phone className="h-5 w-5 shrink-0" />
              <span>{UI_TEXT.hero.ctaCall}</span>
            </a>

            <a
              href="#products"
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-gold-300/85 bg-[#080C14]/80 px-6 py-3 text-base font-bold text-gold-200 transition hover:bg-maroon-900 hover:text-gold-300 active:scale-[0.99]"
            >
              <span>{UI_TEXT.hero.ctaProducts}</span>
              <ArrowDown className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
