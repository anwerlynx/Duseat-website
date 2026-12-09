"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DUSEAT_FAQS, DUSEAT_LINKS } from "@/data/content";
import { SmoothReveal } from "./SmoothReveal";
import { RollingPillButton } from "./HabitlineFooter";

const ACCORDION_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 36,
  mass: 0.85,
};

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(DUSEAT_FAQS[0].id);

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="relative z-10 mx-auto w-full max-w-[1180px] px-5 py-24 min-[810px]:px-10 min-[1200px]:py-32"
    >
      {/* Habitline Exact 2-Column Sticky FAQ Layout */}
      <div className="mx-auto grid w-full max-w-[1100px] grid-cols-1 items-start gap-10 min-[960px]:grid-cols-[0.78fr_1.22fr] min-[960px]:gap-14">
        {/* Left Sticky Column: Floating Pill + Heading + Tactile White Support Card */}
        <SmoothReveal className="flex flex-col items-start min-[960px]:sticky min-[960px]:top-[124px]">
          <span className="inline-flex items-center justify-center rounded-full border border-black/[0.06] bg-white px-3.5 py-1.5 text-[13px] font-medium leading-none tracking-[-0.01em] text-[#595959] shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
            Common questions
          </span>

          <h2 className="mt-4 text-[36px] font-semibold leading-[1.14] tracking-[-0.04em] text-[#131515] min-[810px]:text-[44px] min-[1200px]:text-[48px]">
            <span className="block">Frequently</span>
            <span className="block">asked questions</span>
          </h2>

          {/* Habitline Exact Floating White Support Card */}
          <div className="mt-9 flex w-full max-w-[320px] flex-col items-start rounded-[24px] border border-black/[0.04] bg-white p-7 shadow-[0_14px_38px_rgba(0,0,0,0.045)]">
            <div
              aria-hidden="true"
              className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#0888FF] text-white shadow-[0_8px_22px_rgba(8,136,255,0.42)]"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 13v-1a8 8 0 0 1 16 0v1"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <rect x="3" y="13" width="4" height="6" rx="2" stroke="currentColor" strokeWidth="2" />
                <rect x="17" y="13" width="4" height="6" rx="2" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M17 19a3 3 0 0 1-3 3h-2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <p className="mt-5 text-[19px] font-semibold leading-[1.25] tracking-[-0.025em] text-[#131515]">
              Can&apos;t find your answer?
            </p>

            <RollingPillButton
              href={DUSEAT_LINKS.email}
              label="Contact us"
              className="mt-5 h-[46px] px-7 text-[14px]"
            />
          </div>
        </SmoothReveal>

        {/* Right Accordion Stack (Habitline Pure White Floating Cards + Circular Dark Toggle) */}
        <div className="flex flex-col gap-3.5">
          {DUSEAT_FAQS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0.001, y: 20, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`overflow-hidden rounded-[22px] border bg-white transition-all duration-300 ${
                  isOpen
                    ? "border-black/[0.06] shadow-[0_12px_34px_rgba(0,0,0,0.055)]"
                    : "border-black/[0.04] shadow-[0_4px_18px_rgba(0,0,0,0.025)] hover:border-black/[0.08]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left min-[810px]:px-7 min-[810px]:py-[22px]"
                >
                  <span className="text-[16px] font-medium leading-[1.35] tracking-[-0.02em] text-[#131515] min-[810px]:text-[18px]">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={ACCORDION_SPRING}
                    aria-hidden="true"
                    className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full text-white transition-colors duration-200 ${
                      isOpen ? "bg-[#131515]" : "bg-[#2C2F2F] hover:bg-[#131515]"
                    }`}
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M8 3.25V12.75M3.25 8H12.75"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                      />
                    </svg>
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={ACCORDION_SPRING}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 pt-0 text-[15px] font-normal leading-[1.6] tracking-[-0.01em] text-[#5C6060] min-[810px]:px-7 min-[810px]:text-[16px]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
