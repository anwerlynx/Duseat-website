"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Header } from "./Header";
import { DUSEAT_LINKS, FOOTER_LINK_GROUPS } from "@/data/content";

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
        fill="#00D2FF"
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
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-[#FCFCFC] text-[#111111]">
      <Header isDark={false} />

      <main className="flex-1 pt-24 min-[810px]:pt-28">{children}</main>

      {/* Plandex Reference Full-Bleed Black App CTA (490px Desktop, architectural subtle grid + rising Duseat iPhone) */}
      <section
        aria-label="Download Duseat App"
        className="relative mt-20 w-full overflow-hidden bg-black text-white min-[900px]:h-[490px]"
      >
        {/* Subtle Plandex architectural grid lines fading into pure black */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.065) 1px, transparent 1px)",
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
            <h2 className="text-[32px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#F2F2F2] min-[900px]:text-[36px]">
              <span className="block">Start free on iOS &amp; Android.</span>
              <span className="block">Download Duseat today.</span>
            </h2>

            <p className="mt-4 max-w-[420px] text-[16px] font-medium leading-[1.45] tracking-[-0.01em] text-white/65 min-[900px]:text-[17px]">
              Connect with RERA-verified UAE agents — post your requirements
              once and receive tailored offers with zero cold calls.
            </p>

            {/* Plandex Exact Blue App Store + White Google Play Badges */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 min-[900px]:justify-start">
              <a
                href={DUSEAT_LINKS.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[49px] items-center gap-2.5 rounded-[12px] bg-[#0888FF] px-4 text-white transition-all hover:bg-[#1993FF] active:scale-[0.98]"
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
                className="inline-flex h-[49px] items-center gap-2.5 rounded-[12px] bg-white px-4 text-[#111111] transition-all hover:bg-white/90 active:scale-[0.98]"
              >
                <GooglePlayColorIcon />
                <span className="flex flex-col text-left leading-none">
                  <span className="text-[10px] font-medium tracking-[-0.01em] text-[#52525B]">
                    Get it on
                  </span>
                  <span className="mt-[2px] text-[15px] font-semibold tracking-[-0.02em] text-[#111111]">
                    Google Play
                  </span>
                </span>
              </a>
            </div>
          </div>

          {/* Right Rising Duseat iPhone (Plandex exact 284px visible bezel starting 42px from top, clipping flush at bottom) */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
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

      {/* Clean Plandex Editorial White Footer */}
      <footer className="w-full border-t border-black/[0.06] bg-white text-[#111111]">
        <div className="mx-auto w-full max-w-[1100px] px-5 pb-12 pt-14 min-[810px]:px-10">
          <div className="flex flex-col justify-between gap-10 min-[900px]:flex-row">
            {/* Brand Logo + Contact */}
            <div className="flex max-w-[340px] flex-col gap-4">
              <Link
                href="/"
                aria-label="Duseat Home"
                className="inline-block w-fit"
              >
                <Image
                  src="/svg/logo-duseat-light.svg"
                  alt="Duseat"
                  width={136}
                  height={36}
                  unoptimized
                  className="h-[34px] w-[128px]"
                />
              </Link>

              <p className="text-[14px] font-normal leading-[1.6] tracking-[-0.01em] text-[#787878]">
                Direct real estate matching connecting global property investors
                with RERA-verified UAE agents.
              </p>

              <a
                href={DUSEAT_LINKS.email}
                className="inline-flex w-fit items-center rounded-full border border-black/[0.08] bg-[#FAFAFA] px-3.5 py-1.5 text-[13px] font-medium text-[#111111] transition-colors hover:border-black/20 hover:bg-white"
              >
                {DUSEAT_LINKS.emailText}
              </a>
            </div>

            {/* Structured Duseat Navigation Groups */}
            <div className="grid grid-cols-2 gap-8 min-[600px]:grid-cols-3 min-[900px]:gap-14">
              {FOOTER_LINK_GROUPS.map((group) => (
                <div key={group.title} className="flex flex-col gap-3">
                  <p className="text-[14px] font-semibold tracking-[-0.02em] text-[#111111]">
                    {group.title}
                  </p>
                  <ul className="flex flex-col gap-2.5">
                    {group.links.map((item) => {
                      const isExternal =
                        item.href.startsWith("http") ||
                        item.href.startsWith("mailto:");
                      return (
                        <li key={item.label}>
                          {isExternal ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[14px] font-medium text-[#787878] transition-colors hover:text-[#111111]"
                            >
                              {item.label}
                            </a>
                          ) : (
                            <Link
                              href={item.href}
                              className="text-[14px] font-medium text-[#787878] transition-colors hover:text-[#111111]"
                            >
                              {item.label}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-black/[0.06] pt-6 text-[12px] font-medium text-[#8A8A8A] min-[810px]:flex-row min-[810px]:items-center">
            <p>
              © 2025{" "}
              <a
                href={DUSEAT_LINKS.triplexPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#111111] underline-offset-2 hover:underline"
              >
                Triplex Portal
              </a>
              . All rights reserved.
            </p>
            <p>Beta Version · License Number 1411520</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
