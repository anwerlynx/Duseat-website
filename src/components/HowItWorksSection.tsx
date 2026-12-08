"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HOW_IT_WORKS_STEPS } from "@/data/content";
import { SmoothReveal } from "./SmoothReveal";

const STEP_META = [
  {
    badgeLabel: "Step 01 • 60 Seconds",
    chipPrimary: "Living & Investment",
    chipSecondary: "100% Free for Investors",
    accentBg: "from-[#EEF7FF] via-[#F6FAFF] to-[#FFFFFF]",
    dotColor: "#0888FF",
  },
  {
    badgeLabel: "Step 02 • 1–3 Hours",
    chipPrimary: "17 Verified Offers",
    chipSecondary: "Structured ROI & Payment Plans",
    accentBg: "from-[#EAF5FF] via-[#F4F9FF] to-[#FFFFFF]",
    dotColor: "#0AB7F9",
  },
  {
    badgeLabel: "Step 03 • Private Chat",
    chipPrimary: "Zero Cold Calls",
    chipSecondary: "Phone Hidden Until You Accept",
    accentBg: "from-[#ECF6FF] via-[#F7FAFF] to-[#FFFFFF]",
    dotColor: "#0888FF",
  },
  {
    badgeLabel: "Step 04 • Verified Close",
    chipPrimary: "$4,000,000 Confirmed",
    chipSecondary: "Auto-Close Other Threads",
    accentBg: "from-[#E8F9F2] via-[#F4FCF8] to-[#FFFFFF]",
    dotColor: "#10B981",
  },
];

function StepIcon({ index }: { index: number }) {
  const cls = "h-[18px] w-[18px] text-white";
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M12 5v14M5 12h14"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M13 2L4 14h7l-1 8 10-12h-7l1-8z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M20 6L9 17l-5-5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function HowItWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const updateActive = () => {
      const threshold = 220;
      let current = 0;
      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = idx;
        }
      });
      setActiveIndex(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  const scrollToStep = (idx: number) => {
    setActiveIndex(idx);
    const el = cardRefs.current[idx];
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section
      id="how-it-works"
      aria-label="How Duseat Makes Investing Simple"
      className="relative z-10 mx-auto w-full max-w-[1160px] px-5 py-20 min-[810px]:px-10 min-[1200px]:py-32"
    >
      {/* Lunera Pro Sticky-Split + Stacking Cards Architecture */}
      <div className="grid grid-cols-1 items-start gap-12 min-[960px]:grid-cols-[0.78fr_1.22fr] min-[960px]:gap-16">
        {/* Left Sticky Column */}
        <div className="min-[960px]:sticky min-[960px]:top-[124px]">
          <SmoothReveal>
            <span className="inline-flex rounded-full border border-black/[0.08] bg-white px-4 py-1 text-[13px] font-medium tracking-[-0.01em] text-[#787878] shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
              How It Works
            </span>

            <h2 className="mt-4 text-[36px] font-semibold leading-[1.12] tracking-[-0.045em] text-[#111111] min-[810px]:text-[44px] min-[1200px]:text-[48px]">
              From request to confirmed deal —{" "}
              <span className="text-[#8E8E93]">four simple steps.</span>
            </h2>

            <p className="mt-4 max-w-[380px] text-[15px] font-medium leading-[1.55] tracking-[-0.015em] text-[#6E6E73] min-[810px]:text-[16px]">
              Skip outdated property portals and endless cold calls. Submit your
              requirements once and let RERA-verified UAE agents compete to
              deliver your best deal.
            </p>

            {/* Interactive Scroll-Synced Step Rail */}
            <nav
              aria-label="Duseat process steps"
              className="mt-8 flex flex-col gap-2"
            >
              {HOW_IT_WORKS_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => scrollToStep(idx)}
                    className={`group flex w-full items-center gap-3 rounded-[14px] px-3.5 py-2.5 text-left transition-all duration-200 ${
                      isActive
                        ? "bg-white shadow-[0_6px_20px_rgba(8,136,255,0.1)] ring-1 ring-[#0888FF]/20"
                        : "hover:bg-black/[0.03]"
                    }`}
                  >
                    <span
                      className={`inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full text-[11px] font-bold tracking-[-0.02em] transition-colors ${
                        isActive
                          ? "bg-[#0888FF] text-white"
                          : "bg-black/[0.06] text-[#6E6E73] group-hover:bg-black/[0.1]"
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <span
                      className={`truncate text-[14px] font-medium tracking-[-0.02em] transition-colors ${
                        isActive ? "text-black" : "text-[#757575]"
                      }`}
                    >
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-7 flex items-center gap-3">
              <Link
                href="/QR"
                className="inline-flex h-[44px] items-center justify-center rounded-full bg-[#111111] px-6 text-[14px] font-semibold tracking-[-0.02em] text-white transition-all hover:bg-[#0888FF] active:scale-[0.98]"
              >
                Start Free Request
              </Link>
              <Link
                href="/knowledge-base/investor"
                className="inline-flex h-[44px] items-center justify-center rounded-full border border-black/[0.09] bg-white px-5 text-[14px] font-medium tracking-[-0.02em] text-[#333333] transition-colors hover:border-black/20 hover:text-black"
              >
                Investor Guide →
              </Link>
            </div>
          </SmoothReveal>
        </div>

        {/* Right Column: Lunera Sticky Stacking Cards */}
        <div className="relative flex flex-col gap-6 min-[960px]:gap-8">
          {HOW_IT_WORKS_STEPS.map((step, idx) => {
            const meta = STEP_META[idx];
            const stickyTop = 104 + idx * 18;
            return (
              <motion.article
                key={step.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{ top: `${stickyTop}px`, zIndex: 10 + idx }}
                className="relative rounded-[28px] border border-black/[0.06] bg-[#FAFAFB] p-6 shadow-[0_14px_40px_rgba(6,17,60,0.06)] min-[810px]:p-8 min-[960px]:sticky"
              >
                {/* Top Row: Lunera Blue Circle Icon + Step Title + Corner Pill */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2B9BFF] to-[#0888FF] shadow-[0_6px_18px_rgba(8,136,255,0.28)]">
                      <StepIcon index={idx} />
                    </div>
                    <div>
                      <p className="text-[12px] font-semibold tracking-[0.04em] text-[#0888FF] uppercase">
                        {meta.badgeLabel}
                      </p>
                      <h3 className="mt-1 text-[20px] font-semibold leading-[1.22] tracking-[-0.03em] text-[#111111] min-[810px]:text-[23px]">
                        {step.title}
                      </h3>
                    </div>
                  </div>

                  <span className="inline-flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-black/[0.05] text-[12px] font-semibold text-[#595959]">
                    {step.stepNumber}
                  </span>
                </div>

                <p className="mt-3 pl-[58px] text-[14px] font-medium leading-[1.55] tracking-[-0.015em] text-[#6E6E73] min-[810px]:text-[15px]">
                  {step.description}
                </p>

                {/* Inner Visual Stage: Real Duseat Screen + Floating Lunera/Airglow Callout Chip */}
                <div
                  className={`relative mt-6 flex h-[340px] w-full items-center justify-center overflow-hidden rounded-[22px] border border-black/[0.04] bg-gradient-to-b ${meta.accentBg} px-4 pt-6 min-[810px]:h-[380px]`}
                >
                  {/* Soft Radial Accent Halo */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0888FF]/[0.08] blur-[60px]"
                  />

                  {/* Real Duseat Mobile Screen */}
                  <Image
                    src={step.screenSrc}
                    alt={step.screenAlt}
                    width={step.screenWidth}
                    height={step.screenHeight}
                    sizes="(min-width: 960px) 240px, 65vw"
                    priority={idx === 0}
                    className="relative z-10 h-full w-auto select-none object-contain object-top drop-shadow-[0_18px_36px_rgba(6,17,60,0.14)] transition-transform duration-500 hover:-translate-y-1"
                  />

                  {/* Floating Frosted Status Pill (Lunera / Airglow inspired) */}
                  <div className="pointer-events-none absolute bottom-4 right-4 z-20 hidden items-center gap-2.5 rounded-[14px] border border-white/80 bg-white/92 px-3.5 py-2.5 shadow-[0_10px_28px_rgba(6,17,60,0.1)] backdrop-blur-md min-[540px]:flex">
                    <span
                      style={{ backgroundColor: meta.dotColor }}
                      className="h-[8px] w-[8px] shrink-0 rounded-full"
                    />
                    <div className="text-left">
                      <p className="text-[12px] font-semibold leading-tight text-[#111111]">
                        {meta.chipPrimary}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-[#757575]">
                        {meta.chipSecondary}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
