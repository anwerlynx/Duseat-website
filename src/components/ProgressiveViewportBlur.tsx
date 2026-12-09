"use client";

import { useEffect, useState } from "react";

/**
 * Chrom-inspired progressive edge blur.
 * - Desktop (fine pointer >= 900px): 4 optically stepped backdrop-filter layers
 *   (down from 6x2=12) with conditional top-stack mounting to save GPU passes.
 * - Mobile / touch (< 900px): zero backdrop-filter readbacks; uses a subtle
 *   hardware-free edge fade so touch scrolling stays locked at 60/120fps.
 */
const DESKTOP_BLUR_LAYERS = [
  { blur: "1px", start: "0%", end: "32%" },
  { blur: "3px", start: "24%", end: "58%" },
  { blur: "7px", start: "50%", end: "82%" },
  { blur: "14px", start: "72%", end: "100%" },
] as const;

export function ProgressiveViewportBlur() {
  const [scrolledFromTop, setScrolledFromTop] = useState(false);
  const [nearBottom, setNearBottom] = useState(false);
  const [isDesktopBlur, setIsDesktopBlur] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px) and (pointer: fine)");
    const syncDesktop = () => setIsDesktopBlur(mq.matches);
    syncDesktop();
    mq.addEventListener("change", syncDesktop);

    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const viewportHeight = window.innerHeight;
      const distanceFromBottom = docHeight - (y + viewportHeight);

      setScrolledFromTop(y > 24);
      setNearBottom(distanceFromBottom < 120);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      mq.removeEventListener("change", syncDesktop);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (!isDesktopBlur) {
    // Mobile: ultra-lightweight subtle bottom edge fade (0 backdrop-filter GPU readbacks)
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[44px] select-none bg-gradient-to-t from-[#FCFCFC]/55 to-transparent transition-opacity duration-300 dark:from-[#09090B]/60 ${
          nearBottom ? "opacity-0" : "opacity-100"
        }`}
      />
    );
  }

  return (
    <>
      {/* Desktop Top Progressive Blur (only composited once scrolled) */}
      {scrolledFromTop && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-30 h-[112px] select-none"
        >
          {DESKTOP_BLUR_LAYERS.map((layer) => {
            const mask = `linear-gradient(to top, rgba(0, 0, 0, 0) ${layer.start}, rgb(0, 0, 0) ${layer.end})`;
            return (
              <div
                key={`top-${layer.blur}`}
                className="pointer-events-none absolute inset-0"
                style={{
                  backdropFilter: `blur(${layer.blur})`,
                  WebkitBackdropFilter: `blur(${layer.blur})`,
                  maskImage: mask,
                  WebkitMaskImage: mask,
                }}
              />
            );
          })}
        </div>
      )}

      {/* Desktop Bottom Progressive Blur (unmounted gracefully at footer bottom) */}
      {!nearBottom && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[156px] select-none"
        >
          {DESKTOP_BLUR_LAYERS.map((layer) => {
            const mask = `linear-gradient(to bottom, rgba(0, 0, 0, 0) ${layer.start}, rgb(0, 0, 0) ${layer.end})`;
            return (
              <div
                key={`bottom-${layer.blur}`}
                className="pointer-events-none absolute inset-0"
                style={{
                  backdropFilter: `blur(${layer.blur})`,
                  WebkitBackdropFilter: `blur(${layer.blur})`,
                  maskImage: mask,
                  WebkitMaskImage: mask,
                }}
              />
            );
          })}
        </div>
      )}
    </>
  );
}
