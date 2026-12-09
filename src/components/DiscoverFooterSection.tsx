"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  DUSEAT_LINKS,
  MOSAIC_LEFT_COLUMNS,
  MOSAIC_RIGHT_COLUMNS,
  type MosaicColumnSpec,
} from "@/data/content";
import { HabitlineFooter } from "./HabitlineFooter";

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
  inverted,
}: {
  columns: MosaicColumnSpec[];
  side: "left" | "right";
  inverted: boolean;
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
                className={`h-[52px] w-[52px] rounded-[14px] transition-colors duration-300 min-[1360px]:h-[64px] min-[1360px]:w-[64px] min-[1360px]:rounded-[16px] ${
                  glow
                    ? "relative z-10"
                    : inverted
                      ? "border border-black/[0.05] bg-black/[0.045]"
                      : "bg-[#121212]"
                }`}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

interface DiscoverFooterSectionProps {
  /** When true (Dark Mode), QR showcase flips to Light (#F5F7FA) above the Dark Footer */
  inverted?: boolean;
}

export function DiscoverFooterSection({
  inverted = false,
}: DiscoverFooterSectionProps) {
  return (
    <div className="relative w-full overflow-x-clip pt-24 min-[1200px]:pt-36">
      {/* CTA Stage with Flanking Mosaic Pyramids */}
      <section
        aria-label="Download Duseat via QR Code"
        className="relative mx-auto flex min-h-[540px] w-full max-w-[1440px] flex-col items-center justify-center px-5 pb-28 min-[810px]:px-10 min-[810px]:pb-36 min-[1180px]:min-h-[620px]"
      >
        {/* Flanking Pyramids (Desktop) */}
        <div className="pointer-events-none absolute inset-x-10 bottom-28 top-0 hidden items-end justify-between min-[1180px]:flex">
          <MosaicPyramid
            columns={MOSAIC_LEFT_COLUMNS}
            side="left"
            inverted={inverted}
          />
          <MosaicPyramid
            columns={MOSAIC_RIGHT_COLUMNS}
            side="right"
            inverted={inverted}
          />
        </div>

        {/* Center Text + Draggable QR + Direct Store Links */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <h2
            className={`max-w-[880px] text-[48px] font-semibold leading-[1.15] tracking-[-0.04em] min-[600px]:text-[60px] min-[810px]:text-[70px] min-[1200px]:text-[80px] ${
              inverted ? "text-gradient-dark-always" : "text-gradient-white-fade"
            }`}
          >
            Ready to get started?
          </h2>

          <p
            className={`mt-4 max-w-[360px] text-[18px] font-medium leading-[1.35] tracking-[-0.04em] min-[810px]:mt-5 min-[810px]:max-w-none min-[810px]:text-[22px] ${
              inverted ? "text-[#5C6470]" : "text-[#6C6C6C]"
            }`}
          >
            Scan the QR to download Duseat today on iOS and Android
          </p>

          <motion.div
            drag
            dragMomentum={false}
            dragSnapToOrigin
            dragTransition={DRAG_TRANSITION}
            whileTap={{ cursor: "grabbing", scale: 0.98 }}
            className={`mt-10 cursor-grab select-none overflow-hidden rounded-[14px] bg-white min-[810px]:mt-12 ${
              inverted
                ? "border border-black/[0.08] shadow-[0_18px_46px_rgba(15,23,42,0.12)]"
                : "shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            }`}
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
              className={`inline-flex h-[42px] items-center gap-2 rounded-[12px] border px-4 text-[14px] font-medium transition-colors ${
                inverted
                  ? "border-black/10 bg-white text-[#111111] shadow-[0_2px_10px_rgba(15,23,42,0.05)] hover:bg-black/[0.04]"
                  : "border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.12]"
              }`}
            >
              <Image
                src={
                  inverted
                    ? "/svg/icon-appstore-dark.svg"
                    : "/svg/icon-apple-white.svg"
                }
                alt=""
                width={16}
                height={18}
                unoptimized
                className="h-[15px] w-[14px] object-contain"
              />
              <span>App Store</span>
            </a>
            <a
              href={DUSEAT_LINKS.googlePlay}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex h-[42px] items-center gap-2 rounded-[12px] border px-4 text-[14px] font-medium transition-colors ${
                inverted
                  ? "border-black/10 bg-white text-[#111111] shadow-[0_2px_10px_rgba(15,23,42,0.05)] hover:bg-black/[0.04]"
                  : "border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.12]"
              }`}
            >
              <Image
                src={
                  inverted
                    ? "/svg/icon-googleplay-dark.svg"
                    : "/svg/icon-play-white.svg"
                }
                alt=""
                width={22}
                height={22}
                unoptimized
                className="h-[15px] w-[15px] object-contain"
              />
              <span>Google Play</span>
            </a>
          </div>
        </div>
      </section>

      {/* Habitline Reference Editorial Footer (automatically adapts Light/Dark) */}
      <HabitlineFooter />
    </div>
  );
}
