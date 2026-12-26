import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ShopVideoSection from './components/ShopVideoSection';
import ProductsSection from './components/ProductsSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { buildWhatsAppUrl } from './data/shopData';

export default function App() {
  const [selectedProductName, setSelectedProductName] = useState('');

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-cream-100 text-ink-900">
      <Navbar />

      <main className="w-full overflow-x-clip">
        <HeroSection />
        <ShopVideoSection />
        <ProductsSection onSelectProduct={setSelectedProductName} />
        <AboutSection />
        <ContactSection selectedProductName={selectedProductName} />
      </main>

      <Footer />

      {/* Floating mobile-friendly WhatsApp button */}
      <a
        href={buildWhatsAppUrl(selectedProductName)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp वर संपर्क साधा / Contact on WhatsApp"
        className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#1B8F4E] text-white shadow-xl transition hover:scale-105 hover:bg-[#167a42] sm:bottom-6 sm:right-6"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  );
}
