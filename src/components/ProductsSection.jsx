import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  MessageCircle,
  Package,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  UI_TEXT,
  buildWhatsAppUrl,
} from '../data/shopData';

export default function ProductsSection({ onSelectProduct }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Reset lightbox when filter changes
  useEffect(() => {
    setLightboxIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i + 1) % filteredProducts.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) => (i - 1 + filteredProducts.length) % filteredProducts.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, filteredProducts.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredProducts[lightboxIndex] : null;

  return (
    <section
      id="products"
      className="w-full overflow-x-clip bg-cream-100 py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Heading: Marathi with English below */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display-mr text-3xl font-bold text-maroon-900 sm:text-4xl">
            {UI_TEXT.products.titleMr}
          </h2>
          <p className="mt-1 font-display-en text-lg font-semibold text-crimson-700 sm:text-xl">
            {UI_TEXT.products.titleEn}
          </p>
          <div className="gold-divider mx-auto mt-3 w-36" />
          <p className="mt-4 text-base leading-relaxed text-ink-700 sm:text-lg">
            {UI_TEXT.products.subtitleMr}
          </p>
          <p className="mt-1 text-sm text-ink-500">
            {UI_TEXT.products.subtitleEn}
          </p>
        </div>

        {/* Highlighted Wholesale Aluminium Raw Material Block */}
        <div className="mt-8 w-full rounded-2xl border-2 border-gold-400 bg-gradient-to-br from-maroon-900 via-maroon-800 to-crimson-700 p-5 text-cream-50 shadow-maroonLift sm:p-7">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold-300/70 bg-maroon-950/60 px-3.5 py-1 text-xs font-bold text-gold-200 sm:text-sm">
                <Package className="h-4 w-4 shrink-0 text-gold-300" />
                <span>होलसेल उपलब्ध / Wholesale Available</span>
              </div>
              <h3 className="mt-3 font-display-mr text-2xl font-bold leading-snug text-gold-300 sm:text-3xl">
                अ‍ॅल्युमिनियम कच्चा माल होलसेल
              </h3>
              <p className="text-base font-semibold text-gold-100">
                Wholesale Aluminium Raw Material
              </p>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-cream-100">
                बॉटम (Bottom), टॉप (Top) आणि खिडकी सेक्शन (Window Sections) — सर्व प्रकारचा अ‍ॅल्युमिनियम कच्चा माल होलसेलमध्ये उपलब्ध.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {['बॉटम / Bottom', 'टॉप / Top', 'खिडकी सेक्शन / Window Section'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-gold-300/50 bg-maroon-950/55 px-3 py-1 text-sm font-bold text-gold-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0">
              <a
                href={buildWhatsAppUrl(
                  'अ‍ॅल्युमिनियम कच्चा माल होलसेल (Bottom, Top & Window Sections)'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  onSelectProduct?.(
                    'अ‍ॅल्युमिनियम कच्चा माल होलसेल (Wholesale Bottom, Top & Window Sections)'
                  )
                }
                className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-[#1B8F4E] px-6 py-3 text-base font-bold text-white shadow-lg transition hover:bg-[#167a42] md:w-auto"
              >
                <MessageCircle className="h-5 w-5 shrink-0" />
                <span>WhatsApp चौकशी / Enquire</span>
              </a>
            </div>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div
          className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-2.5"
          role="tablist"
          aria-label="Product categories"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[50px] rounded-xl border-2 px-4 py-2 text-center leading-tight transition ${
                  active
                    ? 'border-maroon-900 bg-maroon-900 text-gold-300 shadow-card'
                    : 'border-cream-300 bg-cream-50 text-ink-900 hover:border-gold-500 hover:bg-gold-100/60'
                }`}
              >
                <span className="block text-sm font-bold sm:text-base">{cat.mr}</span>
                <span
                  className={`block text-[11px] font-medium ${
                    active ? 'text-gold-200/90' : 'text-ink-500'
                  }`}
                >
                  {cat.en}
                </span>
              </button>
            );
          })}
        </div>

        {/* Photo Card Grid */}
        <div className="mt-8 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, idx) => {
            const waUrl = buildWhatsAppUrl(`${product.nameMr} (${product.nameEn})`);

            return (
              <article
                key={product.id}
                className="flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border-2 border-cream-300 bg-cream-50 shadow-card transition hover:border-gold-500 hover:shadow-maroonLift"
              >
                {/* Photo Area — object-contain so product is never stretched or cut off */}
                <div className="relative flex h-64 w-full items-center justify-center bg-[#F4EAD6] p-2 sm:h-72">
                  {product.image ? (
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`मोठा फोटो पहा / View full photo: ${product.nameMr}`}
                      className="group relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl focus:outline-none focus:ring-2 focus:ring-maroon-900"
                    >
                      <img
                        src={product.image}
                        alt={`${product.nameMr} — ${product.nameEn}`}
                        loading="lazy"
                        className="max-h-full max-w-full rounded-lg object-contain transition duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-maroon-950/75 px-2.5 py-1 text-xs font-semibold text-gold-200 backdrop-blur-sm">
                        <ZoomIn className="h-3.5 w-3.5" />
                        <span>मोठा फोटो</span>
                      </span>
                    </button>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-gold-400/70 bg-cream-100 p-4 text-center">
                      <ImageIcon className="h-10 w-10 text-maroon-900/50" />
                      <p className="mt-2 font-display-mr text-lg font-bold text-maroon-900">
                        {product.nameMr}
                      </p>
                      <p className="mt-1 rounded-full bg-gold-200/80 px-3 py-1 text-sm font-bold text-maroon-950">
                        फोटो लवकरच
                      </p>
                    </div>
                  )}

                  {/* Sample photo label badge */}
                  {product.image && product.isSample && (
                    <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-gold-400 bg-maroon-950/85 px-3 py-1 text-xs font-bold text-gold-200 shadow">
                      नमुना फोटो / Sample photo
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div className="min-w-0">
                    <h3 className="break-words font-display-mr text-xl font-bold leading-snug text-maroon-900 sm:text-2xl">
                      {product.nameMr}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-crimson-700 sm:text-base">
                      {product.nameEn}
                    </p>
                    {product.descMr && (
                      <p className="mt-2 break-words text-base leading-relaxed text-ink-700">
                        {product.descMr}
                      </p>
                    )}
                    {product.details && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {product.details.map((d) => (
                          <span
                            key={d}
                            className="rounded-md border border-gold-400/50 bg-gold-100 px-2.5 py-0.5 text-xs font-bold text-maroon-900"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* WhatsApp Enquiry Button */}
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      onSelectProduct?.(`${product.nameMr} (${product.nameEn})`)
                    }
                    className="mt-5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#1B8F4E] px-4 py-3 text-base font-bold text-white shadow transition hover:bg-[#167a42] active:scale-[0.99]"
                  >
                    <MessageCircle className="h-5 w-5 shrink-0" />
                    <span>WhatsApp वर चौकशी</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Photo Lightbox Modal */}
      {activeLightboxItem && activeLightboxItem.image && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-maroon-950/95 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeLightboxItem.nameMr} — ${activeLightboxItem.nameEn}`}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border-2 border-gold-400 bg-cream-50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="बंद करा / Close"
              className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold-300 bg-maroon-900 text-gold-200 shadow-lg transition hover:bg-crimson-700"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Full uncropped photo */}
            <div className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden bg-[#120608] p-2 sm:p-4">
              <img
                src={activeLightboxItem.image}
                alt={`${activeLightboxItem.nameMr} — ${activeLightboxItem.nameEn}`}
                className="max-h-[70vh] max-w-full object-contain"
              />

              {activeLightboxItem.isSample && (
                <span className="absolute left-3 top-3 rounded-full border border-gold-400 bg-maroon-950/90 px-3 py-1 text-xs font-bold text-gold-200">
                  नमुना फोटो / Sample photo
                </span>
              )}

              {filteredProducts.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="मागील / Previous"
                    onClick={() =>
                      setLightboxIndex(
                        (i) => (i - 1 + filteredProducts.length) % filteredProducts.length
                      )
                    }
                    className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-300/70 bg-maroon-900/85 text-gold-200 transition hover:bg-maroon-800 sm:left-3"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    aria-label="पुढील / Next"
                    onClick={() =>
                      setLightboxIndex((i) => (i + 1) % filteredProducts.length)
                    }
                    className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-300/70 bg-maroon-900/85 text-gold-200 transition hover:bg-maroon-800 sm:right-3"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>

            {/* Caption + WhatsApp */}
            <div className="flex flex-col gap-3 border-t-2 border-gold-400/50 bg-cream-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-display-mr text-xl font-bold text-maroon-900">
                  {activeLightboxItem.nameMr}
                </p>
                <p className="text-sm font-semibold text-crimson-700">
                  {activeLightboxItem.nameEn}
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  `${activeLightboxItem.nameMr} (${activeLightboxItem.nameEn})`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1B8F4E] px-5 py-2.5 text-base font-bold text-white transition hover:bg-[#167a42]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>WhatsApp वर चौकशी</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
