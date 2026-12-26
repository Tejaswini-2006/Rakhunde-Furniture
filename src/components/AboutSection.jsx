import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SHOP_INFO, UI_TEXT } from '../data/shopData';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="card-pattern relative w-full overflow-x-clip border-y-2 border-gold-400/70 bg-maroon-900 py-14 text-cream-50 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Section Heading (Marathi with English below) */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display-mr text-3xl font-bold text-gold-300 sm:text-4xl">
            {UI_TEXT.about.titleMr}
          </h2>
          <p className="mt-1 font-display-en text-lg font-semibold text-gold-200/90 sm:text-xl">
            {UI_TEXT.about.titleEn}
          </p>
          <div className="gold-divider mx-auto mt-3 w-32" />
        </div>

        {/* Main About Grid: Untouched Owner Photo beside Shop Text */}
        <div className="mt-10 grid w-full grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Left: Owner/Parents Photo — untouched, no crop, no filters, thin gold border only */}
          <figure className="mx-auto w-full min-w-0 max-w-md md:col-span-5">
            <div className="overflow-hidden rounded-xl border-2 border-gold-400 bg-maroon-950 p-1">
              <img
                src="/images/parents.jpg"
                alt="प्रो. विठ्ठल राखुंडे — राखुंडे फर्निचर, अ‍ॅल्युमिनियम अ‍ॅन्ड ग्लास हाऊस"
                loading="lazy"
                className="block h-auto w-full rounded-lg"
              />
            </div>
            <figcaption className="mt-3 text-center">
              <p className="font-display-mr text-xl font-bold text-gold-300 sm:text-2xl">
                {SHOP_INFO.proprietor.mr}
              </p>
              <p className="text-sm text-cream-200/90">{SHOP_INFO.name.en}</p>
            </figcaption>
          </figure>

          {/* Right: Simple Shop Description & Highlights (strictly contained, zero overflow) */}
          <div className="w-full min-w-0 md:col-span-7">
            <div className="space-y-4 text-base leading-relaxed text-cream-100 sm:text-lg">
              {UI_TEXT.about.paragraphsMr.map((p, i) => (
                <p key={i} className="break-words">
                  {p}
                </p>
              ))}
              <p className="break-words border-l-4 border-gold-400/80 pl-4 text-base text-gold-100/95">
                {UI_TEXT.about.paragraphEn}
              </p>
            </div>

            {/* Clean responsive highlight cards — guaranteed to fit inside 360px mobile */}
            <div className="mt-7 grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2">
              {UI_TEXT.about.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="w-full min-w-0 rounded-2xl border border-gold-400/45 bg-maroon-950/70 p-4 sm:p-5"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                    <div className="min-w-0">
                      <h3 className="break-words text-lg font-bold leading-snug text-gold-300">
                        {item.titleMr}
                      </h3>
                      <p className="text-xs font-medium text-gold-200/85">
                        {item.titleEn}
                      </p>
                    </div>
                  </div>
                  <p className="mt-2 break-words text-sm leading-relaxed text-cream-100/90 sm:text-base">
                    {item.descMr}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
