import React, { Suspense, lazy, useMemo, useRef, useState } from 'react';
import {
  DoorOpen,
  DoorClosed,
  Hand,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import {
  ALUMINIUM_FINISHES,
  FABRIC_FINISHES,
  SHOWROOM_ITEMS,
  UI_TEXT,
  WOOD_FINISHES,
  buildWhatsAppUrl,
} from '../data/shopData';
import { useInViewport, useWebGLSupport } from '../hooks/useWebGLSupport';
import { CanvasErrorBoundary, ShowroomStaticFallback } from './WebGLFallback';

const ShowroomCanvas = lazy(() => import('../three/ShowroomCanvas'));

export default function ShowroomSection({
  lang,
  activeItemId,
  onSelectItem,
}) {
  const stageRef = useRef(null);
  const webglSupported = useWebGLSupport();
  const isVisible = useInViewport(stageRef, '160px');

  const [woodFinish, setWoodFinish] = useState(WOOD_FINISHES[0]);
  const [aluFinish, setAluFinish] = useState(ALUMINIUM_FINISHES[0]);
  const [fabricFinish, setFabricFinish] = useState(FABRIC_FINISHES[0]);
  const [isOpen, setIsOpen] = useState(false);
  const [resetCounter, setResetCounter] = useState(0);

  const activeItem = useMemo(
    () => SHOWROOM_ITEMS.find((i) => i.id === activeItemId) || SHOWROOM_ITEMS[0],
    [activeItemId]
  );

  const handleSelectItem = (id) => {
    setIsOpen(false);
    onSelectItem(id);
  };

  const whatsappUrl = buildWhatsAppUrl(lang, activeItem.name[lang]);

  return (
    <section
      id="showroom"
      className="section-reveal relative border-y-2 border-gold-400/50 bg-gradient-to-b from-cream-100 via-cream-50 to-cream-100 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-gold-500/40 bg-gold-100 px-4 py-1 text-sm font-bold text-maroon-900">
            {UI_TEXT.showroom.eyebrow[lang]}
          </span>
          <h2
            className={`mt-3 text-3xl font-bold text-maroon-900 sm:text-4xl ${
              lang === 'mr' ? 'font-display-mr' : 'font-display-en'
            }`}
          >
            {UI_TEXT.showroom.title[lang]}
          </h2>
          <div className="gold-divider mx-auto mt-3 w-36" />
          <p className="mt-4 text-base text-ink-700 sm:text-lg">
            {UI_TEXT.showroom.subtitle[lang]}
          </p>
        </div>

        {/* Product Selector Chips (horizontally scrollable on mobile) */}
        <div className="mt-8">
          <p className="mb-2 text-sm font-bold text-maroon-900">
            {UI_TEXT.showroom.selectProductLabel[lang]}
          </p>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {SHOWROOM_ITEMS.map((item) => {
              const selected = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectItem(item.id)}
                  className={`min-h-[46px] shrink-0 rounded-xl border-2 px-4 py-2 text-sm font-bold transition sm:text-base ${
                    selected
                      ? 'border-maroon-900 bg-maroon-900 text-gold-300 shadow-card'
                      : 'border-cream-300 bg-cream-50 text-ink-900 hover:border-gold-500 hover:bg-gold-100/60'
                  }`}
                >
                  {item.name[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Showroom Grid */}
        <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* 3D Interactive Stage */}
          <div className="lg:col-span-8">
            <div
              ref={stageRef}
              className="relative h-[360px] w-full overflow-hidden rounded-2xl border-2 border-gold-400/70 bg-cream-200 shadow-maroonLift sm:h-[460px] lg:h-[520px]"
            >
              {webglSupported ? (
                <CanvasErrorBoundary
                  fallback={
                    <ShowroomStaticFallback lang={lang} itemName={activeItem.name[lang]} />
                  }
                >
                  <Suspense
                    fallback={
                      <div className="flex h-full flex-col items-center justify-center bg-cream-100 text-maroon-900">
                        <div className="mb-3 h-10 w-10 animate-spin rounded-full border-4 border-cream-300 border-t-crimson-700" />
                        <p className="text-base font-semibold">{UI_TEXT.showroom.loading3d[lang]}</p>
                      </div>
                    }
                  >
                    <ShowroomCanvas
                      item={activeItem}
                      woodFinish={woodFinish}
                      aluFinish={aluFinish}
                      fabricFinish={fabricFinish}
                      isOpen={isOpen}
                      onToggleOpen={() => {
                        if (activeItem.interactiveOpen) setIsOpen((v) => !v);
                      }}
                      resetCounter={resetCounter}
                      active={isVisible}
                      lang={lang}
                    />
                  </Suspense>
                </CanvasErrorBoundary>
              ) : (
                <ShowroomStaticFallback lang={lang} itemName={activeItem.name[lang]} />
              )}

              {/* Top-left Reset View button */}
              <button
                type="button"
                onClick={() => setResetCounter((c) => c + 1)}
                className="absolute left-3 top-3 flex min-h-[40px] items-center gap-1.5 rounded-full border border-gold-400/70 bg-maroon-900/85 px-3.5 py-1.5 text-xs font-bold text-gold-200 shadow backdrop-blur-sm transition hover:bg-maroon-800 sm:text-sm"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{UI_TEXT.showroom.resetView[lang]}</span>
              </button>

              {/* Top-right Door/Window Open State pill */}
              {activeItem.interactiveOpen && (
                <div className="pointer-events-none absolute right-3 top-3 rounded-full border border-gold-400/70 bg-cream-50/90 px-3 py-1.5 text-xs font-bold text-maroon-900 shadow backdrop-blur-sm sm:text-sm">
                  {isOpen ? UI_TEXT.showroom.stateOpen[lang] : UI_TEXT.showroom.stateClosed[lang]}
                </div>
              )}

              {/* Bottom Gesture Hint */}
              <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex justify-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-maroon-950/78 px-4 py-1.5 text-xs font-medium text-cream-100 backdrop-blur-sm sm:text-sm">
                  <Hand className="h-4 w-4 text-gold-300" />
                  <span>
                    {activeItem.interactiveOpen
                      ? UI_TEXT.showroom.tapHintDoor[lang]
                      : UI_TEXT.showroom.dragHint[lang]}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Controls Panel */}
          <div className="flex flex-col gap-5 rounded-2xl border-2 border-cream-300 bg-cream-50 p-5 shadow-card lg:col-span-4">
            <div>
              <h3 className={`text-2xl font-bold text-maroon-900 ${lang === 'mr' ? 'font-display-mr' : 'font-display-en'}`}>
                {activeItem.name[lang]}
              </h3>
              <p className="mt-1.5 text-base text-ink-700">{activeItem.desc[lang]}</p>
            </div>

            {/* Tap to Open/Close Button for doors, windows, almirah, showcase */}
            {activeItem.interactiveOpen && (
              <button
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                className={`flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border-2 text-base font-bold transition active:scale-[0.99] ${
                  isOpen
                    ? 'border-maroon-900 bg-maroon-900 text-gold-300'
                    : 'border-gold-500 bg-gold-300 text-maroon-950 hover:bg-gold-400'
                }`}
              >
                {isOpen ? <DoorClosed className="h-5 w-5" /> : <DoorOpen className="h-5 w-5" />}
                <span>{isOpen ? UI_TEXT.showroom.closeAction[lang] : UI_TEXT.showroom.openAction[lang]}</span>
              </button>
            )}

            {/* Wood Colour Picker */}
            {activeItem.supportsWood && (
              <div>
                <p className="mb-2.5 text-sm font-bold text-maroon-900">
                  {UI_TEXT.showroom.woodFinishLabel[lang]}:{' '}
                  <span className="text-crimson-700">{woodFinish.name[lang]}</span>
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {WOOD_FINISHES.map((finish) => {
                    const active = finish.id === woodFinish.id;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => setWoodFinish(finish)}
                        className={`flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl border-2 p-2 transition ${
                          active
                            ? 'border-crimson-700 bg-gold-100 shadow-sm'
                            : 'border-cream-300 bg-white hover:border-gold-400'
                        }`}
                      >
                        <span
                          className="h-6 w-full rounded-md border border-black/15"
                          style={{
                            background: `linear-gradient(120deg, ${finish.grainDark}, ${finish.color}, ${finish.grainLight})`,
                          }}
                        />
                        <span className="truncate text-[11px] font-semibold text-ink-900">
                          {finish.name[lang].split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Aluminium Finish Picker */}
            {activeItem.supportsAluminium && (
              <div>
                <p className="mb-2.5 text-sm font-bold text-maroon-900">
                  {UI_TEXT.showroom.aluminiumFinishLabel[lang]}:{' '}
                  <span className="text-crimson-700">{aluFinish.name[lang]}</span>
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {ALUMINIUM_FINISHES.map((finish) => {
                    const active = finish.id === aluFinish.id;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => setAluFinish(finish)}
                        className={`flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl border-2 p-2 transition ${
                          active
                            ? 'border-crimson-700 bg-gold-100 shadow-sm'
                            : 'border-cream-300 bg-white hover:border-gold-400'
                        }`}
                      >
                        <span
                          className="h-6 w-full rounded-md border border-black/20"
                          style={{ backgroundColor: finish.color }}
                        />
                        <span className="truncate text-[11px] font-semibold text-ink-900">
                          {finish.name[lang].split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Cushion Fabric Picker */}
            {activeItem.supportsFabric && (
              <div>
                <p className="mb-2.5 text-sm font-bold text-maroon-900">
                  {UI_TEXT.showroom.fabricFinishLabel[lang]}:{' '}
                  <span className="text-crimson-700">{fabricFinish.name[lang]}</span>
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {FABRIC_FINISHES.map((finish) => {
                    const active = finish.id === fabricFinish.id;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => setFabricFinish(finish)}
                        title={finish.name[lang]}
                        className={`flex min-h-[46px] items-center justify-center rounded-xl border-2 p-1.5 transition ${
                          active ? 'border-crimson-700 bg-gold-100' : 'border-cream-300 bg-white'
                        }`}
                      >
                        <span
                          className="h-7 w-full rounded-md border border-black/15"
                          style={{ backgroundColor: finish.color }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Direct WhatsApp Enquiry for Selected 3D Item */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-[#1B8F4E] px-4 py-3 text-base font-bold text-white shadow-md transition hover:bg-[#167a42] active:scale-[0.99]"
            >
              <MessageCircle className="h-5 w-5 shrink-0" />
              <span>{UI_TEXT.showroom.enquireSelected[lang]}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
