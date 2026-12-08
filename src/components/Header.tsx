"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { DownloadButton } from "./DownloadButton";

interface HeaderProps {
  isDark: boolean;
  showMobileFloatingCta?: boolean;
}

const THEME_SPRING = {
  type: "spring" as const,
  stiffness: 500,
  damping: 60,
  mass: 1,
};

const NAV_LINKS = [
  { label: "How it Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Plans", href: "#plans" },
  { label: "FAQ", href: "#faq" },
];

export function Header({
  isDark,
  showMobileFloatingCta = true,
}: HeaderProps) {
  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex h-[80px] items-center justify-center px-4 min-[810px]:h-[100px] min-[810px]:justify-between min-[810px]:px-10">
        {/* Frosted Duseat Logo Pill */}
        <motion.div
          animate={{
            backgroundColor: isDark
              ? "rgba(0, 15, 9, 0.7)"
              : "rgba(252, 252, 252, 0.7)",
          }}
          transition={THEME_SPRING}
          className="pointer-events-auto rounded-[18px] px-4 py-2.5 backdrop-blur-[74px]"
        >
          <Link
            href="/"
            aria-label="Duseat Home"
            className="relative block h-[36px] w-[136px]"
          >
            <Image
              src="/svg/logo-duseat-light.svg"
              alt="Duseat"
              width={136}
              height={36}
              unoptimized
              priority
              className={`absolute inset-0 h-[36px] w-[136px] transition-opacity duration-300 ${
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
              className={`absolute inset-0 h-[36px] w-[136px] transition-opacity duration-300 ${
                isDark ? "opacity-100" : "opacity-0"
              }`}
            />
          </Link>
        </motion.div>

        {/* Center Navigation Pill (Desktop) */}
        <motion.nav
          aria-label="Primary Navigation"
          animate={{
            backgroundColor: isDark
              ? "rgba(18, 18, 26, 0.72)"
              : "rgba(255, 255, 255, 0.72)",
            borderColor: isDark
              ? "rgba(255, 255, 255, 0.08)"
              : "rgba(0, 0, 0, 0.06)",
          }}
          transition={THEME_SPRING}
          className="pointer-events-auto hidden items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-[28px] min-[1060px]:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-full px-3.5 py-1.5 text-[14px] font-medium tracking-[-0.02em] transition-colors duration-150 ${
                isDark
                  ? "text-white/75 hover:bg-white/10 hover:text-white"
                  : "text-[#4D4E53] hover:bg-black/[0.04] hover:text-black"
              }`}
            >
              {link.label}
            </a>
          ))}
        </motion.nav>

        {/* Right Action Buttons (Tablet & Desktop) */}
        <div className="pointer-events-auto hidden items-center gap-3 min-[810px]:flex">
          <motion.a
            href="#plans"
            animate={{
              backgroundColor: isDark
                ? "rgba(0, 0, 0, 0.8)"
                : "rgb(255, 255, 255)",
            }}
            transition={THEME_SPRING}
            className={`inline-flex h-[46px] items-center justify-center rounded-[14px] border border-[#0888FF] px-5 text-[16px] font-medium leading-[19px] tracking-[-0.02em] text-[#0888FF] transition-colors duration-150 ${
              isDark ? "hover:bg-black/95" : "hover:bg-[#F5FAFF]"
            }`}
          >
            Agent Plans
          </motion.a>
          <DownloadButton />
        </div>
      </header>

      {/* Mobile Bottom Floating CTA */}
      {showMobileFloatingCta && (
        <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center min-[810px]:hidden">
          <DownloadButton className="pointer-events-auto shadow-[0_8px_24px_rgba(8,136,255,0.32)]" />
        </div>
      )}
    </>
  );
}
