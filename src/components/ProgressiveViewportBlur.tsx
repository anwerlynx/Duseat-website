"use client";

import { useEffect, useState } from "react";

/**
 * Exact 6-layer progressive backdrop-filter stack extracted from chrom.framer.website
 * (`Bottom Blur`: 180px desktop, `Top Blur`: 120px desktop).
 * Each layer increases blur exponentially while its linear-gradient mask steps forward,
 * creating a silky-smooth optical edge blur with zero harsh banding.
 */
const BLUR_LAYERS = [
  { blur: "0.5px", start: "0%", end: "20%" },
  { blur: "1px", start: "15%", end: "35%" },
  { blur: "2px", start: "30%", end: "50%" },
  { blur: "4px", start: "45%", end: "65%" },
  { blur: "8px", start: "60%", end: "80%" },
  { blur: "16px", start: "75%", end: "100%" },
] as const;

export function ProgressiveViewportBlur() {
  const [scrolledFromTop, setScrolledFromTop] = useState(false);
  const [nearBottom, setNearBottom] = useState(false);

  useEffect(() => {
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
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      {/* Chrom Top Progressive Blur (120px desktop, fades in once scrolled) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 z-30 h-[84px] select-none transition-opacity duration-300 ease-out min-[810px]:h-[120px] ${
          scrolledFromTop ? "opacity-100" : "opacity-0"
        }`}
      >
        {BLUR_LAYERS.map((layer) => {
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

      {/* Chrom Bottom Progressive Blur (180px desktop, fades out gracefully at footer bottom) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[116px] select-none transition-opacity duration-300 ease-out min-[810px]:h-[180px] ${
          nearBottom ? "opacity-0" : "opacity-100"
        }`}
      >
        {BLUR_LAYERS.map((layer) => {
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
    </>
  );
}
