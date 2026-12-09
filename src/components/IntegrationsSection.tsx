"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { SmoothReveal } from "./SmoothReveal";

interface OrbitFeature {
  id: string;
  title: string;
  description: string;
  icon: "free" | "speed" | "verified" | "shield" | "building" | "globe";
}

const ORBIT_FEATURES: OrbitFeature[] = [
  {
    id: "free",
    title: "100% free for investors",
    description: "Post unlimited buying requests and compare offers at zero cost.",
    icon: "free",
  },
  {
    id: "speed",
    title: "Offers within 1–3 hours",
    description: "Receive structured proposals across Dubai Marina, JVC, and Hills.",
    icon: "speed",
  },
  {
    id: "verified",
    title: "RERA verified agents",
    description: "Every agent is vetted for RERA records, response speed, and deals.",
    icon: "verified",
  },
  {
    id: "shield",
    title: "Zero cold calls or spam",
    description: "Chats stay private inside Duseat until you accept an offer first.",
    icon: "shield",
  },
  {
    id: "building",
    title: "Off-plan & ready deals",
    description: "Filter by budget, payment plan, ROI, and community — zero clutter.",
    icon: "building",
  },
  {
    id: "globe",
    title: "Built for global buyers",
    description: "Trusted by cross-border investors across 65+ countries worldwide.",
    icon: "globe",
  },
];

function PlandexDuotoneIcon({ kind }: { kind: OrbitFeature["icon"] }) {
  const cls = "h-[28px] w-[28px]";
  switch (kind) {
    case "free":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={cls} aria-hidden="true">
          <circle cx="14" cy="14" r="11" fill="#00C2CB" fillOpacity="0.18" />
          <path
            d="M14 7.5v13M17.2 10.4c0-1.3-1.4-2.2-3.2-2.2s-3.2.9-3.2 2.2c0 2.6 6.4 1.6 6.4 4.8 0 1.4-1.4 2.4-3.2 2.4s-3.2-1-3.2-2.4"
            stroke="#00B4BD"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "speed":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={cls} aria-hidden="true">
          <circle cx="14" cy="14" r="11" fill="#00C2CB" fillOpacity="0.18" />
          <path
            d="M15.2 6.8L8.8 15h5.2l-1.2 6.2L19.2 13H14l1.2-6.2z"
            fill="#00B4BD"
          />
        </svg>
      );
    case "verified":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={cls} aria-hidden="true">
          <rect
            x="4"
            y="5"
            width="16"
            height="16"
            rx="4.5"
            fill="#00C2CB"
            fillOpacity="0.22"
          />
          <rect x="8" y="7" width="16" height="16" rx="4.5" fill="#00B4BD" />
          <path
            d="M12.5 15.2l2.3 2.3 4.7-4.8"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={cls} aria-hidden="true">
          <path
            d="M14 4L22.5 7.4V13.8C22.5 19 18.8 22.9 14 24.5C9.2 22.9 5.5 19 5.5 13.8V7.4L14 4Z"
            fill="#00C2CB"
            fillOpacity="0.24"
          />
          <path
            d="M14 7.5L19.5 9.8V13.9C19.5 17.5 17.1 20.1 14 21.3C10.9 20.1 8.5 17.5 8.5 13.9V9.8L14 7.5Z"
            fill="#00B4BD"
          />
        </svg>
      );
    case "building":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={cls} aria-hidden="true">
          <rect
            x="5"
            y="5"
            width="18"
            height="18"
            rx="5"
            fill="#00C2CB"
            fillOpacity="0.22"
          />
          <path
            d="M10.5 10v8M14 8.5v11M17.5 11.5v6.5"
            stroke="#00B4BD"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "globe":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={cls} aria-hidden="true">
          <circle cx="14" cy="14" r="10.5" fill="#00C2CB" fillOpacity="0.22" />
          <circle cx="14" cy="14" r="6.5" fill="#00B4BD" />
          <path
            d="M7.8 14h12.4M14 7.5c2 2 2 11 0 13M14 7.5c-2 2-2 11 0 13"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

function PlandexOrbitCard({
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
      initial={{ opacity: 0.001, y: 24, scale: 0.97, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col rounded-[30px] border border-black/[0.03] bg-white p-[20px] text-left transition-colors duration-300 dark:border-white/[0.07] dark:bg-[#151519] ${className}`}
    >
      <PlandexDuotoneIcon kind={item.icon} />
      <h3 className="mt-4 text-[16px] font-semibold leading-[1.25] tracking-[-0.02em] text-black dark:text-white">
        {item.title}
      </h3>
      <p className="mt-1.5 text-[15px] font-medium leading-[1.4] tracking-[-0.03em] text-[#787878] dark:text-white/60">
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
    stiffness: 260,
    damping: 36,
    mass: 0.6,
  });

  // Plandex center phone gently rises from bottom as user scrolls through section
  const phoneY = useTransform(smoothProgress, [0, 0.55], [64, 0]);

  const [topLeft, topRight, midLeft, midRight, botLeft, botRight] =
    ORBIT_FEATURES;

  return (
    <section
      id="investors"
      ref={sectionRef}
      aria-label="Built for Global UAE Investors"
      className="relative z-10 w-full overflow-hidden bg-[#FAFAFA] pt-[84px] transition-colors duration-500 dark:bg-[#0E0E11] min-[1100px]:pt-[120px]"
    >
      <div className="mx-auto flex w-full max-w-[1160px] flex-col items-center px-5 min-[810px]:px-10">
        {/* Plandex Exact Header (Pill + Two-Tone H2) */}
        <SmoothReveal className="flex flex-col items-center text-center">
          <span className="inline-flex items-center justify-center rounded-full border border-black/[0.06] bg-white px-3 py-1 text-[13px] font-medium leading-[1.35] tracking-[-0.01em] text-[#787878] dark:border-white/10 dark:bg-[#151519] dark:text-white/70">
            Global Investors
          </span>
          <h2 className="mt-5 max-w-[420px] text-[32px] font-semibold leading-[1.2] tracking-[-0.02em] min-[810px]:text-[36px]">
            <span className="block text-black dark:text-white">Built for global</span>
            <span className="block text-[#787878] dark:text-white/50">UAE investors</span>
          </h2>
        </SmoothReveal>

        {/* Desktop Plandex Exact Semi-Circular Orbit Stage (1062px wide × 720px tall, matching Plandex x/y arch coordinates) */}
        <div className="relative mt-12 hidden h-[720px] w-full max-w-[1062px] min-[1100px]:block">
          {/* Top Pair (centered arch crown: left 185px, right 185px -> 127px gap) */}
          <PlandexOrbitCard
            item={topLeft}
            delay={0.04}
            className="absolute left-[185px] top-[0px] w-[280px]"
          />
          <PlandexOrbitCard
            item={topRight}
            delay={0.09}
            className="absolute right-[185px] top-[0px] w-[280px]"
          />

          {/* Middle Pair (flared outward to outer orbit: left 0px, right 0px -> 502px center clearance) */}
          <PlandexOrbitCard
            item={midLeft}
            delay={0.14}
            className="absolute left-[0px] top-[220px] w-[280px]"
          />
          <PlandexOrbitCard
            item={midRight}
            delay={0.18}
            className="absolute right-[0px] top-[220px] w-[280px]"
          />

          {/* Bottom Pair (tucked slightly inward: left 26px, right 26px) */}
          <PlandexOrbitCard
            item={botLeft}
            delay={0.22}
            className="absolute left-[26px] top-[474px] w-[280px]"
          />
          <PlandexOrbitCard
            item={botRight}
            delay={0.26}
            className="absolute right-[26px] top-[474px] w-[280px]"
          />

          {/* Center Rising Duseat Chat Phone (340px canvas = exact 284px visible iPhone bezel, flush with bottom edge) */}
          <motion.div
            style={{ y: phoneY }}
            className="absolute bottom-[-88px] left-1/2 w-[340px] -translate-x-1/2 will-change-transform"
          >
            <Image
              src="/images/duseat/screen-3.webp"
              alt="Duseat in-app chat with RERA verified agent and deal confirmation controls"
              width={1080}
              height={1920}
              sizes="340px"
              className="h-auto w-full select-none object-contain object-top"
            />
          </motion.div>
        </div>

        {/* Tablet & Mobile Clean Responsive Stack */}
        <div className="mt-10 flex w-full flex-col items-center gap-4 min-[1100px]:hidden">
          <div className="grid w-full max-w-[640px] grid-cols-1 gap-4 min-[640px]:grid-cols-2">
            {ORBIT_FEATURES.map((item, idx) => (
              <PlandexOrbitCard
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
              width={1080}
              height={1920}
              sizes="300px"
              className="h-auto w-full select-none object-contain object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
