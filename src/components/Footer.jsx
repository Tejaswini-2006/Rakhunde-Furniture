import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { SHOP_INFO, UI_TEXT } from '../data/shopData';

export default function Footer({ lang }) {
  return (
    <footer className="border-t-4 border-gold-400 bg-maroon-950 text-cream-100">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className={`text-xl font-bold text-gold-300 sm:text-2xl ${lang === 'mr' ? 'font-display-mr' : 'font-display-en'}`}>
              {SHOP_INFO.name[lang]}
            </p>
            <p className="mt-2 text-base font-semibold text-gold-200">
              {SHOP_INFO.proprietorLabel[lang]}: {SHOP_INFO.proprietor[lang]}
            </p>
            <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-cream-200/90">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              <span>{SHOP_INFO.address[lang]}</span>
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-bold uppercase tracking-wide text-gold-300">
              {UI_TEXT.footer.quickLinks[lang]}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {['home', 'showroom', 'products', 'gallery', 'about', 'contact'].map((key) => (
                <li key={key}>
                  <a href={`#${key}`} className="text-cream-200 transition hover:text-gold-300">
                    {UI_TEXT.nav[key][lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-bold uppercase tracking-wide text-gold-300">
              {UI_TEXT.nav.contact[lang]}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {SHOP_INFO.phones.map((phone) => (
                <li key={phone.tel}>
                  <a
                    href={`tel:${phone.tel}`}
                    className="inline-flex items-center gap-2 font-semibold text-cream-100 transition hover:text-gold-300"
                  >
                    <Phone className="h-4 w-4 text-gold-300" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="gold-divider my-7" />

        <p className="text-center text-xs text-cream-200/75 sm:text-sm">
          © {new Date().getFullYear()} {SHOP_INFO.name[lang]}. {UI_TEXT.footer.copyright[lang]}
        </p>
      </div>
    </footer>
  );
}
