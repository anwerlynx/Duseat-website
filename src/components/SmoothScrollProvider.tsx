"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";

interface SmoothScrollContextValue {
  scrollToTop: () => void;
  scrollToElement: (selectorOrEl: string | HTMLElement, offset?: number) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToTop: () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  },
  scrollToElement: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

/** Exponential ease-out curve matching Chrom's liquid Lenis feel */
function chromExpoEaseOut(t: number): number {
  return Math.min(1, 1.001 - Math.pow(2, -10 * t));
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      duration: 1.15,
      easing: chromExpoEaseOut,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      infinite: false,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Smoothly intercept same-page hash link clicks (#section or /#section when on /)
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;

      let hash = "";
      if (rawHref.startsWith("#") && rawHref.length > 1) {
        hash = rawHref;
      } else if (
        rawHref.startsWith("/#") &&
        window.location.pathname === "/"
      ) {
        hash = rawHref.slice(1);
      } else {
        return;
      }

      const el = document.querySelector(hash) as HTMLElement | null;
      if (!el) return;

      event.preventDefault();
      lenis.scrollTo(el, {
        offset: -88,
        duration: 1.25,
        easing: chromExpoEaseOut,
      });
      window.history.pushState(null, "", hash);
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Ensure smooth scroll resets cleanly to top on page transitions (unless navigating to a hash)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash) {
      const target = document.querySelector(
        window.location.hash
      ) as HTMLElement | null;
      if (target && lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -88, immediate: false });
      }
      return;
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  const scrollToTop = useCallback(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (lenisRef.current && !prefersReducedMotion) {
      lenisRef.current.scrollTo(0, {
        duration: 1.35,
        easing: chromExpoEaseOut,
      });
    } else if (typeof window !== "undefined") {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }, []);

  const scrollToElement = useCallback(
    (selectorOrEl: string | HTMLElement, offset = -88) => {
      const target =
        typeof selectorOrEl === "string"
          ? (document.querySelector(selectorOrEl) as HTMLElement | null)
          : selectorOrEl;
      if (!target) return;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset,
          duration: 1.25,
          easing: chromExpoEaseOut,
        });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollToTop, scrollToElement }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SmoothScrollContext.Provider>
  );
}
