"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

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

function isDarkSurfaceBottomLeft(): boolean {
  if (typeof document === "undefined") return false;
  const elements = document.elementsFromPoint(44, window.innerHeight - 44);
  for (const el of elements) {
    if (el.closest("[data-theme-dock='true']")) continue;
    const res = parseColorIsDark(getComputedStyle(el).backgroundColor);
    if (res !== null) return res;
  }
  return parseColorIsDark(document.body.style.backgroundColor) ?? false;
}

const THUMB_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

function SunIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.4 14.3A8.5 8.5 0 0 1 9.7 3.6a8.6 8.6 0 1 0 10.7 10.7z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Floating Framer-style segmented glass Light/Dark switch positioned cleanly at bottom-left,
 * symmetrically balanced opposite ScrollToTopButton (bottom-right) so the Chrom navbar stays 100% pure.
 */
export function FloatingThemeToggle() {
  const { isDarkTheme, mounted, toggleTheme } = useTheme();
  const [onDarkSurface, setOnDarkSurface] = useState(false);

  useEffect(() => {
    let ticking = false;
    let settleTimer: number | null = null;

    const probe = () => {
      setOnDarkSurface(isDarkSurfaceBottomLeft());
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          probe();
        });
      }
    };

    const obs = new MutationObserver(() => {
      probe();
      if (settleTimer) window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(probe, 520);
    });
    obs.observe(document.body, { attributes: true, attributeFilter: ["style", "class"] });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });

    probe();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      obs.disconnect();
      if (settleTimer) window.clearTimeout(settleTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeDark = mounted && isDarkTheme;

  return (
    <button
      type="button"
      data-theme-dock="true"
      onClick={(e) => toggleTheme(e)}
      aria-label={activeDark ? "Switch to light mode" : "Switch to dark mode"}
      title={activeDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={activeDark}
      className={`group fixed bottom-6 left-5 z-40 flex h-[42px] cursor-pointer items-center rounded-full p-1 transition-colors duration-300 min-[810px]:bottom-8 min-[810px]:left-8 min-[810px]:backdrop-blur-xl ${
        onDarkSurface
          ? "border border-white/[0.14] bg-[#141418]/96 text-white/70 shadow-[0_10px_30px_rgba(0,0,0,0.45)] min-[810px]:bg-[#141418]/84"
          : "border border-black/[0.08] bg-white/96 text-[#52525B] shadow-[0_8px_24px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] min-[810px]:bg-white/86"
      }`}
    >
      {/* Desktop/Tablet 2-icon segmented capsule with sliding glass thumb */}
      <span className="relative flex items-center gap-0.5">
        <span
          className={`relative z-10 flex h-[32px] w-[32px] items-center justify-center rounded-full transition-colors duration-200 ${
            !activeDark
              ? onDarkSurface
                ? "text-[#09090B]"
                : "text-[#111111]"
              : onDarkSurface
                ? "text-white/45 group-hover:text-white/80"
                : "text-black/40 group-hover:text-black/75"
          }`}
        >
          {!activeDark && (
            <motion.span
              layoutId="floating-theme-thumb"
              transition={THUMB_SPRING}
              className={`absolute inset-0 -z-10 rounded-full ${
                onDarkSurface
                  ? "bg-white shadow-sm"
                  : "bg-[#F1F1F3] ring-1 ring-black/[0.06]"
              }`}
            />
          )}
          <SunIcon size={15} />
        </span>

        <span
          className={`relative z-10 flex h-[32px] w-[32px] items-center justify-center rounded-full transition-colors duration-200 ${
            activeDark
              ? "text-white"
              : onDarkSurface
                ? "text-white/45 group-hover:text-white/80"
                : "text-black/40 group-hover:text-black/75"
          }`}
        >
          {activeDark && (
            <motion.span
              layoutId="floating-theme-thumb"
              transition={THUMB_SPRING}
              className="absolute inset-0 -z-10 rounded-full bg-[#00C2CB] shadow-[0_4px_12px_rgba(0,194,203,0.4)]"
            />
          )}
          <MoonIcon size={14} />
        </span>
      </span>
    </button>
  );
}

/** Compact inline Light/Dark switch for Footer / Mobile Drawer */
export function InlineThemeSwitch({ isDarkSurface = false }: { isDarkSurface?: boolean }) {
  const { isDarkTheme, mounted, toggleTheme } = useTheme();
  const activeDark = mounted && isDarkTheme;

  return (
    <button
      type="button"
      onClick={(e) => toggleTheme(e)}
      aria-label={activeDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex h-[34px] cursor-pointer items-center gap-2 rounded-full border px-3 text-[12.5px] font-medium transition-colors ${
        isDarkSurface
          ? "border-white/12 bg-white/[0.06] text-white/80 hover:bg-white/[0.12] hover:text-white"
          : "border-black/[0.08] bg-black/[0.03] text-[#444] hover:bg-black/[0.06] hover:text-black"
      }`}
    >
      {activeDark ? <SunIcon size={14} /> : <MoonIcon size={13} />}
      <span>{activeDark ? "Light Mode" : "Dark Mode"}</span>
    </button>
  );
}
