"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeToggleButton } from "./ThemeToggleButton";

interface HeaderProps {
  isDark: boolean;
  heroDarkTop?: boolean;
  showMobileFloatingCta?: boolean;
}

const NAV_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 42,
  mass: 0.9,
};

const NAV_LINKS = [
  { label: "How it Works", href: "/#how-it-works" },
  { label: "Developers", href: "/developer" },
  { label: "Global Investors", href: "/globalinvestor" },
  { label: "Blog", href: "/blog" },
  { label: "Plans", href: "/#plans" },
  { label: "About", href: "/about" },
];

const MOBILE_MENU_LINKS = [
  { label: "Home", href: "/" },
  { label: "How it Works", href: "/#how-it-works" },
  { label: "Developers", href: "/developer" },
  { label: "Global Investors", href: "/globalinvestor" },
  { label: "Blog & Insights", href: "/blog" },
  { label: "Investor Guide", href: "/knowledge-base/investor" },
  { label: "Agent Guide", href: "/knowledge-base/agent" },
  { label: "About Duseat", href: "/about" },
  { label: "Pricing Plans", href: "/#plans" },
  { label: "Legal & Privacy", href: "/privacy-policy" },
];

export function Header({ isDark, heroDarkTop = false }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isHeroOverlay = heroDarkTop && !scrolled && !mobileOpen && !isDark;
  const useLightInk = isDark || isHeroOverlay;
  const showGlass = scrolled || mobileOpen || isHeroOverlay;

  const capsuleBg = isDark
    ? scrolled || mobileOpen
      ? "rgba(12, 16, 26, 0.76)"
      : "rgba(12, 16, 26, 0.42)"
    : isHeroOverlay
      ? "rgba(8, 22, 32, 0.34)"
      : scrolled || mobileOpen
        ? "rgba(255, 255, 255, 0.78)"
        : "rgba(255, 255, 255, 0.68)";

  const capsuleShadow = isDark
    ? "0px 10px 32px -8px rgba(0, 0, 0, 0.5), inset 0px 1px 0px rgba(255, 255, 255, 0.14), inset 0px 0px 0px 1px rgba(255, 255, 255, 0.08)"
    : isHeroOverlay
      ? "0px 10px 32px -10px rgba(0, 0, 0, 0.32), inset 0px 1px 0px rgba(255, 255, 255, 0.24), inset 0px 0px 0px 1px rgba(255, 255, 255, 0.14)"
      : scrolled || mobileOpen
        ? "0px 1px 2px rgba(0, 0, 0, 0.04), 0px 10px 28px -10px rgba(0, 0, 0, 0.09), inset 0px 1px 0px rgba(255, 255, 255, 0.92), inset 0px 0px 0px 1px rgba(0, 0, 0, 0.055)"
        : "0px 1px 2px rgba(0, 0, 0, 0.02), inset 0px 1px 0px rgba(255, 255, 255, 0.8), inset 0px 0px 0px 1px rgba(0, 0, 0, 0.04)";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center px-4 pt-4 min-[810px]:px-6 min-[810px]:pt-6">
      <motion.nav
        aria-label="Primary Navigation"
        animate={{
          maxWidth: scrolled ? 1040 : 1140,
          backgroundColor: capsuleBg,
          boxShadow: capsuleShadow,
          paddingLeft: 16,
          paddingRight: 12,
          paddingTop: 10,
          paddingBottom: 10,
        }}
        transition={NAV_SPRING}
        style={
          showGlass || !heroDarkTop
            ? {
                backdropFilter: "blur(14px) saturate(180%)",
                WebkitBackdropFilter: "blur(14px) saturate(180%)",
              }
            : undefined
        }
        className="pointer-events-auto flex w-full items-center justify-between rounded-[20px]"
      >
        {/* Left: Duseat Logo */}
        <Link
          href="/"
          aria-label="Duseat Home"
          className="relative block h-[32px] w-[114px] shrink-0 min-[420px]:w-[122px]"
        >
          <Image
            src="/svg/logo-duseat-light.svg"
            alt="Duseat"
            width={136}
            height={36}
            unoptimized
            priority
            className={`absolute inset-0 h-[32px] w-[114px] transition-opacity duration-300 min-[420px]:w-[122px] ${
              useLightInk ? "opacity-0" : "opacity-100"
            }`}
          />
          <Image
            src="/svg/logo-duseat-dark.svg"
            alt="Duseat"
            width={136}
            height={36}
            unoptimized
            priority
            className={`absolute inset-0 h-[32px] w-[114px] transition-opacity duration-300 min-[420px]:w-[122px] ${
              useLightInk ? "opacity-100" : "opacity-0"
            }`}
          />
        </Link>

        {/* Center: Clean Chrom Navigation Links with Double-Layer Vertical Roll Hover */}
        <div className="hidden items-center gap-1 min-[900px]:flex min-[1080px]:gap-2">
          {NAV_LINKS.map((link) => {
            const isActive =
              !link.href.includes("#") &&
              (pathname === link.href || pathname.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group rounded-[10px] px-2.5 py-1.5 text-[14px] font-medium tracking-[-0.02em] transition-colors duration-200 ${
                  isActive
                    ? useLightInk
                      ? "bg-white/[0.14] text-white"
                      : "bg-black/[0.05] text-black"
                    : useLightInk
                      ? "text-white/85 hover:text-white"
                      : "text-[#3D3D3D] hover:text-black"
                }`}
              >
                <span className="relative block h-[20px] overflow-hidden leading-[20px]">
                  <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                    {link.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-full block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
                  >
                    {link.label}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>

        {/* Right: Framer Sun/Moon Theme Toggle + Chrom Frosted Cyan Pill CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-1.5 min-[420px]:gap-2">
          <ThemeToggleButton surfaceDark={isDark} isHeroOverlay={isHeroOverlay} />

          <Link
            href="/QR"
            className={`group inline-flex h-[40px] shrink-0 items-center justify-center rounded-[12px] px-3 text-[13.5px] font-semibold tracking-[-0.02em] transition-all duration-200 active:scale-[0.98] min-[420px]:px-4 min-[420px]:text-[14px] ${
              isDark
                ? "bg-[#00C2CB]/22 text-[#45E4EC] ring-1 ring-[#00C2CB]/25 hover:bg-[#00C2CB]/32"
                : isHeroOverlay
                  ? "bg-white/15 text-white ring-1 ring-white/25 hover:bg-white/25"
                  : "bg-[#DCF8F9]/90 text-[#009CA3] ring-1 ring-[#00C2CB]/15 hover:bg-[#C6F2F4]"
            }`}
          >
            <span className="relative block h-[20px] overflow-hidden leading-[20px]">
              <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                Download App
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-full block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
              >
                Download App
              </span>
            </span>
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-[40px] w-[40px] items-center justify-center rounded-[12px] transition-colors min-[900px]:hidden ${
              isDark
                ? "bg-white/[0.1] text-white hover:bg-white/[0.16]"
                : isHeroOverlay
                  ? "bg-white/15 text-white ring-1 ring-white/20 hover:bg-white/25"
                  : "bg-black/[0.05] text-[#1C1C1E] hover:bg-black/[0.09]"
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              {mobileOpen ? (
                <path
                  d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 5.25H15M3 9H15M3 12.75H15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Dropdown Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-auto mt-2.5 w-full max-w-[920px] overflow-hidden rounded-[22px] p-3 backdrop-blur-[24px] min-[900px]:hidden ${
              isDark
                ? "border border-white/10 bg-[#0C0E18]/95 text-white shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
                : "border border-black/[0.06] bg-white/95 text-[#111111] shadow-[0_18px_46px_rgba(6,17,60,0.12)]"
            }`}
          >
            <div className="grid grid-cols-2 gap-1.5">
              {MOBILE_MENU_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-[12px] px-3.5 py-2.5 text-[14px] font-medium tracking-[-0.02em] transition-colors ${
                    isDark
                      ? "text-white/80 hover:bg-white/[0.08] hover:text-white"
                      : "text-[#333333] hover:bg-black/[0.04] hover:text-black"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
