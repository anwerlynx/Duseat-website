"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { DUSEAT_LINKS } from "@/data/content";

const ENTRANCE_SPRING = {
  type: "spring" as const,
  stiffness: 400,
  damping: 30,
  mass: 1,
};

const DRAG_TRANSITION = {
  bounceStiffness: 400,
  bounceDamping: 30,
};

export default function QRPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-[#FCFCFC] px-5 transition-colors duration-300 dark:bg-[#09090B]">
      {/* Top Bar: Official Duseat Logo + Circular Close Button */}
      <header className="fixed inset-x-0 top-0 z-20 flex h-[88px] items-center justify-between px-6 min-[810px]:h-[100px] min-[810px]:px-14">
        <Link href="/" aria-label="Duseat Home" className="relative block h-[32px] w-[137px]">
          <Image
            src="/svg/logo-duseat-light.svg"
            alt="Duseat"
            width={154}
            height={36}
            unoptimized
            priority
            className="h-[32px] w-[137px] object-contain object-left dark:hidden"
          />
          <Image
            src="/svg/logo-duseat-dark.svg"
            alt="Duseat"
            width={154}
            height={36}
            unoptimized
            priority
            className="hidden h-[32px] w-[137px] object-contain object-left dark:block"
          />
        </Link>

        <Link
          href="/"
          aria-label="Close QR download view"
          className="inline-flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#EFEFEF] text-black transition-colors duration-150 hover:bg-[#E4E4E4] active:scale-95 dark:bg-white/[0.1] dark:text-white dark:hover:bg-white/[0.18]"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12.5 3.5L3.5 12.5M3.5 3.5L12.5 12.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </Link>
      </header>

      {/* Center Content */}
      <main className="flex flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0.001, y: 150, scale: 1 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...ENTRANCE_SPRING, delay: 0 }}
          className="max-w-[520px] text-[38px] font-semibold leading-[1.18] tracking-[-0.05em] text-black dark:text-white min-[810px]:text-[56px]"
        >
          <span className="block">Download Duseat</span>
          <span className="block">on your phone</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0.001, y: 150, scale: 1 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...ENTRANCE_SPRING, delay: 0.2 }}
          drag
          dragMomentum={false}
          dragSnapToOrigin
          dragTransition={DRAG_TRANSITION}
          whileTap={{ cursor: "grabbing" }}
          className="mt-10 cursor-grab select-none overflow-hidden rounded-[12px] bg-white shadow-[0_8px_28px_rgba(0,0,0,0.06)]"
        >
          <Image
            src="/images/qr-code.png"
            alt="Duseat mobile app download QR code"
            width={4096}
            height={4096}
            priority
            draggable={false}
            sizes="250px"
            className="pointer-events-none h-[230px] w-[230px] object-cover min-[810px]:h-[250px] min-[810px]:w-[250px]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...ENTRANCE_SPRING, delay: 0.35 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={DUSEAT_LINKS.appStore}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[46px] items-center gap-2.5 rounded-[14px] bg-black px-5 text-[15px] font-medium text-white transition-colors hover:bg-black/85 dark:bg-white dark:text-[#09090B] dark:hover:bg-white/90"
          >
            <Image
              src="/svg/icon-apple-white.svg"
              alt=""
              width={16}
              height={18}
              unoptimized
              className="h-[16px] w-[14px] dark:invert"
            />
            <span>App Store</span>
          </a>
          <a
            href={DUSEAT_LINKS.googlePlay}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[46px] items-center gap-2.5 rounded-[14px] bg-[#00C2CB] px-5 text-[15px] font-medium text-white transition-colors hover:bg-[#00B1B9]"
          >
            <Image
              src="/svg/icon-play-white.svg"
              alt=""
              width={22}
              height={22}
              unoptimized
              className="h-[16px] w-[16px]"
            />
            <span>Google Play</span>
          </a>
        </motion.div>
      </main>
    </div>
  );
}
