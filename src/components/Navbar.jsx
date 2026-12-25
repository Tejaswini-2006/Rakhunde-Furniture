import React, { useState } from 'react';
import { Globe, Menu, Phone, X } from 'lucide-react';
import { SHOP_INFO, UI_TEXT } from '../data/shopData';

const NAV_ITEMS = [
  { id: 'home', key: 'home' },
  { id: 'showroom', key: 'showroom' },
  { id: 'products', key: 'products' },
  { id: 'gallery', key: 'gallery' },
  { id: 'about', key: 'about' },
  { id: 'contact', key: 'contact' },
];

export default function Navbar({ lang, onToggleLang }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-gold-400/70 bg-maroon-900/95 text-cream-50 shadow-maroonLift backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Brand mark */}
        <a href="#home" className="flex min-w-0 items-center gap-2.5" onClick={handleNavClick}>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-gold-400 bg-crimson-700 font-enDisplay text-base font-bold text-gold-300 shadow-goldGlow">
            RF
          </div>
          <div className="min-w-0 leading-tight">
            <p className={`truncate text-base font-bold text-gold-300 sm:text-lg ${lang === 'mr' ? 'font-display-mr' : 'font-display-en'}`}>
              {SHOP_INFO.shortName[lang]}
            </p>
            <p className="truncate text-[11px] font-medium text-cream-200/90 sm:text-xs">
              {SHOP_INFO.subtitle[lang]}
            </p>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-lg px-3 py-2 text-sm font-medium text-cream-100 transition hover:bg-maroon-700 hover:text-gold-300"
            >
              {UI_TEXT.nav[item.key][lang]}
            </a>
          ))}
        </nav>

        {/* Actions: Language toggle + quick call + mobile menu */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'mr' ? UI_TEXT.langToggle.ariaToEn : UI_TEXT.langToggle.ariaToMr}
            className="flex min-h-[40px] items-center gap-1.5 rounded-full border border-gold-400 bg-gold-400/15 px-3 py-1.5 text-sm font-bold text-gold-200 transition hover:bg-gold-400 hover:text-maroon-950"
          >
            <Globe className="h-4 w-4" />
            <span>{lang === 'mr' ? UI_TEXT.langToggle.toEn : UI_TEXT.langToggle.toMr}</span>
          </button>

          <a
            href={`tel:${SHOP_INFO.phones[0].tel}`}
            className="hidden min-h-[40px] items-center gap-1.5 rounded-full bg-gold-400 px-3.5 py-1.5 text-sm font-bold text-maroon-950 shadow-goldGlow transition hover:bg-gold-300 sm:flex"
          >
            <Phone className="h-4 w-4" />
            <span>{SHOP_INFO.phones[0].display}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? UI_TEXT.nav.menuClose[lang] : UI_TEXT.nav.menuOpen[lang]}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-400/40 bg-maroon-800 text-gold-200 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {menuOpen && (
        <nav className="border-t border-gold-400/30 bg-maroon-950 px-4 py-3 lg:hidden" aria-label="Mobile Navigation">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleNavClick}
                className="flex min-h-[46px] items-center justify-center rounded-xl border border-gold-400/20 bg-maroon-900 px-3 py-2 text-base font-semibold text-cream-50 active:bg-crimson-700"
              >
                {UI_TEXT.nav[item.key][lang]}
              </a>
            ))}
          </div>
          <a
            href={`tel:${SHOP_INFO.phones[0].tel}`}
            onClick={handleNavClick}
            className="mt-3 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gold-400 px-4 text-base font-bold text-maroon-950"
          >
            <Phone className="h-5 w-5" />
            <span>{UI_TEXT.hero.ctaCall[lang]}: {SHOP_INFO.phones[0].display}</span>
          </a>
        </nav>
      )}
    </header>
  );
}
