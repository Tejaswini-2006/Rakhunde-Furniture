import React, { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { SHOP_INFO, UI_TEXT } from '../data/shopData';

const NAV_ITEMS = [
  { id: 'home', mr: 'मुख्य', en: 'Home' },
  { id: 'shop-video', mr: 'व्हिडिओ', en: 'Video' },
  { id: 'products', mr: 'उत्पादने', en: 'Products' },
  { id: 'about', mr: 'आमच्याबद्दल', en: 'About' },
  { id: 'contact', mr: 'संपर्क', en: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  // Publish exact header height so the desktop Hero clears the navbar cleanly
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return undefined;

    const updateNavHeight = () => {
      document.documentElement.style.setProperty('--nav-h', `${Math.ceil(el.getBoundingClientRect().height)}px`);
    };
    updateNavHeight();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateNavHeight);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateNavHeight);
    return () => window.removeEventListener('resize', updateNavHeight);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full border-b-2 border-gold-400/75 bg-maroon-900/95 text-cream-50 shadow-maroonLift backdrop-blur-md"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
        {/* Brand mark */}
        <a href="#home" className="flex min-w-0 items-center gap-2.5" onClick={handleNavClick}>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-gold-400 bg-crimson-700 font-enDisplay text-base font-bold text-gold-300 shadow-goldGlow">
            RF
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate font-display-mr text-base font-bold text-gold-300 sm:text-lg">
              {SHOP_INFO.shortName.mr}
            </p>
            <p className="truncate text-[11px] font-medium text-cream-200/90 sm:text-xs">
              Rakhunde Furniture, Wani
            </p>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-lg px-3 py-2 text-center leading-tight text-cream-100 transition hover:bg-maroon-700 hover:text-gold-300"
            >
              <span className="block text-sm font-bold">{item.mr}</span>
              <span className="block text-[11px] text-gold-200/85">{item.en}</span>
            </a>
          ))}
        </nav>

        {/* Actions: Quick call + mobile menu */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`tel:${SHOP_INFO.primaryPhone.tel}`}
            className="hidden min-h-[42px] items-center gap-1.5 rounded-full bg-gold-400 px-4 py-1.5 text-sm font-bold text-maroon-950 shadow-goldGlow transition hover:bg-gold-300 sm:flex"
          >
            <Phone className="h-4 w-4" />
            <span>{SHOP_INFO.primaryPhone.display}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? UI_TEXT.nav.menuClose : UI_TEXT.nav.menuOpen}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold-400/50 bg-maroon-800 text-gold-200 lg:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {menuOpen && (
        <nav
          className="w-full border-t border-gold-400/35 bg-maroon-950 px-3 py-3 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleNavClick}
                className="flex min-h-[54px] flex-col items-center justify-center rounded-xl border border-gold-400/25 bg-maroon-900 px-2 py-2 text-center leading-tight text-cream-50 active:bg-crimson-700"
              >
                <span className="text-base font-bold">{item.mr}</span>
                <span className="text-xs text-gold-200/90">{item.en}</span>
              </a>
            ))}
          </div>
          <a
            href={`tel:${SHOP_INFO.primaryPhone.tel}`}
            onClick={handleNavClick}
            className="mt-3 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-gold-400 px-4 text-base font-bold text-maroon-950"
          >
            <Phone className="h-5 w-5 shrink-0" />
            <span>Call Now: {SHOP_INFO.primaryPhone.display}</span>
          </a>
        </nav>
      )}
    </header>
  );
}
