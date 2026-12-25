import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  MessageCircle,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS, UI_TEXT, buildWhatsAppUrl } from '../data/shopData';

function GalleryCardVisual({ item, lang, hasError, onError, className = '' }) {
  if (!hasError) {
    return (
      <img
        src={item.src}
        alt={item.title[lang]}
        loading="lazy"
        onError={onError}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`card-pattern flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-maroon-900 via-maroon-800 to-crimson-700 p-4 text-center text-cream-50 ${className}`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-gold-300/80 bg-maroon-950/60 text-gold-300">
        <ImagePlus className="h-6 w-6" />
      </div>
      <span className="mt-3 rounded-full border border-gold-300/60 bg-maroon-950/60 px-2.5 py-0.5 text-[11px] font-bold text-gold-200">
        {UI_TEXT.gallery.placeholderLabel[lang]}
      </span>
      <p className="mt-2 text-base font-bold text-gold-300">{item.title[lang]}</p>
      <p className="mt-1 text-xs text-cream-200/90">
        {UI_TEXT.gallery.placeholderHint[lang]}{' '}
        <span className="font-mono text-gold-200">/public/gallery/{item.file}</span>
      </p>
    </div>
  );
}

export default function GallerySection({ lang }) {
  const [failedImages, setFailedImages] = useState({});
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const markFailed = (id) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((idx) => (idx + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((idx) => (idx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex]);

  const activeItem = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="section-reveal border-t-2 border-gold-400/50 bg-cream-50 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-gold-500/40 bg-gold-100 px-4 py-1 text-sm font-bold text-maroon-900">
            {UI_TEXT.gallery.eyebrow[lang]}
          </span>
          <h2
            className={`mt-3 text-3xl font-bold text-maroon-900 sm:text-4xl ${
              lang === 'mr' ? 'font-display-mr' : 'font-display-en'
            }`}
          >
            {UI_TEXT.gallery.title[lang]}
          </h2>
          <div className="gold-divider mx-auto mt-3 w-32" />
          <p className="mt-4 text-base text-ink-700 sm:text-lg">
            {UI_TEXT.gallery.subtitle[lang]}
          </p>
        </div>

        {/* Photo Grid */}
        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group overflow-hidden rounded-2xl border-2 border-cream-300 bg-cream-100 text-left shadow-card transition hover:-translate-y-0.5 hover:border-gold-500 hover:shadow-maroonLift focus:outline-none focus:ring-2 focus:ring-gold-500"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <GalleryCardVisual
                  item={item}
                  lang={lang}
                  hasError={Boolean(failedImages[item.id])}
                  onError={() => markFailed(item.id)}
                  className="transition duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="border-t border-gold-400/35 bg-cream-50 px-4 py-3">
                <p className="text-lg font-bold text-maroon-900">{item.title[lang]}</p>
                <p className="mt-0.5 text-sm text-ink-500">{item.caption[lang]}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-maroon-950/92 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title[lang]}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border-2 border-gold-400 bg-cream-50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={UI_TEXT.gallery.closeLightbox[lang]}
              className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-gold-300 bg-maroon-900/90 text-gold-200 transition hover:bg-crimson-700"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Media Area */}
            <div className="relative aspect-[4/3] w-full bg-maroon-950 sm:aspect-[16/10]">
              <GalleryCardVisual
                item={activeItem}
                lang={lang}
                hasError={Boolean(failedImages[activeItem.id])}
                onError={() => markFailed(activeItem.id)}
              />

              {/* Prev / Next buttons */}
              <button
                type="button"
                aria-label={UI_TEXT.gallery.prevPhoto[lang]}
                onClick={() =>
                  setLightboxIndex((idx) => (idx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                }
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-300/70 bg-maroon-900/85 text-gold-200 transition hover:bg-maroon-800"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label={UI_TEXT.gallery.nextPhoto[lang]}
                onClick={() =>
                  setLightboxIndex((idx) => (idx + 1) % GALLERY_ITEMS.length)
                }
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-300/70 bg-maroon-900/85 text-gold-200 transition hover:bg-maroon-800"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            {/* Caption & Enquiry Footer */}
            <div className="flex flex-col gap-3 border-t-2 border-gold-400/50 bg-cream-50 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <p className="text-xl font-bold text-maroon-900">{activeItem.title[lang]}</p>
                <p className="text-sm text-ink-700">{activeItem.caption[lang]}</p>
              </div>
              <a
                href={buildWhatsAppUrl(lang, activeItem.title[lang])}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1B8F4E] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#167a42]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>{UI_TEXT.gallery.enquireThisWork[lang]}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
