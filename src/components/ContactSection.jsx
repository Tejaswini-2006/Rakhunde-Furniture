import React from 'react';
import {
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  PRODUCTS,
  SHOP_INFO,
  UI_TEXT,
  WHATSAPP_TEMPLATES,
  buildWhatsAppUrl,
} from '../data/shopData';

export default function ContactSection({
  lang,
  selectedProductName,
  onSelectProductName,
}) {
  const prefilledPreview = WHATSAPP_TEMPLATES[lang](selectedProductName);
  const whatsappUrl = buildWhatsAppUrl(lang, selectedProductName);

  return (
    <section
      id="contact"
      className="section-reveal bg-gradient-to-b from-cream-100 to-cream-200 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-crimson-700/25 bg-crimson-700/10 px-4 py-1 text-sm font-bold text-crimson-700">
            {UI_TEXT.contact.eyebrow[lang]}
          </span>
          <h2
            className={`mt-3 text-3xl font-bold text-maroon-900 sm:text-4xl ${
              lang === 'mr' ? 'font-display-mr' : 'font-display-en'
            }`}
          >
            {UI_TEXT.contact.title[lang]}
          </h2>
          <div className="gold-divider mx-auto mt-3 w-32" />
          <p className="mt-4 text-base text-ink-700 sm:text-lg">
            {UI_TEXT.contact.subtitle[lang]}
          </p>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-12">
          {/* Tap-to-call numbers + Address */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {/* Phone numbers card */}
            <div className="rounded-2xl border-2 border-cream-300 bg-cream-50 p-5 shadow-card sm:p-6">
              <h3 className="flex items-center gap-2 text-xl font-bold text-maroon-900">
                <Phone className="h-5 w-5 text-crimson-700" />
                <span>{UI_TEXT.contact.callHeading[lang]}</span>
              </h3>
              <div className="mt-4 flex flex-col gap-3">
                {SHOP_INFO.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className={`flex min-h-[58px] items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 transition active:scale-[0.99] ${
                      phone.primary
                        ? 'border-maroon-900 bg-maroon-900 text-gold-300 shadow-card hover:bg-crimson-700'
                        : 'border-gold-400/70 bg-white text-maroon-900 hover:bg-gold-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-full ${
                          phone.primary
                            ? 'bg-gold-400 text-maroon-950'
                            : 'bg-maroon-900 text-gold-300'
                        }`}
                      >
                        <Phone className="h-5 w-5" />
                      </span>
                      <span className="text-xl font-bold tracking-wide">
                        {phone.display}
                      </span>
                    </div>
                    {phone.primary && (
                      <span className="rounded-full bg-gold-300 px-2.5 py-1 text-[11px] font-bold text-maroon-950">
                        {UI_TEXT.contact.primaryTag[lang]}
                      </span>
                    )}
                  </a>
                ))}
              </div>
            </div>

            {/* Shop Address & Google Maps Card */}
            <div className="rounded-2xl border-2 border-cream-300 bg-cream-50 p-5 shadow-card sm:p-6">
              <h3 className="flex items-center gap-2 text-xl font-bold text-maroon-900">
                <MapPin className="h-5 w-5 text-crimson-700" />
                <span>{UI_TEXT.contact.addressHeading[lang]}</span>
              </h3>
              <p className="mt-3 text-base font-bold text-maroon-900">
                {SHOP_INFO.name[lang]}
              </p>
              <p className="mt-1 text-base leading-relaxed text-ink-700">
                {SHOP_INFO.address[lang]}
              </p>
              <p className="mt-2 text-sm font-semibold text-crimson-700">
                {SHOP_INFO.proprietorLabel[lang]}: {SHOP_INFO.proprietor[lang]}
              </p>

              <a
                href={SHOP_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border-2 border-maroon-900 bg-gold-300 px-5 py-3 text-base font-bold text-maroon-950 shadow-sm transition hover:bg-gold-400 active:scale-[0.99]"
              >
                <MapPin className="h-5 w-5" />
                <span>{UI_TEXT.contact.openMapsBtn[lang]}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* WhatsApp Enquiry Builder Card */}
          <div className="flex flex-col justify-between rounded-2xl border-2 border-gold-400 bg-cream-50 p-5 shadow-maroonLift sm:p-6 lg:col-span-6">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1B8F4E] text-white shadow">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-maroon-900">
                    {UI_TEXT.contact.whatsappHeading[lang]}
                  </h3>
                  <p className="text-sm font-semibold text-[#1B8F4E]">
                    {SHOP_INFO.whatsappDisplay}
                  </p>
                </div>
              </div>

              <label
                htmlFor="product-select"
                className="mt-6 block text-sm font-bold text-maroon-900"
              >
                {UI_TEXT.contact.selectedProductLabel[lang]}
              </label>
              <select
                id="product-select"
                value={selectedProductName}
                onChange={(e) => onSelectProductName(e.target.value)}
                className="mt-2 min-h-[52px] w-full rounded-xl border-2 border-cream-300 bg-white px-4 text-base font-semibold text-ink-900 focus:border-crimson-700 focus:outline-none"
              >
                <option value="">{UI_TEXT.contact.noProductOption[lang]}</option>
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.name[lang]}>
                    {p.name[lang]}
                  </option>
                ))}
              </select>

              <div className="mt-5 rounded-xl border border-gold-400/60 bg-gold-100/65 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-maroon-900/80">
                  {UI_TEXT.contact.whatsappPreviewLabel[lang]}
                </p>
                <p className="mt-1.5 text-base leading-relaxed text-ink-900">
                  {prefilledPreview}
                </p>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#1B8F4E] px-6 py-3.5 text-lg font-bold text-white shadow-lg transition hover:bg-[#167a42] active:scale-[0.99]"
            >
              <MessageCircle className="h-6 w-6" />
              <span>{UI_TEXT.contact.whatsappBtn[lang]}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
