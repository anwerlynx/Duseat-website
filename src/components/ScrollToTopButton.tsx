"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useSmoothScroll } from "./SmoothScrollProvider";

const RING_RADIUS = 20;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function parseColorIsDark(bg: string): boolean | null {
  if (!bg || bg === "transparent" || bg === "rgba(0, 0, 0, 0)") return null;

  const rgbMatch = bg.match(
    /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/
  );
  if (rgbMatch) {
    const alpha = rgbMatch[4] !== undefined ? parseFloat(rgbMatch[4]) : 1;
    if (alpha < 0.35) return null;
    const r = parseInt(rgbMatch[1], 10);
    const g = parseInt(rgbMatch[2], 10);
    const b = parseInt(rgbMatch[3], 10);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.38;
  }

  const okMatch = bg.match(/okl(?:ab|ch)\(\s*([\d.]+)(%?)(?:[^/]*\/\s*([\d.]+))?/);
  if (okMatch) {
    const alpha = okMatch[3] !== undefined ? parseFloat(okMatch[3]) : 1;
    if (alpha < 0.35) return null;
    const rawL = parseFloat(okMatch[1]);
    const lightness = okMatch[2] === "%" ? rawL / 100 : rawL;
    return lightness < 0.45;
  }

  return null;
}

function isDarkBackgroundAtPoint(x: number, y: number): boolean {
  if (typeof document === "undefined") return false;

  const elements = document.elementsFromPoint(x, y);
  for (const el of elements) {
    if (el.closest("[data-scroll-top-btn='true']")) continue;
    const result = parseColorIsDark(getComputedStyle(el).backgroundColor);
    if (result !== null) return result;
  }

  const bodyResult = parseColorIsDark(document.body.style.backgroundColor);
  return bodyResult ?? false;
}

export function ScrollToTopButton() {
  const { scrollToTop } = useSmoothScroll();
  const [visible, setVisible] = useState(false);
  const [onDarkSurface, setOnDarkSurface] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    let ticking = false;
    let settleTimer: number | null = null;

    const probeTheme = () => {
      const probeX = window.innerWidth - 44;
      const probeY = window.innerHeight - 44;
      setOnDarkSurface(isDarkBackgroundAtPoint(probeX, probeY));
    };

    const updateState = () => {
      ticking = false;
      const shouldShow = window.scrollY > 420;
      setVisible(shouldShow);

      if (shouldShow) {
        probeTheme();
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateState);
      }
    };

    const bodyObserver = new MutationObserver(() => {
      if (window.scrollY > 420) {
        probeTheme();
        if (settleTimer) window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(probeTheme, 520);
      }
    });
    bodyObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["style", "class"],
    });
    bodyObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    updateState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      bodyObserver.disconnect();
      if (settleTimer) window.clearTimeout(settleTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          data-scroll-top-btn="true"
          aria-label="Back to top"
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 16, scale: 0.84, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: 12, scale: 0.88, filter: "blur(6px)" }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={{
            type: "spring",
            stiffness: 360,
            damping: 28,
            mass: 0.85,
          }}
          className={`group fixed bottom-6 right-5 z-40 flex h-[46px] w-[46px] cursor-pointer items-center justify-center rounded-full backdrop-blur-xl transition-colors duration-300 min-[810px]:bottom-8 min-[810px]:right-8 ${
            onDarkSurface
              ? "border border-white/[0.14] bg-[#12141A]/85 text-white shadow-[0_10px_32px_rgba(0,0,0,0.48)] hover:border-[#3CE2EA]/55 hover:text-[#3CE2EA]"
              : "border border-black/[0.08] bg-white/88 text-[#111111] shadow-[0_8px_28px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.05)] hover:border-[#00C2CB]/55 hover:text-[#00A7AF]"
          }`}
        >
          {/* Subtle GPU-animated scroll progress ring around button perimeter */}
          <svg
            width="46"
            height="46"
            viewBox="0 0 46 46"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -rotate-90"
          >
            <circle
              cx="23"
              cy="23"
              r={RING_RADIUS}
              fill="none"
              stroke={
                onDarkSurface ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)"
              }
              strokeWidth="1.75"
            />
            <motion.circle
              cx="23"
              cy="23"
              r={RING_RADIUS}
              fill="none"
              stroke={onDarkSurface ? "#3CE2EA" : "#00C2CB"}
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              style={{ pathLength: smoothProgress }}
            />
          </svg>

          {/* Crisp minimalist upward arrow */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="relative z-10 transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
          >
            <path
              d="M8 12.75V3.25M8 3.25L3.75 7.5M8 3.25L12.25 7.5"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
