"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "./Header";
import { DUSEAT_LINKS, FOOTER_LINK_GROUPS } from "@/data/content";

interface SubpageShellProps {
  children: ReactNode;
}

export function SubpageShell({ children }: SubpageShellProps) {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-[#FCFCFC] text-[#111111]">
      <Header isDark={false} />

      <main className="flex-1 pt-24 min-[810px]:pt-28">{children}</main>

      {/* Consistent Midnight Duseat Footer */}
      <footer className="mt-20 w-full bg-[#00010A] text-white">
        <div className="mx-auto w-full max-w-[1280px] px-5 pb-14 pt-16 min-[810px]:px-10">
          {/* Compact Download Banner */}
          <div className="mb-14 flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/[0.08] bg-gradient-to-br from-[#0888FF]/[0.14] via-white/[0.03] to-white/[0.02] p-7 min-[810px]:flex-row min-[810px]:items-center min-[810px]:p-10">
            <div className="max-w-[520px]">
              <p className="text-[12px] font-semibold tracking-[0.08em] text-[#52D1FF] uppercase">
                Start Free on iOS &amp; Android
              </p>
              <h2 className="mt-2 text-[26px] font-semibold leading-[1.18] tracking-[-0.04em] text-white min-[810px]:text-[32px]">
                Connect with RERA-verified UAE agents — zero cold calls.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/QR"
                className="inline-flex h-[46px] items-center justify-center rounded-full bg-[#0888FF] px-6 text-[14px] font-semibold tracking-[-0.02em] text-white transition-all hover:bg-[#1A94FF] active:scale-[0.98]"
              >
                Download Duseat
              </Link>
              <a
                href={DUSEAT_LINKS.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[46px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 text-[14px] font-medium text-white transition-colors hover:bg-white/[0.12]"
              >
                <Image
                  src="/svg/icon-apple-white.svg"
                  alt=""
                  width={16}
                  height={18}
                  unoptimized
                  className="h-[15px] w-[13px]"
                />
                <span>App Store</span>
              </a>
              <a
                href={DUSEAT_LINKS.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[46px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 text-[14px] font-medium text-white transition-colors hover:bg-white/[0.12]"
              >
                <Image
                  src="/svg/icon-play-white.svg"
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="h-[15px] w-[15px]"
                />
                <span>Google Play</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-10 border-t border-white/[0.08] pt-12 min-[900px]:flex-row">
            {/* Brand Logo + Contact + Legal */}
            <div className="flex max-w-[380px] flex-col gap-4">
              <Link
                href="/"
                aria-label="Duseat Home"
                className="inline-block w-fit"
              >
                <Image
                  src="/svg/logo-duseat-dark.svg"
                  alt="Duseat"
                  width={136}
                  height={36}
                  unoptimized
                  className="h-[36px] w-[136px]"
                />
              </Link>

              <a
                href={DUSEAT_LINKS.email}
                className="w-fit text-[14px] font-medium text-white/70 transition-colors hover:text-[#0888FF]"
              >
                {DUSEAT_LINKS.emailText}
              </a>

              <p className="text-[11px] font-normal uppercase leading-[1.6] tracking-[-0.02em] text-white/35">
                BETA VERSION — DUSEAT IS CURRENTLY IN ITS TESTING AND
                DEVELOPMENT PHASE. © 2025{" "}
                <a
                  href={DUSEAT_LINKS.triplexPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/55 underline underline-offset-2 transition-colors hover:text-white"
                >
                  TRIPLEX PORTAL
                </a>{" "}
                — ALL RIGHTS RESERVED | LICENSE NUMBER 1411520
              </p>
            </div>

            {/* Structured Duseat Navigation Groups */}
            <div className="grid grid-cols-2 gap-8 min-[600px]:grid-cols-3 min-[900px]:gap-14">
              {FOOTER_LINK_GROUPS.map((group) => (
                <div key={group.title} className="flex flex-col gap-3">
                  <p className="text-[12px] font-semibold tracking-[0.06em] text-white/40 uppercase">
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
                              className="text-[14px] font-medium text-white/65 transition-colors hover:text-white"
                            >
                              {item.label}
                            </a>
                          ) : (
                            <Link
                              href={item.href}
                              className="text-[14px] font-medium text-white/65 transition-colors hover:text-white"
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
        </div>
      </footer>
    </div>
  );
}
