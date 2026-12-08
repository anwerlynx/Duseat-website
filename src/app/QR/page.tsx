"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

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
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-[#FCFCFC] px-5">
      {/* Top Bar: FinTap Logo + Circular Close Button */}
      <header className="fixed inset-x-0 top-0 z-20 flex h-[88px] items-center justify-between px-6 min-[810px]:h-[100px] min-[810px]:px-14">
        <Link href="/" aria-label="FinTap Home" className="inline-block">
          <Image
            src="/svg/logo-fintap-light.svg"
            alt="FinTap"
            width={130}
            height={36}
            unoptimized
            priority
            className="h-[36px] w-[130px]"
          />
        </Link>

        <Link
          href="/"
          aria-label="Close QR download view"
          className="inline-flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#EFEFEF] text-black transition-colors duration-150 hover:bg-[#E4E4E4] active:scale-95"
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
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...ENTRANCE_SPRING, delay: 0 }}
          className="max-w-[520px] text-[38px] font-semibold leading-[1.18] tracking-[-0.05em] text-black min-[810px]:text-[56px]"
        >
          <span className="block">Scan the QR code</span>
          <span className="block">with your phone</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...ENTRANCE_SPRING, delay: 0.2 }}
          drag
          dragMomentum={false}
          dragSnapToOrigin
          dragTransition={DRAG_TRANSITION}
          whileTap={{ cursor: "grabbing", scale: 0.98 }}
          className="mt-10 cursor-grab select-none overflow-hidden rounded-[12px] bg-white shadow-[0_8px_28px_rgba(0,0,0,0.06)]"
        >
          <Image
            src="/images/qr-code.png"
            alt="FinTap mobile app download QR code"
            width={4096}
            height={4096}
            priority
            draggable={false}
            sizes="250px"
            className="pointer-events-none h-[230px] w-[230px] object-cover min-[810px]:h-[250px] min-[810px]:w-[250px]"
          />
        </motion.div>
      </main>
    </div>
  );
}
