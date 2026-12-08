"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  EXTERNAL_LINKS,
  FOOTER_SOCIALS,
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
        aria-label="Download FinTap via QR Code"
        className="relative mx-auto flex min-h-[540px] w-full max-w-[1440px] flex-col items-center justify-center px-5 min-[810px]:px-10 min-[1180px]:min-h-[580px]"
      >
        {/* Flanking Pyramids (Desktop) */}
        <div className="pointer-events-none absolute inset-x-10 bottom-0 top-0 hidden items-end justify-between min-[1180px]:flex">
          <MosaicPyramid columns={MOSAIC_LEFT_COLUMNS} side="left" />
          <MosaicPyramid columns={MOSAIC_RIGHT_COLUMNS} side="right" />
        </div>

        {/* Center Text + Draggable QR */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <h2 className="text-gradient-white-fade max-w-[880px] text-[48px] font-semibold leading-[1.15] tracking-[-0.04em] min-[600px]:text-[60px] min-[810px]:text-[70px] min-[1200px]:text-[80px]">
            See what you&apos;ll discover
          </h2>

          <p className="mt-4 max-w-[340px] text-[18px] font-medium leading-[1.35] tracking-[-0.04em] text-[#6C6C6C] min-[810px]:mt-5 min-[810px]:max-w-none min-[810px]:text-[22px]">
            Scan the QR to download FinTap today on iOS and Android
          </p>

          <motion.div
            drag
            dragMomentum={false}
            dragSnapToOrigin
            dragTransition={DRAG_TRANSITION}
            whileTap={{ cursor: "grabbing", scale: 0.98 }}
            className="mt-12 cursor-grab select-none overflow-hidden rounded-[8px] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.45)] min-[810px]:mt-14"
          >
            <Image
              src="/images/qr-code.png"
              alt="QR code to download FinTap app on iOS and Android"
              width={4096}
              height={4096}
              draggable={false}
              sizes="250px"
              className="pointer-events-none h-[220px] w-[220px] object-cover min-[810px]:h-[250px] min-[810px]:w-[250px]"
            />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 mx-auto mt-20 flex w-full max-w-[1440px] flex-col items-start justify-between gap-8 px-5 min-[810px]:mt-28 min-[810px]:flex-row min-[810px]:items-end min-[810px]:px-10">
        {/* Brand Logo + Legal Disclaimer */}
        <div className="flex max-w-[360px] flex-col gap-4">
          <Link href="/" aria-label="FinTap Home" className="inline-block w-fit">
            <Image
              src="/svg/logo-fintap-dark.svg"
              alt="FinTap"
              width={130}
              height={36}
              unoptimized
              className="h-[36px] w-[130px]"
            />
          </Link>

          <p className="text-[10px] font-normal uppercase leading-[1.5] tracking-[-0.04em] text-white/30">
            FINTAP IS A COMPANY SPECIALIZING IN FINANCIAL TECHNOLOGY, NOT A
            TRADITIONAL BANK. ITS BANKING SERVICES ARE OFFERED THROUGH PIERMONT
            BANK, WHICH IS AN FDIC MEMBER. THE MOBILE APP SCREENS USED IN THIS
            WEBSITE IS TAKEN FROM OPEN SOURCE BEHANCE.{" "}
            <a
              href={EXTERNAL_LINKS.behanceCredit}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4D4E53] underline underline-offset-2 transition-colors hover:text-[#595A5E]"
            >
              THE ORIGINAL WORK
            </a>
          </p>
        </div>

        {/* Social Links */}
        <nav
          aria-label="Social Media"
          className="flex items-center gap-5"
        >
          {FOOTER_SOCIALS.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="inline-flex h-[32px] w-[32px] items-center justify-center rounded-full transition-transform duration-150 hover:scale-110 active:scale-95"
            >
              <Image
                src={social.iconSrc}
                alt={social.label}
                width={32}
                height={32}
                unoptimized
                className="h-[32px] w-[32px]"
              />
            </a>
          ))}
        </nav>
      </footer>
    </div>
  );
}
