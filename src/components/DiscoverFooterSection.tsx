"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  DUSEAT_LINKS,
  FOOTER_LINK_GROUPS,
  MOSAIC_LEFT_COLUMNS,
  MOSAIC_RIGHT_COLUMNS,
  type MosaicColumnSpec,
} from "@/data/content";

const DRAG_TRANSITION = {
  bounceStiffness: 400,
  bounceDamping: 30,
};

function neonTileShadow(hex: string) {
  return `0 0.8px 4px ${hex}0a, 0 2.4px 12px ${hex}1f, 0 6.4px 32px ${hex}51, 0 20px 100px ${hex}`;
}

function MosaicPyramid({
  columns,
  side,
}: {
  columns: MosaicColumnSpec[];
  side: "left" | "right";
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none hidden items-end gap-2 min-[1180px]:flex ${
        side === "left" ? "justify-start" : "justify-end"
      }`}
    >
      {columns.map((col, colIdx) => (
        <div key={colIdx} className="flex flex-col gap-2">
          {Array.from({ length: col.count }).map((_, rowIdx) => {
            const glow = col.glows?.[rowIdx];
            return (
              <div
                key={rowIdx}
                style={
                  glow
                    ? {
                        backgroundColor: glow.color,
                        boxShadow: neonTileShadow(glow.glowHex),
                      }
                    : undefined
                }
                className={`h-[52px] w-[52px] rounded-[14px] min-[1360px]:h-[64px] min-[1360px]:w-[64px] min-[1360px]:rounded-[16px] ${
                  glow ? "relative z-10" : "bg-[#121212]"
                }`}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function DiscoverFooterSection() {
  return (
    <div className="relative w-full overflow-x-clip pb-28 pt-24 min-[810px]:pb-14 min-[1200px]:pt-36">
      {/* CTA Stage with Flanking Mosaic Pyramids */}
      <section
        aria-label="Download Duseat via QR Code"
        className="relative mx-auto flex min-h-[540px] w-full max-w-[1440px] flex-col items-center justify-center px-5 min-[810px]:px-10 min-[1180px]:min-h-[580px]"
      >
        {/* Flanking Pyramids (Desktop) */}
        <div className="pointer-events-none absolute inset-x-10 bottom-0 top-0 hidden items-end justify-between min-[1180px]:flex">
          <MosaicPyramid columns={MOSAIC_LEFT_COLUMNS} side="left" />
          <MosaicPyramid columns={MOSAIC_RIGHT_COLUMNS} side="right" />
        </div>

        {/* Center Text + Draggable QR + Direct Store Links */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <h2 className="text-gradient-white-fade max-w-[880px] text-[48px] font-semibold leading-[1.15] tracking-[-0.04em] min-[600px]:text-[60px] min-[810px]:text-[70px] min-[1200px]:text-[80px]">
            Ready to get started?
          </h2>

          <p className="mt-4 max-w-[360px] text-[18px] font-medium leading-[1.35] tracking-[-0.04em] text-[#6C6C6C] min-[810px]:mt-5 min-[810px]:max-w-none min-[810px]:text-[22px]">
            Scan the QR to download Duseat today on iOS and Android
          </p>

          <motion.div
            drag
            dragMomentum={false}
            dragSnapToOrigin
            dragTransition={DRAG_TRANSITION}
            whileTap={{ cursor: "grabbing", scale: 0.98 }}
            className="mt-10 cursor-grab select-none overflow-hidden rounded-[12px] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.45)] min-[810px]:mt-12"
          >
            <Image
              src="/images/qr-code.png"
              alt="QR code to download Duseat app on iOS and Android"
              width={4096}
              height={4096}
              draggable={false}
              sizes="230px"
              className="pointer-events-none h-[210px] w-[210px] object-cover min-[810px]:h-[230px] min-[810px]:w-[230px]"
            />
          </motion.div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={DUSEAT_LINKS.appStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[42px] items-center gap-2 rounded-[12px] border border-white/15 bg-white/[0.06] px-4 text-[14px] font-medium text-white transition-colors hover:bg-white/[0.12]"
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
              className="inline-flex h-[42px] items-center gap-2 rounded-[12px] border border-white/15 bg-white/[0.06] px-4 text-[14px] font-medium text-white transition-colors hover:bg-white/[0.12]"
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
      </section>

      {/* Duseat Footer */}
      <footer className="relative z-10 mx-auto mt-20 flex w-full max-w-[1440px] flex-col gap-12 border-t border-white/[0.08] px-5 pt-12 min-[810px]:mt-28 min-[810px]:px-10">
        <div className="flex flex-col justify-between gap-10 min-[900px]:flex-row">
          {/* Brand Logo + Contact + Legal Disclaimer */}
          <div className="flex max-w-[380px] flex-col gap-4">
            <Link href="/" aria-label="Duseat Home" className="inline-block w-fit">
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
              BETA VERSION — DUSEAT IS CURRENTLY IN ITS TESTING AND DEVELOPMENT
              PHASE. © 2025{" "}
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
                    const isExternal = item.href.startsWith("http") || item.href.startsWith("mailto:");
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
      </footer>
    </div>
  );
}
