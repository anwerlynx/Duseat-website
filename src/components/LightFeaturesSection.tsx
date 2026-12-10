"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { SmoothReveal } from "./SmoothReveal";

interface ControlFeatureRow {
  id: string;
  heading: string;
  body: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  /** Exact framing inside the 400x400px rounded-[40px] Plandex sky square */
  frameWidthClass: string;
  offsetClass: string;
}

const PLANDEX_CONTROL_ROWS: ControlFeatureRow[] = [
  {
    id: "new-launch",
    heading: "Explore upcoming UAE off-plan launches",
    body: "Discover curated Emaar, DAMAC, Nakheel, and Dubai waterfront launches directly inside Duseat Club. Connect with RERA-verified agents who understand your goals — never random listings.",
    imageSrc: "/images/duseat/club-new-launch.webp",
    imageAlt: "Duseat Club New Launch screen showcasing Emaar Properties waterfront release",
    imageWidth: 459,
    imageHeight: 996,
    frameWidthClass: "w-[228px] min-[810px]:w-[244px]",
    offsetClass: "pt-[22px]",
  },
  {
    id: "road-show",
    heading: "Discover and attend verified roadshows",
    body: "Developers and top UAE brokerages announce upcoming roadshows directly to a targeted global investor community so you can discover, RSVP, and attend verified investment events worldwide.",
    imageSrc: "/images/duseat/club-road-show.webp",
    imageAlt: "Duseat Club Road Shows screen featuring verified developer investment events",
    imageWidth: 459,
    imageHeight: 996,
    frameWidthClass: "w-[236px] min-[810px]:w-[252px]",
    offsetClass: "pt-[22px]",
  },
  {
    id: "market-insights",
    heading: "Stay ahead of Dubai property trends",
    body: "Explore interactive community maps across Dubai Hills, Business Bay, Dubai Marina, and JVC with real pricing trends, handover milestones, and yield benchmarks before you submit your request.",
    imageSrc: "/images/duseat/club-market-insights.webp",
    imageAlt: "Duseat Club interactive Dubai Hills map showing nearby verified projects",
    imageWidth: 459,
    imageHeight: 996,
    frameWidthClass: "w-[220px] min-[810px]:w-[230px]",
    offsetClass: "pt-[22px]",
  },
  {
    id: "agent-collab",
    heading: "Private agent-to-agent deal matching",
    body: "A verified private community inside Duseat Club where RERA-licensed UAE real estate agents share unmet investor requests, match exclusive inventory, and close high-value deals together.",
    imageSrc: "/images/duseat/club-agent-collab.webp",
    imageAlt: "Duseat Club Agent-to-Agent private feed with RERA verified agents",
    imageWidth: 459,
    imageHeight: 996,
    frameWidthClass: "w-[224px] min-[810px]:w-[236px]",
    offsetClass: "pt-[22px]",
  },
];

function DesktopParallaxScreen({
  row,
  rowRef,
}: {
  row: ControlFeatureRow;
  rowRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 38,
    mass: 0.6,
  });

  const screenY = useTransform(smoothProgress, [0, 1], [14, -14]);

  return (
    <motion.div
      style={{ y: screenY }}
      className={`relative z-10 shrink-0 will-change-transform ${row.frameWidthClass} ${row.offsetClass}`}
    >
      <Image
        src={row.imageSrc}
        alt={row.imageAlt}
        width={row.imageWidth}
        height={row.imageHeight}
        sizes="(min-width: 810px) 258px, 244px"
        className="h-auto w-full select-none object-contain drop-shadow-[0_18px_36px_rgba(0,130,138,0.18)] dark:drop-shadow-[0_24px_44px_rgba(0,0,0,0.65)]"
      />
    </motion.div>
  );
}

function PlandexControlRow({
  row,
  index,
  isDesktop,
}: {
  row: ControlFeatureRow;
  index: number;
  isDesktop: boolean;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const imageOnLeft = index % 2 === 0;

  return (
    <div
      ref={rowRef}
      className="flex w-full flex-col items-center justify-center gap-10 min-[900px]:flex-row min-[900px]:gap-[80px]"
    >
      {/* Plandex Exact 400x400px Rounded-[40px] Luminous Sky Visual Square */}
      <motion.div
        initial={{ opacity: 0.001, y: 22, scale: 0.99 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className={`relative flex h-[350px] w-full max-w-[400px] shrink-0 items-start justify-center overflow-hidden rounded-[36px] bg-[linear-gradient(155deg,#E2FAFB_0%,#A9EFF2_48%,#54DCE2_100%)] dark:bg-[linear-gradient(155deg,#0D262B_0%,#09181D_52%,#061015_100%)] dark:ring-1 dark:ring-[#01CCD2]/20 min-[810px]:h-[400px] min-[810px]:w-[400px] min-[810px]:rounded-[40px] ${
          imageOnLeft ? "min-[900px]:order-1" : "min-[900px]:order-2"
        }`}
      >
        {/* Pure Smooth Atmospheric Radial Blooms (0 CSS filter:blur() texture cost) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 dark:hidden"
          style={{
            background:
              "radial-gradient(circle at 12% 10%, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0) 48%), radial-gradient(circle at 86% 42%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 46%), radial-gradient(circle at 18% 92%, rgba(0,194,203,0.34) 0%, rgba(0,194,203,0) 52%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden dark:block"
          style={{
            background:
              "radial-gradient(circle at 14% 12%, rgba(1,204,210,0.18) 0%, rgba(1,204,210,0) 50%), radial-gradient(circle at 84% 48%, rgba(3,10,54,0.45) 0%, rgba(3,10,54,0) 55%), radial-gradient(circle at 20% 90%, rgba(1,204,210,0.14) 0%, rgba(1,204,210,0) 52%)",
          }}
        />

        {/* Real Duseat Club Screen — Static & Crisp on Mobile, Gentle Parallax on Desktop */}
        {isDesktop ? (
          <DesktopParallaxScreen row={row} rowRef={rowRef} />
        ) : (
          <div className={`relative z-10 shrink-0 ${row.frameWidthClass} ${row.offsetClass}`}>
            <Image
              src={row.imageSrc}
              alt={row.imageAlt}
              width={row.imageWidth}
              height={row.imageHeight}
              sizes="(min-width: 810px) 258px, 244px"
              className="h-auto w-full select-none object-contain drop-shadow-[0_18px_36px_rgba(0,130,138,0.18)] dark:drop-shadow-[0_24px_44px_rgba(0,0,0,0.65)]"
            />
          </div>
        )}
      </motion.div>

      {/* Plandex Exact 360px Editorial Copy Column (Zero Tags, Zero Eyebrows, 16px Gap) */}
      <motion.div
        initial={{ opacity: 0.001, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        className={`flex w-full max-w-[360px] shrink-0 flex-col gap-[16px] text-left ${
          imageOnLeft ? "min-[900px]:order-2" : "min-[900px]:order-1"
        }`}
      >
        <h3 className="text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-black dark:text-white min-[810px]:text-[26px]">
          {row.heading}
        </h3>
        <p className="text-[16px] font-medium leading-[1.4] tracking-[-0.03em] text-[#595959] dark:text-white/60">
          {row.body}
        </p>
      </motion.div>
    </div>
  );
}

export function LightFeaturesSection() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px) and (pointer: fine)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <section
      id="features"
      aria-label="Duseat Club Features"
      className="relative z-10 mx-auto flex w-full max-w-[1120px] flex-col items-center px-5 py-[84px] min-[810px]:px-10 min-[810px]:py-[100px]"
    >
      {/* Plandex Exact Header (Pill + Two-Tone H2) */}
      <SmoothReveal className="flex flex-col items-center text-center">
        <span className="inline-flex items-center justify-center rounded-full border border-black/[0.06] bg-white px-3 py-1 text-[13px] font-medium leading-[1.35] tracking-[-0.01em] text-[#595959] dark:border-white/10 dark:bg-[#16161A] dark:text-white/70">
          Duseat Club
        </span>
        <h2 className="mt-5 text-[32px] font-semibold leading-[1.2] tracking-[-0.03em] min-[810px]:text-[36px]">
          <span className="block text-black dark:text-white">Put the power</span>
          <span className="block text-[#595959] dark:text-white/50">in your hands</span>
        </h2>
      </SmoothReveal>

      {/* Plandex Exact Alternating Rows (840px row width, 120px vertical gap) */}
      <div className="mt-14 flex w-full flex-col gap-16 min-[900px]:mt-16 min-[900px]:gap-[120px]">
        {PLANDEX_CONTROL_ROWS.map((row, index) => (
          <PlandexControlRow key={row.id} row={row} index={index} isDesktop={isDesktop} />
        ))}
      </div>
    </section>
  );
}
