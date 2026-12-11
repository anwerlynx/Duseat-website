"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface DarkBentoSectionProps {
  /** When true (Dark Mode), lower bento flips to crisp neutral Light cards over #FAFAFA */
  inverted?: boolean;
}

export function DarkBentoSection({ inverted = false }: DarkBentoSectionProps) {
  const cardSurface = inverted ? "fintap-light-bento-card" : "fintap-dark-card";

  return (
    <section
      aria-label="Duseat Platform Highlights"
      className="relative mx-auto w-full max-w-[1120px] px-5 py-16 min-[810px]:px-10 min-[1200px]:py-24"
    >
      {/* Ambient Brand Cyan Halo (pure radial-gradient, 0 GPU blur cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[820px] w-[480px] -translate-x-1/2 -translate-y-1/2 min-[810px]:h-[1160px] min-[810px]:w-[1160px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0, 194, 203, 0.12) 0%, rgba(0, 194, 203, 0.04) 42%, rgba(0, 194, 203, 0) 72%)",
        }}
      />

      {/* FinTap Exact 1040px Bento Grid */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1040px] flex-col gap-6">
        {/* Card 1: Full-width 1040x500 Card + Right-Tilted Deal Confirmation Phone */}
        <article
          className={`${cardSurface} smooth-corner relative flex min-h-[540px] w-full flex-col justify-between overflow-hidden rounded-[24px] px-7 pt-10 transition-colors duration-300 min-[810px]:h-[500px] min-[810px]:min-h-0 min-[810px]:flex-row min-[810px]:items-center min-[810px]:px-16 min-[810px]:pt-0`}
        >
          <div className="relative z-10 max-w-[430px]">
            <h3
              className={`text-[40px] font-semibold leading-[1.1] tracking-[-0.03em] min-[810px]:text-[52px] min-[1200px]:text-[60px] ${
                inverted ? "text-[#111113]" : "text-white"
              }`}
            >
              100%{" "}
              <span className={inverted ? "text-black/30" : "text-white/30"}>
                free
              </span>{" "}
              for{" "}
              <span className={inverted ? "text-black/30" : "text-white/30"}>
                property
              </span>{" "}
              investors
            </h3>
          </div>

          {/* FinTap-exact +14deg Clockwise Angled Real Duseat App Phone (Deal Confirmation) */}
          <motion.div
            initial={{ opacity: 0, y: 36, rotate: 16 }}
            whileInView={{ opacity: 1, y: 0, rotate: 14 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto mt-10 w-[285px] shrink-0 will-change-transform min-[810px]:absolute min-[810px]:right-[48px] min-[810px]:top-[24px] min-[810px]:mx-0 min-[810px]:mt-0 min-[810px]:w-[386px]"
          >
            <Image
              src="/images/duseat/screen-2.webp"
              alt="Duseat app showing final agreed $5,000,000 deal confirmation with zero investor fees"
              width={1080}
              height={1920}
              sizes="(min-width: 810px) 386px, 285px"
              className={`h-auto w-full select-none object-contain ${
                inverted
                  ? "drop-shadow-[0_24px_46px_rgba(0,0,0,0.14)]"
                  : "drop-shadow-[0_32px_60px_rgba(0,0,0,0.68)]"
              }`}
            />
          </motion.div>

          {/* Subtle Bottom Scrim Melting Phone Into Card Edge */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[76px] bg-gradient-to-t to-transparent ${
              inverted ? "from-[#FAFAFA]/92" : "from-[#09090B]/88"
            }`}
          />
        </article>

        {/* Bottom 2-Column Row (508px + 508px, 24px gap) */}
        <div className="grid grid-cols-1 gap-6 min-[810px]:grid-cols-2">
          {/* Card 2 (508x564): Authentic Duseat App Offers (17) Sheet Showcase */}
          <article
            className={`${cardSurface} smooth-corner group relative flex flex-col justify-between overflow-hidden rounded-[24px] px-7 pb-0 pt-10 transition-colors duration-300 min-[810px]:h-[564px] min-[810px]:px-12 min-[810px]:pt-12`}
          >
            <p
              className={`relative z-20 text-[20px] font-semibold leading-[1.24] tracking-[-0.03em] min-[810px]:text-[23px] ${
                inverted ? "text-black/38" : "text-white/32"
              }`}
            >
              <span className={inverted ? "text-[#111113]" : "text-white"}>
                Verified offers in 1–3 hours.
              </span>{" "}
              Post your budget, Dubai area, payment plan, and ROI goals once —
              RERA-verified agents compete with structured proposals.
            </p>

            {/* Real Duseat Offers (17) App UI rising cleanly from bottom of Card 2 with true alpha edge mask */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              style={{
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 16%, black 92%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 16%, black 92%, transparent 100%)",
              }}
              className="relative mx-auto mt-7 h-[338px] w-[290px] overflow-hidden will-change-transform transition-transform duration-500 ease-out group-hover:-translate-y-1.5 min-[810px]:mt-5 min-[810px]:h-[354px] min-[810px]:w-[324px]"
            >
              <Image
                src="/images/duseat/screen-4.webp"
                alt="Real Duseat app Offers (17) sheet showing RERA verified agent proposal, property photos, brochure PDF, and Accept Offer button"
                width={1080}
                height={1920}
                sizes="(min-width: 810px) 324px, 290px"
                className={`-mt-[185px] h-auto w-full select-none object-contain min-[810px]:-mt-[212px] ${
                  inverted
                    ? "drop-shadow-[0_18px_36px_rgba(0,0,0,0.12)]"
                    : "drop-shadow-[0_24px_48px_rgba(0,0,0,0.62)]"
                }`}
              />
            </motion.div>
          </article>

          {/* Right Stacked Column: Card 3 (368px) + Card 4 (172px) */}
          <div className="flex flex-col gap-6">
            {/* Card 3: Solid Brand Teal Card (#00C2CB) */}
            <article className="smooth-corner relative flex min-h-[260px] flex-col justify-center overflow-hidden rounded-[24px] bg-[#00C2CB] px-7 py-10 shadow-[0_14px_34px_rgba(0,194,203,0.22)] min-[810px]:h-[368px] min-[810px]:px-14">
              <h3 className="max-w-[390px] text-[36px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#030A36]/75 min-[810px]:text-[44px] min-[1200px]:text-[50px]">
                Designed for{" "}
                <span className="text-[#030A36]">smart control</span> of your UAE
                deals.
              </h3>
            </article>

            {/* Card 4: Close Chats Anytime */}
            <article
              className={`${cardSurface} smooth-corner relative flex min-h-[150px] flex-col justify-center overflow-hidden rounded-[24px] px-7 py-10 transition-colors duration-300 min-[810px]:h-[172px] min-[810px]:px-10 min-[810px]:py-12`}
            >
              <h3
                className={`text-[22px] font-semibold leading-[1.2] tracking-[-0.03em] min-[810px]:text-[28px] min-[1200px]:text-[32px] ${
                  inverted ? "text-[#111113]" : "text-white"
                }`}
              >
                <span className="block">Close chats anytime</span>
                <span
                  className={`block ${
                    inverted ? "text-[#595D63]" : "text-white/65"
                  }`}
                >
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
