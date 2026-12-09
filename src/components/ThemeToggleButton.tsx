"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

interface ThemeToggleButtonProps {
  /** Whether the surrounding header bar currently sits over a dark surface */
  surfaceDark: boolean;
  /** Whether the header sits over the dark Hero twilight photograph at scrollY = 0 */
  isHeroOverlay?: boolean;
}

const ICON_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 26,
  mass: 0.8,
};

/**
 * Framer-inspired animated Sun/Moon eclipse toggle button.
 * Matches Chrom's frosted navbar capsule proportions (40x40 rounded-[12px])
 * and triggers a circular radial theme transition from its exact screen coordinates.
 */
export function ThemeToggleButton({
  surfaceDark,
  isHeroOverlay = false,
}: ThemeToggleButtonProps) {
  const { isDarkTheme, mounted, toggleTheme } = useTheme();

  const surfaceClass = surfaceDark
    ? "bg-white/[0.1] text-white ring-1 ring-white/[0.14] hover:bg-white/[0.18] hover:text-[#45E4EC]"
    : isHeroOverlay
      ? "bg-white/15 text-white ring-1 ring-white/25 hover:bg-white/25"
      : "bg-black/[0.045] text-[#1C1C1E] ring-1 ring-black/[0.05] hover:bg-black/[0.09] hover:text-[#00A7AF]";

  const label = isDarkTheme ? "Switch to light mode" : "Switch to dark mode";

  return (
    <motion.button
      type="button"
      onClick={(e) => toggleTheme(e)}
      aria-label={label}
      title={label}
      aria-pressed={isDarkTheme}
      whileTap={{ scale: 0.92 }}
      className={`relative inline-flex h-[40px] w-[40px] shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-[12px] transition-colors duration-200 ${surfaceClass}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {mounted && isDarkTheme ? (
          <motion.span
            key="sun"
            initial={{ opacity: 0, rotate: -90, scale: 0.55 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.55 }}
            transition={ICON_SPRING}
            className="flex items-center justify-center"
          >
            {/* Luminous Sun Icon (Click to switch to Light Mode) */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="12"
                r="4.2"
                fill="currentColor"
                fillOpacity="0.22"
                stroke="currentColor"
                strokeWidth="1.9"
              />
              <path
                d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ opacity: 0, rotate: 90, scale: 0.55 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -90, scale: 0.55 }}
            transition={ICON_SPRING}
            className="flex items-center justify-center"
          >
            {/* Sleek Crescent Moon Icon (Click to switch to Dark Mode) */}
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M20.4 14.3A8.5 8.5 0 0 1 9.7 3.6a8.6 8.6 0 1 0 10.7 10.7z"
                fill="currentColor"
                fillOpacity="0.18"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
