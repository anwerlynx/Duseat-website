"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { InlineThemeSwitch } from "./ThemeToggleButton";

interface HeaderProps {
  isDark: boolean;
  heroDarkTop?: boolean;
  showMobileFloatingCta?: boolean;
}

const NAV_SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 36,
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
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Exact Chrom behavior:
  // - At top (y=0) on Desktop: 100% open, wide (1120px), completely transparent, 0 border, 0 shadow!
  // - When scrolled (or mobile drawer open): morphs smoothly into Chrom's signature shadowless
  //   frosted glass capsule (1040px, rounded-[20px], rgba(255,255,255,0.8) + blur(10px) + 1px #F5F5F5 border).
  const isHeroOverlay = heroDarkTop && !scrolled && !mobileOpen && !isDark;
  const useLightInk = isDark || isHeroOverlay;
  const isPillActive = scrolled || mobileOpen;

  const desktopBg = !isPillActive
    ? "rgba(255, 255, 255, 0)"
    : isDark
      ? "rgba(18, 18, 21, 0.78)"
      : "rgba(255, 255, 255, 0.8)";

  const desktopBorder = !isPillActive
    ? "rgba(245, 245, 245, 0)"
    : isDark
      ? "rgba(255, 255, 255, 0.09)"
      : "rgb(245, 245, 245)";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center px-4 pt-4 min-[900px]:px-6 min-[900px]:pt-6">
      {/* Desktop Exact Chrom Scroll-Morphing Glass Bar */}
      <motion.nav
        aria-label="Primary Navigation"
        initial={false}
        animate={{
          maxWidth: isPillActive ? 1040 : 1120,
          backgroundColor: desktopBg,
          borderColor: desktopBorder,
          borderRadius: isPillActive ? 20 : 0,
          paddingLeft: isPillActive ? 24 : 0,
          paddingRight: isPillActive ? 12 : 0,
          paddingTop: isPillActive ? 12 : 4,
          paddingBottom: isPillActive ? 12 : 4,
        }}
        transition={NAV_SPRING}
        style={{
          backdropFilter: isPillActive ? "blur(10px)" : "blur(0px)",
          WebkitBackdropFilter: isPillActive ? "blur(10px)" : "blur(0px)",
        }}
        className="pointer-events-auto hidden w-full items-center justify-between border border-transparent min-[900px]:flex"
      >
        {/* Left: Official Duseat Brand Lockup (Exact Undistorted Aspect Ratio) */}
        <Link
          href="/"
          aria-label="Duseat Home"
          className="relative block h-[30px] w-[128px] shrink-0"
        >
          <Image
            src="/svg/logo-duseat-light.svg"
            alt="Duseat"
            width={154}
            height={36}
            unoptimized
            priority
            className={`absolute inset-0 h-[30px] w-[128px] object-contain object-left transition-opacity duration-300 ${
              useLightInk ? "opacity-0" : "opacity-100"
            }`}
          />
          <Image
            src="/svg/logo-duseat-dark.svg"
            alt="Duseat"
            width={154}
            height={36}
            unoptimized
            priority
            className={`absolute inset-0 h-[30px] w-[128px] object-contain object-left transition-opacity duration-300 ${
              useLightInk ? "opacity-100" : "opacity-0"
            }`}
          />
        </Link>

        {/* Center: Pure Chrom Navigation Links with Vertical Roll Hover */}
        <div className="flex items-center gap-1 min-[1080px]:gap-2.5">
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
                      ? "bg-white/[0.12] text-white"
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

        {/* Right: Chrom Soft Cyan Pill CTA */}
        <Link
          href="/QR"
          className={`group inline-flex h-[39px] shrink-0 items-center justify-center rounded-[12px] px-4 text-[14px] font-semibold tracking-[-0.02em] transition-all duration-200 active:scale-[0.98] ${
            isDark
              ? "bg-[#00C2CB]/18 text-[#45E4EC] hover:bg-[#00C2CB]/28"
              : isHeroOverlay
                ? "bg-white/15 text-white backdrop-blur-md hover:bg-white/24"
                : "bg-[#E2FAFB] text-[#009CA3] hover:bg-[#CEF4F6]"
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
      </motion.nav>

      {/* Mobile Exact Chrom Glass Capsule + Smooth Expanding Dropdown */}
      <nav
        aria-label="Mobile Navigation"
        style={{
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
        }}
        className={`pointer-events-auto flex w-full flex-col overflow-hidden rounded-[16px] border transition-colors duration-300 min-[900px]:hidden ${
          isDark
            ? "border-white/[0.09] bg-[#121215]/80 text-white"
            : isHeroOverlay
              ? "border-white/[0.14] bg-[#121215]/50 text-white"
              : "border-[#F5F5F5] bg-white/80 text-[#111111]"
        }`}
      >
        <div className="flex h-[59px] items-center justify-between pl-5 pr-3">
          <Link
            href="/"
            aria-label="Duseat Home"
            className="relative block h-[28px] w-[120px] shrink-0"
          >
            <Image
              src="/svg/logo-duseat-light.svg"
              alt="Duseat"
              width={154}
              height={36}
              unoptimized
              priority
              className={`absolute inset-0 h-[28px] w-[120px] object-contain object-left transition-opacity duration-300 ${
                useLightInk ? "opacity-0" : "opacity-100"
              }`}
            />
            <Image
              src="/svg/logo-duseat-dark.svg"
              alt="Duseat"
              width={154}
              height={36}
              unoptimized
              priority
              className={`absolute inset-0 h-[28px] w-[120px] object-contain object-left transition-opacity duration-300 ${
                useLightInk ? "opacity-100" : "opacity-0"
              }`}
            />
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/QR"
              className={`inline-flex h-[36px] shrink-0 items-center justify-center rounded-[10px] px-3.5 text-[13.5px] font-semibold tracking-[-0.02em] transition-colors ${
                isDark
                  ? "bg-[#00C2CB]/18 text-[#45E4EC]"
                  : isHeroOverlay
                    ? "bg-white/15 text-white"
                    : "bg-[#E2FAFB] text-[#009CA3]"
              }`}
            >
              Download App
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`inline-flex h-[36px] w-[36px] items-center justify-center rounded-[10px] transition-colors ${
                useLightInk
                  ? "bg-white/[0.1] text-white hover:bg-white/[0.16]"
                  : "bg-black/[0.045] text-[#1C1C1E] hover:bg-black/[0.08]"
              }`}
            >
              <svg width="17" height="17" viewBox="0 0 18 18" fill="none" aria-hidden="true">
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
        </div>

        {/* Chrom-exact integrated expanding mobile menu */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div
                className={`border-t px-3 pb-3 pt-2.5 ${
                  useLightInk ? "border-white/10" : "border-black/[0.05]"
                }`}
              >
                <div className="grid grid-cols-2 gap-1">
                  {MOBILE_MENU_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-[10px] px-3 py-2 text-[14px] font-medium tracking-[-0.02em] transition-colors ${
                        useLightInk
                          ? "text-white/80 hover:bg-white/[0.08] hover:text-white"
                          : "text-[#333333] hover:bg-black/[0.04] hover:text-black"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>

                <div
                  className={`mt-2.5 flex items-center justify-between border-t pt-2.5 ${
                    useLightInk ? "border-white/10" : "border-black/[0.05]"
                  }`}
                >
                  <span
                    className={`pl-2 text-[12.5px] font-medium ${
                      useLightInk ? "text-white/55" : "text-[#787878]"
                    }`}
                  >
                    Appearance
                  </span>
                  <InlineThemeSwitch isDarkSurface={useLightInk} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
