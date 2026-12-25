import React from 'react';
import { UI_TEXT } from '../data/shopData';

/** React ErrorBoundary so any WebGL or Three.js runtime crash degrades cleanly */
export class CanvasErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Error handled gracefully by fallback UI
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/** Static illustration shown when WebGL fails or is unsupported (Hero) */
export function HeroStaticFallback({ lang = 'mr' }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-cream-200">
      <img
        src="/gallery/hero-fallback.svg"
        alt={UI_TEXT.footer.heroFallbackAlt[lang]}
        className="h-full w-full object-cover object-center"
      />
      <div className="absolute bottom-3 left-3 right-3 z-20 flex justify-center sm:justify-start">
        <span className="rounded-full bg-maroon-900/80 px-3 py-1 text-xs text-gold-200 backdrop-blur-sm">
          {UI_TEXT.hero.fallbackBadge[lang]}
        </span>
      </div>
    </div>
  );
}

/** Static card shown when WebGL fails or is unsupported (Showroom) */
export function ShowroomStaticFallback({ lang = 'mr', itemName }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-cream-100 to-cream-200 p-6 text-center">
      <img
        src="/gallery/hero-fallback.svg"
        alt={itemName || 'Rakhunde Furniture'}
        className="mb-4 max-h-56 w-auto rounded-xl border border-gold-400/50 object-contain shadow-card"
      />
      <p className="text-base font-semibold text-maroon-900">{itemName}</p>
      <p className="mt-1 text-sm text-ink-500">{UI_TEXT.hero.fallbackBadge[lang]}</p>
    </div>
  );
}
