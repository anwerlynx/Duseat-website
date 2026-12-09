"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Header } from "./Header";
import { HabitlineFooter } from "./HabitlineFooter";
import { useTheme } from "./ThemeProvider";
import { DUSEAT_LINKS } from "@/data/content";

interface SubpageShellProps {
  children: ReactNode;
}

function GooglePlayColorIcon() {
  return (
    <svg
      width="18"
      height="20"
      viewBox="0 0 24 26"
      fill="none"
      aria-hidden="true"
      className="h-[19px] w-[17px] shrink-0"
    >
      <path
        d="M1.2 0.7C0.85 1.07 0.65 1.65 0.65 2.4V23.6C0.65 24.35 0.85 24.93 1.2 25.3L1.3 25.39L13.45 13.24V13V12.76L1.3 0.61L1.2 0.7Z"
        fill="#00C2CB"
      />
      <path
        d="M17.5 17.3L13.45 13.24V13V12.76L17.5 8.7L17.6 8.76L22.4 11.49C23.77 12.27 23.77 13.55 22.4 14.33L17.6 17.06L17.5 17.3Z"
        fill="#FFD400"
      />
      <path
        d="M17.6 17.06L13.45 13L1.2 25.3C1.65 25.78 2.4 25.84 3.24 25.36L17.6 17.06Z"
        fill="#FF3333"
      />
      <path
        d="M17.6 8.76L3.24 0.46C2.4 -0.02 1.65 0.04 1.2 0.52L13.45 13L17.6 8.76Z"
        fill="#00E676"
      />
    </svg>
  );
}

export function SubpageShell({ children }: SubpageShellProps) {
  const { isDarkTheme } = useTheme();

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-[#FCFCFC] text-[#111111] transition-colors duration-500 dark:bg-[#09090B] dark:text-white">
      <Header isDark={isDarkTheme} />

      <main className="subpage-main flex-1 pt-24 min-[810px]:pt-28">{children}</main>

      {/* Plandex Reference Full-Bleed Contrast CTA (Black in Light Mode, Crisp Porcelain Light in Dark Mode!) */}
      <section
        aria-label="Download Duseat App"
        className={`relative mt-20 w-full overflow-hidden transition-colors duration-500 min-[900px]:h-[490px] ${
          isDarkTheme
            ? "bg-[#F5F7FA] text-[#111111]"
            : "bg-black text-white"
        }`}
      >
        {/* Subtle Plandex architectural grid lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: isDarkTheme
              ? "linear-gradient(to right, rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.06) 1px, transparent 1px)"
              : "linear-gradient(to right, rgba(255,255,255,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.065) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 68% 82% at 62% 52%, black 22%, transparent 82%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 68% 82% at 62% 52%, black 22%, transparent 82%)",
          }}
        />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1100px] flex-col items-center justify-between px-5 pt-16 text-center min-[810px]:px-10 min-[900px]:flex-row min-[900px]:items-center min-[900px]:pt-0 min-[900px]:text-left">
          {/* Left Copy & Official Store Badges */}
          <div className="flex max-w-[460px] flex-col items-center min-[900px]:items-start">
            <h2
              className={`text-[32px] font-semibold leading-[1.2] tracking-[-0.025em] min-[900px]:text-[36px] ${
                isDarkTheme ? "text-[#111111]" : "text-[#F2F2F2]"
              }`}
            >
              <span className="block">Start free on iOS &amp; Android.</span>
              <span className="block">Download Duseat today.</span>
            </h2>

            <p
              className={`mt-4 max-w-[420px] text-[16px] font-medium leading-[1.45] tracking-[-0.01em] min-[900px]:text-[17px] ${
                isDarkTheme ? "text-[#5C6470]" : "text-white/65"
              }`}
            >
              Connect with RERA-verified UAE agents — post your requirements
              once and receive tailored offers with zero cold calls.
            </p>

            {/* App Store + Google Play Badges */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 min-[900px]:justify-start">
              <a
                href={DUSEAT_LINKS.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[49px] items-center gap-2.5 rounded-[12px] bg-[#00C2CB] px-4 text-white transition-all hover:bg-[#00B1B9] active:scale-[0.98]"
              >
                <Image
                  src="/svg/icon-apple-white.svg"
                  alt=""
                  width={16}
                  height={18}
                  unoptimized
                  className="h-[19px] w-[16px] shrink-0"
                />
                <span className="flex flex-col text-left leading-none">
                  <span className="text-[10px] font-medium tracking-[-0.01em] text-white/85">
                    Get it on
                  </span>
                  <span className="mt-[2px] text-[15px] font-semibold tracking-[-0.02em] text-white">
                    App Store
                  </span>
                </span>
              </a>

              <a
                href={DUSEAT_LINKS.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex h-[49px] items-center gap-2.5 rounded-[12px] px-4 transition-all active:scale-[0.98] ${
                  isDarkTheme
                    ? "bg-[#111111] text-white hover:bg-black"
                    : "bg-white text-[#111111] hover:bg-white/90"
                }`}
              >
                <GooglePlayColorIcon />
                <span className="flex flex-col text-left leading-none">
                  <span
                    className={`text-[10px] font-medium tracking-[-0.01em] ${
                      isDarkTheme ? "text-white/70" : "text-[#52525B]"
                    }`}
                  >
                    Get it on
                  </span>
                  <span
                    className={`mt-[2px] text-[15px] font-semibold tracking-[-0.02em] ${
                      isDarkTheme ? "text-white" : "text-[#111111]"
                    }`}
                  >
                    Google Play
                  </span>
                </span>
              </a>
            </div>
          </div>

          {/* Right Rising Duseat iPhone */}
          <motion.div
            initial={{ opacity: 0.001, y: 36, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex max-h-[340px] shrink-0 justify-center overflow-hidden min-[900px]:mt-[42px] min-[900px]:max-h-none min-[900px]:self-start"
          >
            <div className="w-[308px] shrink-0 min-[900px]:w-[340px]">
              <Image
                src="/images/duseat/screen-1.png"
                alt="Duseat app deal confirmation screen on iPhone"
                width={1080}
                height={1920}
                sizes="(min-width: 900px) 340px, 308px"
                className="h-auto w-full select-none object-contain object-top"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Habitline Reference Editorial Footer */}
      <HabitlineFooter />
    </div>
  );
}
