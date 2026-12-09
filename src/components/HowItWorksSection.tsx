"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SmoothReveal } from "./SmoothReveal";

interface StepCardSpec {
  id: string;
  title: string;
  description: string;
  screenSrc: string;
  screenWidth: number;
  screenHeight: number;
  screenAlt: string;
  /**
   * "bottom": Text on top, top half of iPhone emerging from bottom edge (faded at bottom).
   * "top": Bottom half of iPhone hanging from top edge (faded at top), text on bottom.
   * Alternating bottom/top pairs consecutive cards into one continuous iPhone on mobile
   * while exposing the most informative half of each Duseat screen.
   */
  phoneAt: "bottom" | "top";
}

const HOW_IT_WORKS_CARDS: StepCardSpec[] = [
  {
    id: "post-request",
    title: "Post Your Request",
    description:
      "Set your budget, Dubai communities, and investment goals in a minute.",
    screenSrc: "/images/duseat/screen-5.png",
    screenWidth: 1080,
    screenHeight: 1920,
    screenAlt:
      "Duseat app screen asking whether you are buying for living or investment",
    phoneAt: "bottom",
  },
  {
    id: "tailored-offers",
    title: "Verified Agents Compete",
    description:
      "Receive tailored offers with ROI and payment plans within 1–3 hours.",
    screenSrc: "/images/duseat/screen-4.png",
    screenWidth: 1080,
    screenHeight: 1920,
    screenAlt:
      "Duseat app screen showing 17 competing offers from RERA verified agents with Accept Offer controls",
    phoneAt: "top",
  },
  {
    id: "compare-chat",
    title: "Private In-App Chat",
    description:
      "Compare proposals without cold calls — agents cannot reach you first.",
    screenSrc: "/images/duseat/screen-3.png",
    screenWidth: 1080,
    screenHeight: 1920,
    screenAlt:
      "Duseat in-app chat with RERA verified agent and deal confirmation controls",
    phoneAt: "bottom",
  },
  {
    id: "confirm-track",
    title: "Confirm Your Deal",
    description:
      "Lock in your agreed budget inside Duseat and rate your agent.",
    screenSrc: "/images/duseat/screen-1.png",
    screenWidth: 1080,
    screenHeight: 1920,
    screenAlt:
      "Duseat deal confirmation summary with investor and agent match, rating stars, and request details",
    phoneAt: "top",
  },
];

const PHONE_HOVER_SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 32,
  mass: 0.9,
};

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-label="How Duseat Makes Investing Simple"
      className="relative z-10 mx-auto flex w-full max-w-[1040px] flex-col items-center px-5 py-[84px] min-[810px]:px-10 min-[810px]:py-[100px]"
    >
      {/* Reference Header (Pill + Two-Tone Heading) */}
      <SmoothReveal className="flex flex-col items-center text-center">
        <span className="inline-flex items-center justify-center rounded-full border border-black/[0.06] bg-white px-3 py-1 text-[13px] font-medium leading-[1.35] tracking-[-0.01em] text-[#787878] dark:border-white/10 dark:bg-[#111624] dark:text-white/70">
          How It Works
        </span>

        <h2 className="mt-5 max-w-[520px] text-[32px] font-semibold leading-[1.2] tracking-[-0.03em] min-[810px]:text-[36px]">
          <span className="block text-black dark:text-white">How Duseat makes</span>
          <span className="block text-[#787878] dark:text-white/50">investing simple</span>
        </h2>
      </SmoothReveal>

      {/* 2x2 Bento Grid (960px container, 18px gap, alternating top/bottom split-phone cards) */}
      <div className="mt-10 grid w-full max-w-[960px] grid-cols-1 gap-[18px] min-[810px]:grid-cols-2">
        {HOW_IT_WORKS_CARDS.map((card, index) => {
          const isPhoneTop = card.phoneAt === "top";

          const textBlock = (
            <div
              className={`flex w-full max-w-[360px] shrink-0 flex-col gap-[8px] px-[32px] text-left min-[810px]:px-[40px] ${
                isPhoneTop
                  ? "pb-[34px] pt-[18px] min-[810px]:pb-[38px] min-[810px]:pt-[20px]"
                  : "pb-[20px] pt-[34px] min-[810px]:pb-[22px] min-[810px]:pt-[38px]"
              }`}
            >
              <h3 className="text-[18px] font-medium leading-[1.25] tracking-[-0.03em] text-black dark:text-white">
                {card.title}
              </h3>
              <p className="max-w-[280px] text-[16px] font-medium leading-[1.4] tracking-[-0.03em] text-[#787878] dark:text-white/55">
                {card.description}
              </p>
            </div>
          );

          const phoneStage = (
            <div
              className={`relative flex w-full flex-1 justify-center overflow-hidden ${
                isPhoneTop ? "items-end" : "items-start"
              }`}
            >
              <motion.div
                whileHover={{ y: isPhoneTop ? 6 : -6 }}
                transition={PHONE_HOVER_SPRING}
                className="w-[304px] shrink-0 min-[810px]:w-[326px]"
              >
                <Image
                  src={card.screenSrc}
                  alt={card.screenAlt}
                  width={card.screenWidth}
                  height={card.screenHeight}
                  sizes="(min-width: 810px) 326px, 304px"
                  priority={index < 2}
                  className={`h-auto w-full select-none object-contain transition-transform duration-500 ease-out ${
                    isPhoneTop
                      ? "object-bottom group-hover:translate-y-1.5"
                      : "object-top group-hover:-translate-y-1.5"
                  }`}
                />
              </motion.div>

              {/* Soft fade anchored flush to the cropped edge matching active card surface */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 h-[40px] ${
                  isPhoneTop
                    ? "top-0 bg-gradient-to-b from-[#FAFAFA] via-[#FAFAFA]/55 to-transparent dark:from-[#0E1320] dark:via-[#0E1320]/65"
                    : "bottom-0 bg-gradient-to-t from-[#FAFAFA] via-[#FAFAFA]/55 to-transparent dark:from-[#0E1320] dark:via-[#0E1320]/65"
                }`}
              />
            </div>
          );

          return (
            <motion.article
              key={card.id}
              initial={{ opacity: 0.001, y: 28, scale: 0.985, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{
                duration: 0.85,
                delay: (index % 2) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex h-[448px] w-full flex-col items-center overflow-hidden rounded-[30px] border border-black/[0.04] bg-[#FAFAFA] transition-colors duration-300 dark:border-white/[0.07] dark:bg-[#0E1320] min-[810px]:h-[462px]"
            >
              {isPhoneTop ? (
                <>
                  {phoneStage}
                  {textBlock}
                </>
              ) : (
                <>
                  {textBlock}
                  {phoneStage}
                </>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
