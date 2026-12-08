"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DUSEAT_FAQS, DUSEAT_LINKS } from "@/data/content";
import { SmoothReveal } from "./SmoothReveal";

const ACCORDION_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 38,
  mass: 0.85,
};

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(DUSEAT_FAQS[0].id);

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="relative z-10 mx-auto w-full max-w-[1120px] px-5 py-20 min-[810px]:px-10 min-[1200px]:py-28"
    >
      {/* Chrom-inspired 2-column sticky FAQ layout */}
      <div className="mx-auto grid w-full max-w-[1040px] grid-cols-1 items-start gap-10 min-[960px]:grid-cols-[0.82fr_1.18fr] min-[960px]:gap-14">
        {/* Left Sticky Column */}
        <SmoothReveal className="min-[960px]:sticky min-[960px]:top-[128px]">
          <p className="text-[13px] font-semibold tracking-[0.08em] text-[#0888FF] uppercase">
            FAQs
          </p>
          <h2 className="mt-3 text-[36px] font-medium leading-[1.16] tracking-[-0.05em] min-[810px]:text-[44px] min-[1200px]:text-[48px]">
            <span className="text-gradient-dark-fade block">
              Questions you&apos;d be
            </span>
            <span className="block text-black">smart to ask</span>
          </h2>
          <p className="mt-4 max-w-[340px] text-[15px] font-medium leading-[1.5] tracking-[-0.02em] text-[#757575] min-[810px]:text-[16px]">
            Can&apos;t find the answer you need? Reach our team directly at{" "}
            <a
              href={DUSEAT_LINKS.email}
              className="text-black underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#0888FF] hover:decoration-[#0888FF]"
            >
              {DUSEAT_LINKS.emailText}
            </a>
            .
          </p>
        </SmoothReveal>

        {/* Right Accordion Stack */}
        <div className="flex flex-col gap-3">
          {DUSEAT_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-[20px] transition-colors duration-200 ${
                  isOpen
                    ? "fintap-card-shadow bg-white"
                    : "bg-black/[0.03] hover:bg-black/[0.045]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-[16px] font-medium leading-[1.35] tracking-[-0.03em] text-black min-[810px]:text-[17px]">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={ACCORDION_SPRING}
                    aria-hidden="true"
                    className="flex h-[24px] w-[24px] shrink-0 items-center justify-center text-black/75"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M8 3.25V12.75M3.25 8H12.75"
                        stroke="currentColor"
                        strokeWidth="1.75"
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
                      <p className="px-6 pb-5 pt-0 text-[15px] font-medium leading-[1.55] tracking-[-0.02em] text-[#646464]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
