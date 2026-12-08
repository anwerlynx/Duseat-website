"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { HOW_IT_WORKS_STEPS } from "@/data/content";
import { SmoothReveal } from "./SmoothReveal";

const PANEL_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 38,
  mass: 0.9,
};

export function HowItWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = HOW_IT_WORKS_STEPS[activeIndex];

  return (
    <section
      id="how-it-works"
      aria-label="How Duseat Makes Investing Simple"
      className="relative z-10 mx-auto w-full max-w-[1120px] px-5 py-20 min-[810px]:px-10 min-[1200px]:py-28"
    >
      {/* Header */}
      <SmoothReveal className="mb-12 flex flex-col items-center text-center min-[1200px]:mb-16">
        <p className="text-[13px] font-semibold tracking-[0.08em] text-[#0888FF] uppercase">
          How It Works
        </p>
        <h2 className="mt-3 text-[36px] font-medium leading-[1.18] tracking-[-0.05em] min-[810px]:text-[44px] min-[1200px]:text-[48px]">
          <span className="text-gradient-dark-fade block">
            How Duseat makes
          </span>
          <span className="text-gradient-dark-fade block">
            investing simple
          </span>
        </h2>
      </SmoothReveal>

      {/* Chrom-inspired 2-column Interactive Switcher + Live App Preview */}
      <div className="mx-auto grid w-full max-w-[1040px] grid-cols-1 items-center gap-8 min-[960px]:grid-cols-[1fr_1.05fr] min-[960px]:gap-10">
        {/* Left: Interactive Step Cards */}
        <div className="flex flex-col gap-3">
          {HOW_IT_WORKS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-expanded={isActive}
                className={`w-full rounded-[20px] p-5 text-left transition-all duration-200 min-[810px]:p-6 ${
                  isActive
                    ? "fintap-card-shadow bg-white"
                    : "bg-black/[0.03] hover:bg-black/[0.05]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`inline-flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[10px] text-[13px] font-semibold tracking-[-0.02em] transition-colors duration-200 ${
                      isActive
                        ? "bg-[#0888FF] text-white"
                        : "bg-black/[0.06] text-[#595959]"
                    }`}
                  >
                    {step.stepNumber}
                  </span>
                  <h3
                    className={`text-[18px] font-medium leading-[1.25] tracking-[-0.03em] min-[810px]:text-[20px] ${
                      isActive ? "text-black" : "text-[#4D4E53]"
                    }`}
                  >
                    {step.title}
                  </h3>
                </div>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={PANEL_SPRING}
                      className="overflow-hidden"
                    >
                      <p className="mt-3.5 pl-[46px] text-[15px] font-medium leading-[1.48] tracking-[-0.02em] text-[#757575] min-[810px]:text-[16px]">
                        {step.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>

        {/* Right: Animated Live Duseat Phone Stage */}
        <div className="fintap-card-shadow relative flex h-[540px] w-full items-center justify-center overflow-hidden rounded-[32px] bg-gradient-to-b from-[#F4F9FF] via-[#F7F9FC] to-white p-6 min-[810px]:h-[620px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0888FF]/[0.09] blur-[80px]"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.97 }}
              transition={PANEL_SPRING}
              className="relative z-10 flex h-full w-full items-center justify-center"
            >
              <Image
                src={activeStep.screenSrc}
                alt={activeStep.screenAlt}
                width={activeStep.screenWidth}
                height={activeStep.screenHeight}
                sizes="(min-width: 960px) 300px, 72vw"
                priority={activeIndex === 0}
                className="h-full max-h-[520px] w-auto select-none object-contain drop-shadow-[0_24px_48px_rgba(6,17,60,0.14)]"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
