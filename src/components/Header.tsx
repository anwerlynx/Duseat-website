"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface HeaderProps {
  isDark: boolean;
  showMobileFloatingCta?: boolean;
}

const NAV_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 42,
  mass: 0.9,
};

const NAV_LINKS = [
  { label: "How it Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Investors", href: "#investors" },
  { label: "Plans", href: "#plans" },
  { label: "FAQ", href: "#faq" },
];

export function Header({ isDark }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const lightCapsuleBg = scrolled
    ? "rgba(255, 255, 255, 0.86)"
    : "rgba(255, 255, 255, 0)";
  const darkCapsuleBg = scrolled
    ? "rgba(12, 14, 24, 0.82)"
    : "rgba(12, 14, 24, 0)";

  const capsuleShadow = scrolled
    ? isDark
      ? "0px 8px 32px rgba(0, 0, 0, 0.45), inset 0px 0px 0px 1px rgba(255, 255, 255, 0.08)"
      : "0px 0.6px 1.56px -1.5px rgba(0, 0, 0, 0.17), 0px 2.29px 5.95px -3px rgba(0, 0, 0, 0.14), 0px 10px 26px -4.5px rgba(0, 0, 0, 0.05), inset 0px 0px 0px 1px rgba(0, 0, 0, 0.05)"
    : "0px 0px 0px rgba(0, 0, 0, 0)";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 min-[810px]:px-6 min-[810px]:pt-6">
      <motion.nav
        aria-label="Primary Navigation"
        animate={{
          maxWidth: scrolled ? 860 : 1120,
          backgroundColor: isDark ? darkCapsuleBg : lightCapsuleBg,
          boxShadow: capsuleShadow,
          paddingLeft: scrolled ? 16 : 8,
          paddingRight: scrolled ? 10 : 8,
          paddingTop: scrolled ? 8 : 6,
          paddingBottom: scrolled ? 8 : 6,
        }}
        transition={NAV_SPRING}
        className={`pointer-events-auto flex w-full items-center justify-between rounded-[20px] ${
          scrolled ? "backdrop-blur-[20px]" : ""
        }`}
      >
        {/* Left: Duseat Logo */}
        <Link
          href="/"
          aria-label="Duseat Home"
          className="relative block h-[32px] w-[122px] shrink-0"
        >
          <Image
            src="/svg/logo-duseat-light.svg"
            alt="Duseat"
            width={136}
            height={36}
            unoptimized
            priority
            className={`absolute inset-0 h-[32px] w-[122px] transition-opacity duration-300 ${
              isDark ? "opacity-0" : "opacity-100"
            }`}
          />
          <Image
            src="/svg/logo-duseat-dark.svg"
            alt="Duseat"
            width={136}
            height={36}
            unoptimized
            priority
            className={`absolute inset-0 h-[32px] w-[122px] transition-opacity duration-300 ${
              isDark ? "opacity-100" : "opacity-0"
            }`}
          />
        </Link>

        {/* Center: Clean Chrom Navigation Links */}
        <div className="hidden items-center gap-1 min-[810px]:flex min-[1024px]:gap-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-[10px] px-3 py-1.5 text-[14px] font-medium tracking-[-0.02em] transition-colors duration-150 ${
                isDark
                  ? "text-white/75 hover:bg-white/[0.08] hover:text-white"
                  : "text-[#3D3D3D] hover:bg-black/[0.04] hover:text-black"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right: Chrom Soft Ice-Blue Pill CTA */}
        <Link
          href="/QR"
          className={`inline-flex h-[38px] shrink-0 items-center justify-center rounded-[12px] px-4 text-[14px] font-semibold tracking-[-0.02em] transition-all duration-150 active:scale-[0.98] ${
            isDark
              ? "bg-[#0AB7F9]/20 text-[#52D1FF] hover:bg-[#0AB7F9]/30"
              : "bg-[#DBF4FF] text-[#0598E6] hover:bg-[#C9EEFF]"
          }`}
        >
          Download App
        </Link>
      </motion.nav>
    </header>
  );
}
