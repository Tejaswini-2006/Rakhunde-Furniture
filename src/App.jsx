import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ShowroomSection from './components/ShowroomSection';
import ProductsSection from './components/ProductsSection';
import GallerySection from './components/GallerySection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { SHOP_INFO, SHOWROOM_ITEMS, UI_TEXT, buildWhatsAppUrl } from './data/shopData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  // Marathi default, English toggle
  const [lang, setLang] = useState('mr');
  const [activeShowroomId, setActiveShowroomId] = useState(SHOWROOM_ITEMS[0].id);
  const [selectedProductName, setSelectedProductName] = useState('');

  // Sync <html lang> and page title when toggling language
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'mr'
        ? `${SHOP_INFO.name.mr} | वणी`
        : `${SHOP_INFO.name.en} | Wani`;
  }, [lang]);

  // Subtle GSAP reveal animation for sections (safe for reduced-motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.section-reveal').forEach((section) => {
        gsap.from(section, {
          opacity: 0,
          y: 26,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'mr' ? 'en' : 'mr'));
    // Clear selected product label string so it matches the active language
    setSelectedProductName('');
  };

  const handleOpenInShowroom = (showroomId, productName) => {
    setActiveShowroomId(showroomId);
    if (productName) setSelectedProductName(productName);
    const el = document.getElementById('showroom');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectShowroomItem = (id) => {
    setActiveShowroomId(id);
    const found = SHOWROOM_ITEMS.find((i) => i.id === id);
    if (found) setSelectedProductName(found.name[lang]);
  };

  return (
    <div className="min-h-screen bg-cream-100 text-ink-900">
      <Navbar lang={lang} onToggleLang={handleToggleLang} />

      <main>
        <HeroSection lang={lang} selectedProductName={selectedProductName} />
        <ShowroomSection
          lang={lang}
          activeItemId={activeShowroomId}
          onSelectItem={handleSelectShowroomItem}
        />
        <ProductsSection
          lang={lang}
          selectedProductName={selectedProductName}
          onSelectProductForEnquiry={setSelectedProductName}
          onOpenInShowroom={handleOpenInShowroom}
        />
        <GallerySection lang={lang} />
        <AboutSection lang={lang} />
        <ContactSection
          lang={lang}
          selectedProductName={selectedProductName}
          onSelectProductName={setSelectedProductName}
        />
      </main>

      <Footer lang={lang} />

      {/* Floating mobile-friendly WhatsApp button */}
      <a
        href={buildWhatsAppUrl(lang, selectedProductName)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={UI_TEXT.footer.whatsappFloatAria[lang]}
        className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#1B8F4E] text-white shadow-xl transition hover:scale-105 hover:bg-[#167a42] sm:bottom-6 sm:right-6"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  );
}
