"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { DUSEAT_ADVANTAGES, type AdvantageItem } from "@/data/content";
import { SmoothReveal } from "./SmoothReveal";

const HOVER_SPRING = {
  type: "spring" as const,
  stiffness: 450,
  damping: 42,
  mass: 0.9,
};

function PlandexFeatureIcon({ kind }: { kind: AdvantageItem["icon"] }) {
  const cls = "h-[20px] w-[20px] text-[#0888FF]";
  switch (kind) {
    case "free":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "verified":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "speed":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "building":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "globe":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
          <path
            d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

function OrbitCard({
  item,
  delay,
}: {
  item: AdvantageItem;
  delay: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: HOVER_SPRING }}
      className="flex flex-col rounded-[22px] border border-black/[0.04] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.035)]"
    >
      <div className="flex h-[38px] w-[38px] items-center justify-center rounded-[12px] bg-[#0888FF]/[0.1]">
        <PlandexFeatureIcon kind={item.icon} />
      </div>
      <h3 className="mt-4 text-[17px] font-semibold leading-[1.25] tracking-[-0.02em] text-black">
        {item.name}
      </h3>
      <p className="mt-2 text-[14px] font-medium leading-[1.5] tracking-[-0.015em] text-[#787878]">
        {item.description}
      </p>
    </motion.article>
  );
}

export function IntegrationsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 38,
    mass: 0.6,
  });

  // Plandex center phone gently glides upward on scroll
  const phoneY = useTransform(smoothProgress, [0, 0.55], [70, 0]);

  const topLeft = DUSEAT_ADVANTAGES[0];
  const topRight = DUSEAT_ADVANTAGES[2];
  const midLeft = DUSEAT_ADVANTAGES[1];
  const botLeft = DUSEAT_ADVANTAGES[4];
  const midRight = DUSEAT_ADVANTAGES[3];
  const botRight = DUSEAT_ADVANTAGES[5];

  return (
    <section
      id="investors"
      ref={sectionRef}
      aria-label="Built for Global UAE Investors"
      className="relative z-10 w-full overflow-hidden bg-[#F7F9FB] pt-20 min-[810px]:pt-28"
    >
      <div className="mx-auto flex w-full max-w-[1160px] flex-col items-center px-5 min-[810px]:px-10">
        {/* Plandex Pill + Two-Tone Heading */}
        <SmoothReveal className="flex flex-col items-center text-center">
          <span className="inline-flex rounded-full border border-black/[0.08] bg-white px-4 py-1 text-[13px] font-medium tracking-[-0.01em] text-[#787878]">
            Global Investors
          </span>
          <h2 className="mt-4 text-[34px] font-semibold leading-[1.18] tracking-[-0.04em] min-[810px]:text-[42px] min-[1200px]:text-[46px]">
            <span className="block text-black">Built for global</span>
            <span className="block text-[#787878]">UAE investors</span>
          </h2>
        </SmoothReveal>

        {/* Plandex Radial Architecture: 2 Top Cards + Left Stack / Center Rising Duseat Phone / Right Stack */}
        <div className="mt-12 w-full min-[1024px]:mt-14">
          {/* Top Pair Centered Above Phone (Desktop) */}
          <div className="mx-auto grid max-w-[660px] grid-cols-1 gap-5 min-[700px]:grid-cols-2 min-[1024px]:gap-7">
            <OrbitCard item={topLeft} delay={0.04} />
            <OrbitCard item={topRight} delay={0.1} />
          </div>

          {/* Middle & Bottom Orbiting the Centered Real Duseat Chat Phone */}
          <div className="mt-6 grid grid-cols-1 items-end gap-6 min-[1024px]:mt-8 min-[1024px]:grid-cols-[1fr_320px_1fr] min-[1024px]:gap-8">
            {/* Left Stack */}
            <div className="flex flex-col gap-6 min-[1024px]:pb-14">
              <OrbitCard item={midLeft} delay={0.14} />
              <OrbitCard item={botLeft} delay={0.2} />
            </div>

            {/* Center Rising Real Duseat Chat Phone (Plandex Centerpiece) */}
            <motion.div
              style={{ y: phoneY }}
              className="relative mx-auto flex w-[270px] justify-center pt-2 will-change-transform min-[1024px]:-mb-10 min-[1024px]:w-[310px]"
            >
              <Image
                src="/images/duseat/screen-3.png"
                alt="Duseat in-app chat with RERA verified agent and deal confirmation controls"
                width={1080}
                height={1920}
                sizes="(min-width: 1024px) 310px, 270px"
                className="h-auto w-full select-none object-contain object-top drop-shadow-[0_20px_38px_rgba(6,17,60,0.12)]"
              />
            </motion.div>

            {/* Right Stack */}
            <div className="flex flex-col gap-6 pb-12 min-[1024px]:pb-14">
              <OrbitCard item={midRight} delay={0.16} />
              <OrbitCard item={botRight} delay={0.22} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
