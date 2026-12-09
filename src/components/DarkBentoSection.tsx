"use client";

import Image from "next/image";
import { motion } from "framer-motion";

function SegmentedBar({
  total,
  filled,
  filledColor,
  emptyColor,
}: {
  total: number;
  filled: number;
  filledColor: string;
  emptyColor: string;
}) {
  return (
    <div
      style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
      className="grid w-full gap-[5px]"
      aria-hidden="true"
    >
      {Array.from({ length: total }).map((_, idx) => (
        <span
          key={idx}
          style={{
            backgroundColor: idx < filled ? filledColor : emptyColor,
          }}
          className="h-[5px] rounded-[2px]"
        />
      ))}
    </div>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="3"
        width="12"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M5 1.8v2.4M11 1.8v2.4M2 6.5h12"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DarkBentoSection() {
  return (
    <section
      aria-label="Duseat Platform Highlights"
      className="relative mx-auto w-full max-w-[1120px] px-5 py-16 min-[810px]:px-10 min-[1200px]:py-24"
    >
      {/* FinTap Exact Ambient Blue Halo Blur */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[760px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-[1000px] bg-[#0887FF]/10 blur-[100px] min-[810px]:h-[1089px] min-[810px]:w-[1040px]"
      />

      {/* FinTap Exact 1040px Dark Bento Grid */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1040px] flex-col gap-6">
        {/* Card 1: Full-width 1040x500 Card + FinTap Right-Tilted Phone (+14deg clockwise, dramatic crop) */}
        <article className="fintap-dark-card relative flex min-h-[540px] w-full flex-col justify-between overflow-hidden rounded-[24px] px-7 pt-10 min-[810px]:h-[500px] min-[810px]:min-h-0 min-[810px]:flex-row min-[810px]:items-center min-[810px]:px-16 min-[810px]:pt-0">
          <div className="relative z-10 max-w-[430px]">
            <h3 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.03em] text-white min-[810px]:text-[52px] min-[1200px]:text-[60px]">
              100% <span className="text-white/30">free</span> for{" "}
              <span className="text-white/30">property</span> investors
            </h3>
          </div>

          {/* FinTap-exact +14deg Clockwise Angled Phone Stage */}
          <motion.div
            initial={{ opacity: 0, y: 36, rotate: 16 }}
            whileInView={{ opacity: 1, y: 0, rotate: 14 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto mt-10 w-[290px] shrink-0 will-change-transform min-[810px]:absolute min-[810px]:right-[48px] min-[810px]:top-[22px] min-[810px]:mx-0 min-[810px]:mt-0 min-[810px]:w-[390px]"
          >
            <Image
              src="/images/duseat/screen-4.png"
              alt="Duseat app displaying 17 RERA verified agent offers on an investor request"
              width={1080}
              height={1920}
              sizes="(min-width: 810px) 390px, 290px"
              className="h-auto w-full select-none object-contain drop-shadow-[0_32px_60px_rgba(0,0,0,0.65)]"
            />
          </motion.div>

          {/* Subtle Bottom Dark Scrim Melting Phone Into Card Edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[72px] bg-gradient-to-t from-[#0D0F18]/80 to-transparent"
          />
        </article>

        {/* Bottom 2-Column Row (508px + 508px, 24px gap) */}
        <div className="grid grid-cols-1 gap-6 min-[810px]:grid-cols-2">
          {/* Card 2 (508x564): FinTap Exact 3-Layer Depth-Stepped Cascade Matching dark-bnpl-cards.png */}
          <article className="fintap-dark-card relative flex flex-col justify-between overflow-hidden rounded-[24px] px-7 pb-10 pt-10 min-[810px]:h-[564px] min-[810px]:px-14 min-[810px]:pb-12 min-[810px]:pt-14">
            <p className="text-[20px] font-semibold leading-[1.22] tracking-[-0.03em] text-white/30 min-[810px]:text-[24px]">
              <span className="text-white">Verified offers in 1–3 hours.</span>{" "}
              Post your budget, Dubai area, payment plan, and ROI goals once —
              RERA-verified agents compete with structured proposals.
            </p>

            {/* FinTap-Exact 3-Layer Nested Cascade (100% -> 92% -> 84% width, segmented emerald bars, deep shadow) */}
            <div className="group mx-auto mt-10 flex w-full max-w-[380px] flex-col items-center min-[810px]:mt-8">
              {/* Layer 1 (Front — 100% width) */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-30 w-full rounded-[16px] bg-[#1E2026] px-[22px] py-[18px] shadow-[0_18px_36px_rgba(0,0,0,0.58)] ring-1 ring-white/[0.06] transition-transform duration-300 group-hover:-translate-y-1"
              >
                <p className="text-[14px] font-normal leading-[1.35] tracking-[-0.01em] text-[#A2A5AE]">
                  Dubai Creek Harbour, Off-Plan 2BR
                  <br />
                  (Emaar Beachfront • 60/40)
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[17px] font-semibold tracking-[-0.02em] text-white">
                    17 Offers
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-normal text-[#8E919B]">
                    <ClockIcon className="h-[14px] w-[14px]" />
                    <span>1–3 hrs</span>
                  </span>
                </div>
                <div className="mt-3.5">
                  <SegmentedBar
                    total={12}
                    filled={5}
                    filledColor="#00C46A"
                    emptyColor="#494C55"
                  />
                </div>
              </motion.div>

              {/* Layer 2 (Middle — 92% width tucked seamlessly behind Layer 1) */}
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-20 -mt-[14px] w-[92%] rounded-b-[16px] bg-[#181A20] px-[20px] pb-[16px] pt-[24px] shadow-[0_16px_32px_rgba(0,0,0,0.55)] ring-1 ring-white/[0.04]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[16px] font-semibold tracking-[-0.02em] text-white/40">
                    12 Offers
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-normal text-white/30">
                    <ClockIcon className="h-[13px] w-[13px]" />
                    <span>Al Barsha</span>
                  </span>
                </div>
                <div className="mt-3">
                  <SegmentedBar
                    total={6}
                    filled={1}
                    filledColor="#0A7347"
                    emptyColor="#353841"
                  />
                </div>
              </motion.div>

              {/* Layer 3 (Back — 84% width tucked seamlessly behind Layer 2) */}
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-10 -mt-[14px] w-[84%] rounded-b-[16px] bg-[#12141A] px-[18px] pb-[14px] pt-[22px] ring-1 ring-white/[0.03]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[15px] font-semibold tracking-[-0.02em] text-white/18">
                    9 Offers
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-normal text-white/15">
                    <ClockIcon className="h-[12px] w-[12px]" />
                    <span>JVC</span>
                  </span>
                </div>
                <div className="mt-2.5">
                  <SegmentedBar
                    total={4}
                    filled={1}
                    filledColor="#08462E"
                    emptyColor="#24272F"
                  />
                </div>
              </motion.div>
            </div>
          </article>

          {/* Right Stacked Column: Card 3 (368px) + Card 4 (172px) */}
          <div className="flex flex-col gap-6">
            {/* Card 3: Solid Brand Teal Card (#00C2CB) */}
            <article className="relative flex min-h-[260px] flex-col justify-center overflow-hidden rounded-[24px] bg-[#00C2CB] px-7 py-10 min-[810px]:h-[368px] min-[810px]:px-14">
              <h3 className="max-w-[390px] text-[36px] font-semibold leading-[1.1] tracking-[-0.03em] text-white/50 min-[810px]:text-[44px] min-[1200px]:text-[50px]">
                Designed for{" "}
                <span className="text-white">smart control</span> of your UAE
                deals.
              </h3>
            </article>

            {/* Card 4: Close Chats Anytime */}
            <article className="fintap-dark-card relative flex min-h-[150px] flex-col justify-center overflow-hidden rounded-[24px] px-7 py-10 min-[810px]:h-[172px] min-[810px]:px-10 min-[810px]:py-12">
              <h3 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.03em] text-white min-[810px]:text-[28px] min-[1200px]:text-[32px]">
                <span className="block">Close chats anytime</span>
                <span className="block text-white/30">
                  with full investor privacy
                </span>
              </h3>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
