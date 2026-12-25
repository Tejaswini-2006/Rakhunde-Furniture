import React from 'react';
import { Award, CheckCircle2, UserRound } from 'lucide-react';
import { SHOP_INFO, UI_TEXT } from '../data/shopData';

export default function AboutSection({ lang }) {
  return (
    <section
      id="about"
      className="section-reveal card-pattern relative border-y-2 border-gold-400/70 bg-maroon-900 py-14 text-cream-50 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left story column */}
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full border border-gold-300/60 bg-gold-400/15 px-4 py-1 text-sm font-bold text-gold-200">
              {UI_TEXT.about.eyebrow[lang]}
            </span>
            <h2
              className={`mt-3 text-3xl font-bold text-gold-300 sm:text-4xl ${
                lang === 'mr' ? 'font-display-mr' : 'font-display-en'
              }`}
            >
              {UI_TEXT.about.title[lang]}
            </h2>
            <div className="gold-divider mt-3 w-32" />

            <div className="mt-5 space-y-4 text-base leading-relaxed text-cream-100 sm:text-lg">
              {UI_TEXT.about.paragraphs[lang].map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Proprietor Card */}
            <div className="mt-6 inline-flex items-center gap-3.5 rounded-2xl border-2 border-gold-400/70 bg-maroon-950/75 px-5 py-3.5 shadow-goldGlow">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-300 bg-crimson-700 text-gold-200">
                <UserRound className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gold-200/90">
                  {SHOP_INFO.proprietorLabel[lang]}
                </p>
                <p className="text-xl font-bold text-gold-300">
                  {SHOP_INFO.proprietor[lang]}
                </p>
              </div>
            </div>
          </div>

          {/* Right highlights grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {UI_TEXT.about.highlights.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-gold-400/40 bg-maroon-950/60 p-5 backdrop-blur-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-400/20 text-gold-300">
                  {idx === 0 ? <Award className="h-5 w-5" /> : <CheckCircle2 className="h-5 w-5" />}
                </div>
                <h3 className="mt-3 text-lg font-bold text-gold-300">
                  {item.title[lang]}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-cream-200">
                  {item.desc[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
