import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { PHOTO_CREDITS, SHOP_INFO } from '../data/shopData';

export default function Footer() {
  return (
    <footer className="w-full overflow-x-clip border-t-4 border-gold-400 bg-maroon-950 text-cream-100">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-12">
          <div className="min-w-0 md:col-span-6">
            <p className="font-display-mr text-xl font-bold text-gold-300 sm:text-2xl">
              {SHOP_INFO.name.mr}
            </p>
            <p className="mt-1 text-base font-semibold text-gold-200/95">
              {SHOP_INFO.name.en}
            </p>
            <p className="mt-2 text-base font-semibold text-gold-200">
              {SHOP_INFO.proprietor.mr}
            </p>
            <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-cream-200/95">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              <span className="break-words">
                <strong className="text-gold-200">Address:</strong>{' '}
                {SHOP_INFO.footerContact.address.en}
              </span>
            </p>
          </div>

          <div className="min-w-0 md:col-span-3">
            <p className="text-sm font-bold uppercase tracking-wide text-gold-300">
              द्रुत दुवे / Quick Links
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                { href: '#home', label: 'मुख्य / Home' },
                { href: '#shop-video', label: 'व्हिडिओ / See Our Work' },
                { href: '#products', label: 'उत्पादने / Products' },
                { href: '#about', label: 'आमच्याबद्दल / About' },
                { href: '#contact', label: 'संपर्क / Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-cream-200 transition hover:text-gold-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 md:col-span-3">
            <p className="text-sm font-bold uppercase tracking-wide text-gold-300">
              संपर्क / Contact
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={`tel:${SHOP_INFO.primaryPhone.tel}`}
                  className="inline-flex items-center gap-2 font-bold text-gold-200 transition hover:text-gold-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-300" />
                  <span>Mob: {SHOP_INFO.primaryPhone.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={SHOP_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-cream-200 transition hover:text-gold-300"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-gold-300" />
                  <span>Get Directions (Google Maps)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Sample Photo Credits (required for CC-licensed Wikimedia Commons photos) */}
        {PHOTO_CREDITS.length > 0 && (
          <div className="mt-8 rounded-xl border border-gold-400/25 bg-maroon-900/60 p-4 text-xs leading-relaxed text-cream-200/80">
            <p className="font-bold text-gold-200">
              नमुना फोटो श्रेय / Sample Photo Credits:
            </p>
            <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
              {PHOTO_CREDITS.map((credit) => (
                <li key={credit.file}>
                  <a
                    href={credit.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-gold-400/50 underline-offset-2 hover:text-gold-200"
                  >
                    {credit.label}
                  </a>{' '}
                  — {credit.author} ({credit.license})
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="gold-divider my-6" />

        <p className="text-center text-xs text-cream-200/80 sm:text-sm">
          © {new Date().getFullYear()} {SHOP_INFO.name.en}. सर्व हक्क राखीव / All rights reserved.
        </p>
      </div>
    </footer>
  );
}
