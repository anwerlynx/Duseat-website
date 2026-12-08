"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  LIGHT_FEATURE_CARDS,
  type LightFeatureCardData,
} from "@/data/content";
import { SmoothReveal } from "./SmoothReveal";

const ROW_METADATA: Record<
  LightFeatureCardData["id"],
  {
    eyebrow: string;
    heading: string;
    body: string;
    chipTitle: string;
    chipDetail: string;
  }
> = {
  "new-launch": {
    eyebrow: "COMING SOON • OFF-PLAN",
    heading: "Explore upcoming UAE off-plan launches with clarity",
    body: "Discover curated Emaar, DAMAC, Nakheel, and Dubai waterfront launches directly inside Duseat Club. Connect with RERA-verified agents who understand your investment goals — never random listings.",
    chipTitle: "Emaar Beachfront",
    chipDetail: "Handover Q2 2026 • From 1.6M AED",
  },
  "road-show": {
    eyebrow: "COMING SOON • EVENTS",
    heading: "Discover and register for verified investment roadshows",
    body: "Developers and top UAE brokerages announce upcoming roadshows directly to a targeted global investor community so you can discover, RSVP, and attend verified investment events across the UAE and abroad.",
    chipTitle: "Verified Roadshows",
    chipDetail: "Dubai • London • Riyadh • Karachi",
  },
  "market-insights": {
    eyebrow: "COMING SOON • INTELLIGENCE",
    heading: "Stay ahead of Dubai property trends and high-ROI zones",
    body: "Explore interactive community maps across Dubai Hills, Business Bay, Dubai Marina, and JVC with real pricing trends, handover milestones, and yield benchmarks before you submit your offer request.",
    chipTitle: "Dubai Hills Map",
    chipDetail: "15+ Verified Projects Nearby",
  },
  "agent-collab": {
    eyebrow: "COMING SOON • AGENT NETWORK",
    heading: "Private agent-to-agent collaboration on real buyer demand",
    body: "A verified private community where RERA-licensed UAE real estate agents share unmet investor requests, match exclusive inventory, and close high-value deals together seamlessly.",
    chipTitle: "RERA Verified Network",
    chipDetail: "Direct Agent-to-Agent Matching",
  },
};

function PlandexControlRow({
  card,
  index,
}: {
  card: LightFeatureCardData;
  index: number;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const meta = ROW_METADATA[card.id];
  const imageOnLeft = index % 2 === 0;

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 40,
    mass: 0.6,
  });

  const phoneParallaxY = useTransform(smoothProgress, [0, 1], [28, -22]);
  const chipParallaxY = useTransform(smoothProgress, [0, 1], [16, -28]);

  return (
    <div
      ref={rowRef}
      className="grid grid-cols-1 items-center gap-10 min-[900px]:grid-cols-2 min-[900px]:gap-16"
    >
      {/* Plandex Sky-Blue Gradient Visual Canvas Card */}
      <motion.div
        initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`relative flex h-[440px] w-full items-center justify-center overflow-hidden rounded-[32px] p-6 min-[810px]:h-[480px] ${
          imageOnLeft ? "min-[900px]:order-1" : "min-[900px]:order-2"
        }`}
        style={{
          background:
            "linear-gradient(155deg, #DDF2FF 0%, #A9DCFF 48%, #77C6FF 100%)",
        }}
      >
        {/* Soft Cloud Glow Sheen (Plandex Aesthetic) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 -top-12 h-[260px] w-[260px] rounded-full bg-white/55 blur-[50px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-12 h-[260px] w-[260px] rounded-full bg-[#0888FF]/25 blur-[60px]"
        />

        {/* Real Duseat App Screen with Scroll Parallax */}
        <motion.div
          style={{ y: phoneParallaxY }}
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 360, damping: 32 }}
          className="relative z-10 flex h-full w-full items-center justify-center will-change-transform"
        >
          <Image
            src={card.imageSrc}
            alt={`Duseat ${card.title} mobile app screen`}
            width={card.imageWidth}
            height={card.imageHeight}
            sizes="(min-width: 900px) 230px, 60vw"
            className="h-auto max-h-[400px] w-auto select-none rounded-[26px] object-contain shadow-[0_24px_48px_rgba(6,17,60,0.18)]"
          />
        </motion.div>

        {/* Floating Frosted UI Callout Pill (Plandex Detail) */}
        <motion.div
          style={{ y: chipParallaxY }}
          className={`pointer-events-none absolute bottom-6 z-20 hidden rounded-[16px] border border-white/70 bg-white/90 px-4 py-2.5 shadow-[0_12px_32px_rgba(6,17,60,0.12)] backdrop-blur-md min-[600px]:block ${
            imageOnLeft ? "right-6" : "left-6"
          }`}
        >
          <p className="text-[13px] font-semibold leading-tight text-black">
            {meta.chipTitle}
          </p>
          <p className="mt-0.5 text-[12px] font-medium text-[#646464]">
            {meta.chipDetail}
          </p>
        </motion.div>
      </motion.div>

      {/* Editorial Copy Column */}
      <SmoothReveal
        delay={0.08}
        className={`flex flex-col items-start text-left ${
          imageOnLeft ? "min-[900px]:order-2" : "min-[900px]:order-1"
        }`}
      >
        <span className="inline-flex rounded-full border border-black/[0.08] bg-black/[0.03] px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#595959] uppercase">
          {meta.eyebrow}
        </span>

        <h3 className="mt-4 max-w-[440px] text-[26px] font-semibold leading-[1.2] tracking-[-0.03em] text-black min-[810px]:text-[32px]">
          {meta.heading}
        </h3>

        <p className="mt-4 max-w-[460px] text-[15px] font-medium leading-[1.58] tracking-[-0.015em] text-[#787878] min-[810px]:text-[16px]">
          {meta.body}
        </p>
      </SmoothReveal>
    </div>
  );
}

export function LightFeaturesSection() {
  return (
    <section
      id="features"
      aria-label="Duseat Club Features"
      className="relative z-10 mx-auto w-full max-w-[1120px] px-5 py-20 min-[810px]:px-10 min-[1200px]:py-32"
    >
      {/* Plandex "Put the power in your hands" Header */}
      <SmoothReveal className="mx-auto mb-16 flex max-w-[540px] flex-col items-center text-center min-[1200px]:mb-24">
        <span className="inline-flex rounded-full border border-black/[0.08] bg-white px-4 py-1 text-[13px] font-medium tracking-[-0.01em] text-[#787878]">
          Duseat Club
        </span>
        <h2 className="mt-4 text-[34px] font-semibold leading-[1.18] tracking-[-0.04em] min-[810px]:text-[42px] min-[1200px]:text-[46px]">
          <span className="block text-black">Put the power</span>
          <span className="block text-[#787878]">in your hands</span>
        </h2>
      </SmoothReveal>

      {/* Alternating 2-Column Editorial Rows */}
      <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-20 min-[1200px]:gap-28">
        {LIGHT_FEATURE_CARDS.map((card, index) => (
          <PlandexControlRow key={card.id} card={card} index={index} />
        ))}
      </div>
    </section>
  );
}
