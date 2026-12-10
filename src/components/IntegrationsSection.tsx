"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { SmoothReveal } from "./SmoothReveal";
import { DUSEAT_LINKS } from "@/data/content";

interface OrbitFeature {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: "free" | "speed" | "verified" | "shield" | "building" | "globe";
}

const ORBIT_FEATURES: OrbitFeature[] = [
  {
    id: "free",
    number: "01",
    title: "100% free for investors",
    description: "Post unlimited buying requests and compare offers at zero cost.",
    icon: "free",
  },
  {
    id: "speed",
    number: "02",
    title: "Offers within 1–3 hours",
    description: "Receive structured proposals across Dubai Marina, JVC, and Hills.",
    icon: "speed",
  },
  {
    id: "verified",
    number: "03",
    title: "RERA verified agents",
    description: "Every agent is vetted for RERA records, response speed, and deals.",
    icon: "verified",
  },
  {
    id: "shield",
    number: "04",
    title: "Zero cold calls or spam",
    description: "Chats stay private inside Duseat until you accept an offer first.",
    icon: "shield",
  },
  {
    id: "building",
    number: "05",
    title: "Off-plan & ready deals",
    description: "Filter by budget, payment plan, ROI, and community — zero clutter.",
    icon: "building",
  },
  {
    id: "globe",
    number: "06",
    title: "Built for global buyers",
    description: "Trusted by cross-border investors across 65+ countries worldwide.",
    icon: "globe",
  },
];

function UnifiedOrbitIcon({ kind }: { kind: OrbitFeature["icon"] }) {
  const cls = "h-[18px] w-[18px]";
  switch (kind) {
    case "free":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M12 4v16M15.5 7.8c0-1.4-1.5-2.3-3.5-2.3s-3.5.9-3.5 2.3c0 2.7 7 1.7 7 4.9 0 1.5-1.5 2.5-3.5 2.5s-3.5-1-3.5-2.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "speed":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M13 3L5.5 13.5H12L11 21L18.5 10.5H12L13 3Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "verified":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M4 7h16M4 12h10M4 17h7M17 15l2 2 4-4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M12 3L4 7v5c0 5.25 3.4 9.74 8 11 4.6-1.26 8-5.75 8-11V7l-8-4z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 12l2 2 4-4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "building":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M3 21h18M5 21V7l7-4 7 4v14M9 11h2m2 0h2M9 15h2m2 0h2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "globe":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

function OrbitFeatureCard({
  item,
  delay = 0,
  className = "",
}: {
  item: OrbitFeature;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0.001, y: 18, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`group flex flex-col justify-between rounded-[14px] border border-black/[0.06] bg-white p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00C2CB]/45 hover:shadow-[0_10px_28px_rgba(0,0,0,0.04)] dark:border-white/[0.08] dark:bg-[#121215] dark:hover:border-[#00C2CB]/35 ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#F4F5F7] text-[#00A8B0] transition-colors group-hover:bg-[#00C2CB]/12 dark:bg-[#1A1A20] dark:text-[#01CCD2] dark:group-hover:bg-[#00C2CB]/15">
          <UnifiedOrbitIcon kind={item.icon} />
        </span>
        <span className="text-[12px] font-semibold tabular-nums tracking-[0.04em] text-[#5E6470] dark:text-white/50">
          {item.number}
        </span>
      </div>

      <div className="mt-4">
        <h3 className="text-[16.5px] font-semibold leading-[1.26] tracking-[-0.025em] text-[#111111] dark:text-white">
          {item.title}
        </h3>
        <p className="mt-1.5 text-[14px] font-normal leading-[1.52] tracking-[-0.01em] text-[#52525B] dark:text-white/60">
          {item.description}
        </p>
      </div>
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
    stiffness: 260,
    damping: 36,
    mass: 0.6,
  });

  // Center phone gently rises from bottom as user scrolls through section
  const phoneY = useTransform(smoothProgress, [0, 0.55], [64, 0]);

  const [topLeft, topRight, midLeft, midRight, botLeft, botRight] =
    ORBIT_FEATURES;

  return (
    <section
      id="investors"
      ref={sectionRef}
      aria-label="Built for Global UAE Investors"
      className="relative z-10 w-full overflow-hidden bg-[#FCFCFC] pt-[84px] transition-colors duration-500 dark:bg-[#09090B] min-[1100px]:pt-[116px]"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center px-5 min-[810px]:px-10">
        {/* Unified Editorial Header */}
        <SmoothReveal className="flex flex-col items-center text-center">
          <span className="inline-flex items-center justify-center rounded-[8px] border border-black/[0.06] bg-white px-3 py-1 text-[12.5px] font-medium leading-[1.35] tracking-[-0.01em] text-[#52525B] dark:border-white/[0.08] dark:bg-[#121215] dark:text-white/70">
            Global Investors
          </span>
          <h2 className="mt-4 max-w-[460px] text-[32px] font-semibold leading-[1.12] tracking-[-0.035em] min-[810px]:text-[40px]">
            <span className="block text-[#111111] dark:text-white">
              Built for global
            </span>
            <span className="block text-[#71717A] dark:text-white/45">
              UAE investors
            </span>
          </h2>
          <Link
            href={DUSEAT_LINKS.globalInvestor}
            className="mt-3 inline-flex min-h-[32px] items-center gap-1.5 py-1.5 text-[13.5px] font-semibold text-[#006B73] transition-colors hover:underline dark:text-[#01CCD2]"
          >
            <span>Explore 65+ Country Guides</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </SmoothReveal>

        {/* Desktop Semi-Circular Orbit Stage (1062px wide × 720px tall) */}
        <div className="relative mt-12 hidden h-[720px] w-full max-w-[1062px] min-[1100px]:block">
          {/* Top Pair */}
          <OrbitFeatureCard
            item={topLeft}
            delay={0.04}
            className="absolute left-[185px] top-[0px] w-[280px]"
          />
          <OrbitFeatureCard
            item={topRight}
            delay={0.08}
            className="absolute right-[185px] top-[0px] w-[280px]"
          />

          {/* Middle Pair */}
          <OrbitFeatureCard
            item={midLeft}
            delay={0.12}
            className="absolute left-[0px] top-[224px] w-[280px]"
          />
          <OrbitFeatureCard
            item={midRight}
            delay={0.16}
            className="absolute right-[0px] top-[224px] w-[280px]"
          />

          {/* Bottom Pair */}
          <OrbitFeatureCard
            item={botLeft}
            delay={0.2}
            className="absolute left-[26px] top-[474px] w-[280px]"
          />
          <OrbitFeatureCard
            item={botRight}
            delay={0.24}
            className="absolute right-[26px] top-[474px] w-[280px]"
          />

          {/* Center Rising Duseat Chat Phone */}
          <motion.div
            style={{ y: phoneY }}
            className="absolute bottom-[-88px] left-1/2 w-[340px] -translate-x-1/2 will-change-transform"
          >
            <Image
              src="/images/duseat/screen-3.webp"
              alt="Duseat in-app chat with RERA verified agent and deal confirmation controls"
              width={800}
              height={1422}
              unoptimized
              className="h-auto w-full select-none object-contain object-top"
            />
          </motion.div>
        </div>

        {/* Tablet & Mobile Clean Responsive Stack */}
        <div className="mt-10 flex w-full flex-col items-center gap-4 min-[1100px]:hidden">
          <div className="grid w-full max-w-[680px] grid-cols-1 gap-[12px] min-[640px]:grid-cols-2">
            {ORBIT_FEATURES.map((item, idx) => (
              <OrbitFeatureCard
                key={item.id}
                item={item}
                delay={idx * 0.04}
                className="w-full"
              />
            ))}
          </div>

          <div className="mt-6 -mb-14 w-[300px]">
            <Image
              src="/images/duseat/screen-3.webp"
              alt="Duseat in-app chat with RERA verified agent and deal confirmation controls"
              width={800}
              height={1422}
              unoptimized
              className="h-auto w-full select-none object-contain object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
