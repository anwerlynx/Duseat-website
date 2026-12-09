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
}

const PLANDEX_HOW_IT_WORKS_CARDS: StepCardSpec[] = [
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
      "Duseat app screen showing 17 competing offers from RERA verified agents",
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
      "Duseat deal confirmation screen showing $4,000,000 agreed budget",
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
      {/* Plandex Reference Header (Exact Pill + Two-Tone Heading) */}
      <SmoothReveal className="flex flex-col items-center text-center">
        <span className="inline-flex items-center justify-center rounded-full border border-black/[0.06] bg-white px-3 py-1 text-[13px] font-medium leading-[1.35] tracking-[-0.01em] text-[#787878]">
          How It Works
        </span>

        <h2 className="mt-5 max-w-[520px] text-[32px] font-semibold leading-[1.2] tracking-[-0.03em] min-[810px]:text-[36px]">
          <span className="block text-black">How Duseat makes</span>
          <span className="block text-[#787878]">investing simple</span>
        </h2>
      </SmoothReveal>

      {/* Plandex Exact 2x2 Grid (960px container, 18px gap, 471x418px #FAFAFA cards, radius 30px) */}
      <div className="mt-10 grid w-full max-w-[960px] grid-cols-1 gap-[18px] min-[810px]:grid-cols-2">
        {PLANDEX_HOW_IT_WORKS_CARDS.map((card, index) => (
          <motion.article
            key={card.id}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              delay: (index % 2) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative flex h-[418px] w-full flex-col items-center overflow-hidden rounded-[30px] border border-black/[0.04] bg-[#FAFAFA]"
          >
            {/* Plandex Exact Text Block: 360px centered container, 40px padding so text left edge (96px) aligns with visible iPhone left edge (99px) */}
            <div className="flex w-full max-w-[360px] shrink-0 flex-col gap-[8px] px-[32px] pb-[24px] pt-[36px] text-left min-[810px]:px-[40px] min-[810px]:pb-[26px] min-[810px]:pt-[40px]">
              <h3 className="text-[18px] font-medium leading-[1.25] tracking-[-0.03em] text-black">
                {card.title}
              </h3>
              <p className="max-w-[280px] text-[16px] font-medium leading-[1.4] tracking-[-0.03em] text-[#787878]">
                {card.description}
              </p>
            </div>

            {/* Plandex Exact Phone Crop: 326px canvas (= exact 273px visible iPhone bezel), emerging flush from bottom edge */}
            <motion.div
              whileHover={{ y: -8 }}
              transition={PHONE_HOVER_SPRING}
              className="relative flex w-full flex-1 justify-center overflow-hidden"
            >
              <div className="w-[304px] shrink-0 min-[810px]:w-[326px]">
                <Image
                  src={card.screenSrc}
                  alt={card.screenAlt}
                  width={card.screenWidth}
                  height={card.screenHeight}
                  sizes="(min-width: 810px) 326px, 304px"
                  priority={index < 2}
                  className="h-auto w-full select-none object-contain object-top transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
                />
              </div>
            </motion.div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
