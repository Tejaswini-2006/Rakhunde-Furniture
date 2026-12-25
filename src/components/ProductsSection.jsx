import React, { useMemo, useState } from 'react';
import {
  Armchair,
  Box,
  DoorOpen,
  Grid,
  MessageCircle,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  UI_TEXT,
  buildWhatsAppUrl,
} from '../data/shopData';

const CATEGORY_ICONS = {
  wooden: Armchair,
  interior: UtensilsCrossed,
  windows: Grid,
  doors: DoorOpen,
  glass: Sparkles,
};

export default function ProductsSection({
  lang,
  selectedProductName,
  onSelectProductForEnquiry,
  onOpenInShowroom,
}) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="products"
      className="section-reveal bg-cream-100 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-crimson-700/25 bg-crimson-700/10 px-4 py-1 text-sm font-bold text-crimson-700">
            {UI_TEXT.products.eyebrow[lang]}
          </span>
          <h2
            className={`mt-3 text-3xl font-bold text-maroon-900 sm:text-4xl ${
              lang === 'mr' ? 'font-display-mr' : 'font-display-en'
            }`}
          >
            {UI_TEXT.products.title[lang]}
          </h2>
          <div className="gold-divider mx-auto mt-3 w-32" />
          <p className="mt-4 text-base text-ink-700 sm:text-lg">
            {UI_TEXT.products.subtitle[lang]}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[46px] shrink-0 rounded-full border-2 px-5 py-2 text-sm font-bold transition sm:text-base ${
                  active
                    ? 'border-maroon-900 bg-maroon-900 text-gold-300 shadow-card'
                    : 'border-cream-300 bg-cream-50 text-ink-900 hover:border-gold-500'
                }`}
              >
                {cat.name[lang]}
              </button>
            );
          })}
        </div>

        {/* Product Cards Grid */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const Icon = CATEGORY_ICONS[product.category] || Armchair;
            const isSelected = selectedProductName === product.name[lang];
            const waUrl = buildWhatsAppUrl(lang, product.name[lang]);

            return (
              <article
                key={product.id}
                className={`flex flex-col justify-between rounded-2xl border-2 bg-cream-50 p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-maroonLift ${
                  isSelected ? 'border-crimson-700 ring-2 ring-gold-400/50' : 'border-cream-300'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold-400/70 bg-gradient-to-br from-maroon-900 to-crimson-700 text-gold-300">
                      <Icon className="h-6 w-6" />
                    </div>
                    {isSelected && (
                      <span className="rounded-full bg-gold-200 px-3 py-1 text-xs font-bold text-maroon-950">
                        {UI_TEXT.products.selectedBadge[lang]}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-maroon-900">
                    {product.name[lang]}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-700">
                    {product.desc[lang]}
                  </p>

                  {/* Category tags */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {product.tags[lang].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-gold-400/40 bg-gold-100/75 px-2.5 py-0.5 text-xs font-semibold text-maroon-900"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  {product.showroomId && (
                    <button
                      type="button"
                      onClick={() => onOpenInShowroom(product.showroomId, product.name[lang])}
                      className="flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-xl border-2 border-maroon-900 bg-transparent px-3 py-2 text-sm font-bold text-maroon-900 transition hover:bg-maroon-900 hover:text-gold-300"
                    >
                      <Box className="h-4 w-4 shrink-0" />
                      <span>{UI_TEXT.products.preview3dBtn[lang]}</span>
                    </button>
                  )}
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onSelectProductForEnquiry(product.name[lang])}
                    className="flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-crimson-700 px-3 py-2 text-sm font-bold text-cream-50 transition hover:bg-maroon-900"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>{UI_TEXT.products.enquireBtn[lang]}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
