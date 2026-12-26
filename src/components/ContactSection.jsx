import React, { useState } from 'react';
import {
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  PRODUCTS,
  SHOP_INFO,
  UI_TEXT,
  WHATSAPP_NUMBER,
} from '../data/shopData';

export default function ContactSection({ selectedProductName }) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [product, setProduct] = useState(selectedProductName || '');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Keep product dropdown synced when user clicks a product card's select button
  React.useEffect(() => {
    if (selectedProductName) {
      setProduct(selectedProductName);
    }
  }, [selectedProductName]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedMobile = mobile.replace(/\D/g, '');
    if (!name.trim()) {
      setError('कृपया तुमचे नाव लिहा / Please enter your name.');
      return;
    }
    if (!/^\d{10}$/.test(cleanedMobile)) {
      setError('कृपया १० अंकी मोबाईल नंबर लिहा / Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);

    const lines = [
      'नमस्कार विठ्ठलजी, राखुंडे फर्निचर, वणी:',
      `नाव / Name: ${name.trim()}`,
      `मोबाईल / Mobile: ${cleanedMobile}`,
      product ? `उत्पादन / Product: ${product}` : null,
      message.trim() ? `संदेश / Message: ${message.trim()}` : null,
    ].filter(Boolean);

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="w-full overflow-x-clip bg-gradient-to-b from-cream-100 to-cream-200 py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Heading (Marathi with English below) */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display-mr text-3xl font-bold text-maroon-900 sm:text-4xl">
            {UI_TEXT.contact.titleMr}
          </h2>
          <p className="mt-1 font-display-en text-lg font-semibold text-crimson-700 sm:text-xl">
            {UI_TEXT.contact.titleEn}
          </p>
          <div className="gold-divider mx-auto mt-3 w-32" />
          <p className="mt-4 text-base text-ink-700 sm:text-lg">
            {UI_TEXT.contact.subtitleMr}
          </p>
        </div>

        <div className="mt-9 grid w-full grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left column: Call Now, Phone Numbers, Address & Get Directions */}
          <div className="flex w-full min-w-0 flex-col gap-5 lg:col-span-5">
            <div className="w-full rounded-2xl border-2 border-cream-300 bg-cream-50 p-5 shadow-card sm:p-6">
              <h3 className="font-display-mr text-xl font-bold text-maroon-900">
                थेट कॉल करा
              </h3>
              <p className="text-sm font-semibold text-ink-500">Tap to Call</p>

              <a
                href={`tel:${SHOP_INFO.primaryPhone.tel}`}
                className="mt-4 flex min-h-[60px] w-full items-center justify-center gap-3 rounded-xl bg-maroon-900 px-4 py-3 text-lg font-bold text-gold-300 shadow-card transition hover:bg-crimson-700 active:scale-[0.99]"
              >
                <Phone className="h-6 w-6 shrink-0" />
                <span>Call Now: {SHOP_INFO.primaryPhone.display}</span>
              </a>

              <div className="mt-4 space-y-2 border-t border-cream-300 pt-4">
                <p className="text-xs font-bold uppercase tracking-wide text-ink-500">
                  इतर नंबर / Other Shop Numbers
                </p>
                {SHOP_INFO.phones
                  .filter((p) => p.tel !== SHOP_INFO.primaryPhone.tel)
                  .map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="flex min-h-[48px] w-full items-center gap-3 rounded-xl border border-gold-400/70 bg-white px-4 py-2 font-bold text-maroon-900 transition hover:bg-gold-100"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-crimson-700" />
                      <span className="text-base">{phone.display}</span>
                    </a>
                  ))}
              </div>
            </div>

            {/* Address & Get Directions */}
            <div className="w-full rounded-2xl border-2 border-cream-300 bg-cream-50 p-5 shadow-card sm:p-6">
              <h3 className="font-display-mr text-xl font-bold text-maroon-900">
                दुकानाचा पत्ता
              </h3>
              <p className="text-sm font-semibold text-ink-500">Shop Address</p>

              <p className="mt-3 text-base font-bold text-maroon-900">
                {SHOP_INFO.name.mr}
              </p>
              <p className="mt-1 break-words text-base leading-relaxed text-ink-700">
                {SHOP_INFO.footerContact.address.mr}
              </p>
              <p className="mt-1 break-words text-sm text-ink-500">
                {SHOP_INFO.footerContact.address.en}
              </p>

              <a
                href={SHOP_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl border-2 border-maroon-900 bg-gold-300 px-5 py-3 text-base font-bold text-maroon-950 shadow-sm transition hover:bg-gold-400 active:scale-[0.99]"
              >
                <MapPin className="h-5 w-5 shrink-0" />
                <span>मार्ग पहा / Get Directions</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right column: Enquiry Form with 10-digit mobile check → opens WhatsApp */}
          <div className="w-full min-w-0 rounded-2xl border-2 border-gold-400 bg-cream-50 p-5 shadow-maroonLift sm:p-6 lg:col-span-7">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1B8F4E] text-white shadow">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display-mr text-2xl font-bold text-maroon-900">
                  चौकशी फॉर्म
                </h3>
                <p className="text-sm font-semibold text-[#1B8F4E]">
                  Enquiry Form → WhatsApp ({SHOP_INFO.primaryPhone.display})
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div>
                <label htmlFor="enq-name" className="block text-base font-bold text-maroon-900">
                  तुमचे नाव / Name <span className="text-crimson-700">*</span>
                </label>
                <input
                  id="enq-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="उदा. राजेश देशमुख / Your name"
                  className="mt-1.5 min-h-[50px] w-full rounded-xl border-2 border-cream-300 bg-white px-4 text-base text-ink-900 focus:border-crimson-700 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="enq-mobile" className="block text-base font-bold text-maroon-900">
                  मोबाईल नंबर (१० अंक) / Mobile <span className="text-crimson-700">*</span>
                </label>
                <input
                  id="enq-mobile"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  required
                  value={mobile}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                    setMobile(digits);
                    if (error) setError('');
                  }}
                  placeholder="10-digit mobile number"
                  className="mt-1.5 min-h-[50px] w-full rounded-xl border-2 border-cream-300 bg-white px-4 text-base text-ink-900 focus:border-crimson-700 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="enq-product" className="block text-base font-bold text-maroon-900">
                  उत्पादन निवडा / Product
                </label>
                <select
                  id="enq-product"
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  className="mt-1.5 min-h-[50px] w-full rounded-xl border-2 border-cream-300 bg-white px-4 text-base font-medium text-ink-900 focus:border-crimson-700 focus:outline-none"
                >
                  <option value="">सामान्य चौकशी / General Enquiry</option>
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={`${p.nameMr} (${p.nameEn})`}>
                      {p.nameMr} — {p.nameEn}
                    </option>
                  ))}
                  <option value="अ‍ॅल्युमिनियम कच्चा माल होलसेल (Wholesale Bottom, Top & Window Sections)">
                    अ‍ॅल्युमिनियम कच्चा माल होलसेल — Wholesale Material
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="enq-message" className="block text-base font-bold text-maroon-900">
                  संदेश / Message (ऐच्छिक / Optional)
                </label>
                <textarea
                  id="enq-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="माप, रंग किंवा इतर माहिती लिहा / Size, colour, or question..."
                  className="mt-1.5 w-full rounded-xl border-2 border-cream-300 bg-white px-4 py-3 text-base text-ink-900 focus:border-crimson-700 focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-crimson-700/40 bg-crimson-700/10 px-4 py-2.5 text-sm font-bold text-crimson-700"
                >
                  {error}
                </p>
              )}

              {submitted && !error && (
                <p className="rounded-xl border border-[#1B8F4E]/40 bg-[#1B8F4E]/10 px-4 py-2.5 text-sm font-bold text-[#146a3a]">
                  WhatsApp उघडत आहे… कृपया मेसेज पाठवा. / Opening WhatsApp with your enquiry details.
                </p>
              )}

              <button
                type="submit"
                className="flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#1B8F4E] px-6 py-3 text-lg font-bold text-white shadow-lg transition hover:bg-[#167a42] active:scale-[0.99]"
              >
                <Send className="h-5 w-5 shrink-0" />
                <span>WhatsApp वर चौकशी पाठवा / Send on WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
