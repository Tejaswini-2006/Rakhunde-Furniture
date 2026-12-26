import React from 'react';
import { SHOP_INFO, UI_TEXT } from '../data/shopData';

/**
 * Shop Video section right below the Hero.
 * Note: The provided shop video (rakhunde_furniture_final.mp4) is 1280x720 (16:9).
 * Using aspect-video with object-contain prevents cropping the showroom, doors,
 * and contact details at the end of the video.
 */
export default function ShopVideoSection() {
  return (
    <section
      id="shop-video"
      className="w-full overflow-x-clip border-b-2 border-gold-400/50 bg-[#080C14] py-14 text-cream-50 sm:py-20"
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display-mr text-3xl font-bold text-gold-300 sm:text-4xl">
            {UI_TEXT.shopVideo.titleMr}
          </h2>
          <p className="mt-1 font-display-en text-lg font-semibold text-gold-200/90 sm:text-xl">
            {UI_TEXT.shopVideo.titleEn}
          </p>
          <div className="gold-divider mx-auto mt-3 w-32" />
          <p className="mt-4 text-base text-cream-200/95 sm:text-lg">
            {UI_TEXT.shopVideo.subtitleMr}
          </p>
        </div>

        <div className="mx-auto mt-8 w-full max-w-3xl overflow-hidden rounded-2xl border-2 border-gold-400/70 bg-black shadow-maroonLift">
          <div className="aspect-video w-full bg-black">
            <video
              className="h-full w-full object-contain"
              src={SHOP_INFO.shopVideoSrc}
              controls
              playsInline
              preload="metadata"
              aria-label="आमचे काम पहा — See Our Work"
            >
              {UI_TEXT.shopVideo.unsupported}
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
