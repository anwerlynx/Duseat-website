"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DUSEAT_FAQS, DUSEAT_LINKS } from "@/data/content";
import { SmoothReveal } from "./SmoothReveal";

const ACCORDION_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 36,
  mass: 0.85,
};

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="relative z-10 mx-auto flex w-full max-w-[1040px] flex-col items-center px-5 py-[88px] min-[810px]:px-10 min-[810px]:py-[112px]"
    >
      {/* Plandex Reference Centered Header (Floating White Pill + Crisp Two-Tone H2) */}
      <SmoothReveal className="flex flex-col items-center text-center">
        <span className="inline-flex items-center justify-center rounded-full border border-black/[0.06] bg-white px-3.5 py-1 text-[13px] font-medium leading-[1.35] tracking-[-0.01em] text-[#787878]">
          FAQs
        </span>

        <h2 className="mt-4 text-[32px] font-semibold leading-[1.2] tracking-[-0.03em] min-[810px]:text-[36px]">
          <span className="block text-black">Got questions?</span>
          <span className="block text-[#787878]">Here are the answers.</span>
        </h2>
      </SmoothReveal>

      {/* Plandex Reference Centered Clean Accordion Stack (680px max, #FAFAFA rounded-[22px] rows) */}
      <div className="mt-10 flex w-full max-w-[680px] flex-col gap-[10px]">
        {DUSEAT_FAQS.map((item, idx) => {
          const isOpen = openId === item.id;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0.001, y: 18, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`overflow-hidden rounded-[22px] border transition-all duration-300 ${
                isOpen
                  ? "border-[#00C2CB]/35 bg-white shadow-[0_10px_30px_rgba(0,194,203,0.08)]"
                  : "border-black/[0.03] bg-[#FAFAFA] hover:border-black/[0.08]"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-[19px] text-left min-[810px]:px-6 min-[810px]:py-[20px]"
              >
                <span className="text-[15.5px] font-medium leading-[1.35] tracking-[-0.02em] text-[#111111] min-[810px]:text-[16.5px]">
                  {item.question}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={ACCORDION_SPRING}
                  aria-hidden="true"
                  className={`flex h-[24px] w-[24px] shrink-0 items-center justify-center transition-colors duration-200 ${
                    isOpen ? "text-[#00C2CB]" : "text-[#9A9A9A]"
                  }`}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M4 6L8 10L12 6"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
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
                    <p className="px-5 pb-5 pt-0 text-[15px] font-normal leading-[1.6] tracking-[-0.01em] text-[#666666] min-[810px]:px-6 min-[810px]:pb-6">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Plandex Reference Clean Centered Support Line */}
      <p className="mt-9 text-center text-[14.5px] font-medium leading-[1.5] tracking-[-0.01em] text-[#8A8A8A]">
        If you can&apos;t find the answer or need help, email us at{" "}
        <a
          href={DUSEAT_LINKS.email}
          className="font-semibold text-[#111111] underline decoration-[#00C2CB]/45 underline-offset-4 transition-colors hover:text-[#00A7AF] hover:decoration-[#00C2CB]"
        >
          {DUSEAT_LINKS.emailText}
        </a>
      </p>
    </section>
  );
}
