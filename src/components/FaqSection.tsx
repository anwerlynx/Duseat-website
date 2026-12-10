"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DUSEAT_FAQS, DUSEAT_LINKS } from "@/data/content";
import { SmoothReveal } from "./SmoothReveal";
import { useTheme } from "./ThemeProvider";

const ACCORDION_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 36,
  mass: 0.85,
};

interface FaqSectionProps {
  /** Active canvas polarity behind the FAQ section (also catches Light<->Dark scroll transitions) */
  canvasIsDark?: boolean;
}

export function FaqSection({ canvasIsDark }: FaqSectionProps = {}) {
  const { isDarkTheme } = useTheme();
  const [openId, setOpenId] = useState<string | null>(null);
  const darkSurface = canvasIsDark ?? isDarkTheme;

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="relative z-10 mx-auto flex w-full max-w-[1040px] flex-col items-center px-5 py-[88px] min-[810px]:px-10 min-[810px]:py-[112px]"
    >
      {/* Plandex Reference Centered Header */}
      <SmoothReveal className="flex flex-col items-center text-center">
        <span
          className={`inline-flex items-center justify-center rounded-full border px-3.5 py-1 text-[13px] font-medium leading-[1.35] tracking-[-0.01em] transition-colors duration-300 ${
            darkSurface
              ? "border-white/10 bg-[#16161A] text-white/70"
              : "border-black/[0.06] bg-white text-[#595959]"
          }`}
        >
          FAQs
        </span>

        <h2 className="mt-4 text-[32px] font-semibold leading-[1.2] tracking-[-0.03em] min-[810px]:text-[36px]">
          <span
            className={`block transition-colors duration-300 ${
              darkSurface ? "text-white" : "text-black"
            }`}
          >
            Got questions?
          </span>
          <span
            className={`block transition-colors duration-300 ${
              darkSurface ? "text-white/50" : "text-[#595959]"
            }`}
          >
            Here are the answers.
          </span>
        </h2>
      </SmoothReveal>

      {/* Plandex Reference Centered Clean Accordion Stack */}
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
                darkSurface
                  ? isOpen
                    ? "border-[#00C2CB]/45 bg-[#18181D] shadow-[0_12px_32px_rgba(0,194,203,0.1)]"
                    : "border-white/[0.08] bg-[#121215] hover:border-white/[0.16]"
                  : isOpen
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
                <span
                  className={`text-[15.5px] font-medium leading-[1.35] tracking-[-0.02em] transition-colors duration-300 min-[810px]:text-[16.5px] ${
                    darkSurface ? "text-white" : "text-[#111111]"
                  }`}
                >
                  {item.question}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={ACCORDION_SPRING}
                  aria-hidden="true"
                  className={`flex h-[24px] w-[24px] shrink-0 items-center justify-center transition-colors duration-200 ${
                    isOpen
                      ? "text-[#00C2CB]"
                      : darkSurface
                        ? "text-white/45"
                        : "text-[#9A9A9A]"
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
                    <p
                      className={`px-5 pb-5 pt-0 text-[15px] font-normal leading-[1.6] tracking-[-0.01em] transition-colors duration-300 min-[810px]:px-6 min-[810px]:pb-6 ${
                        darkSurface ? "text-white/70" : "text-[#666666]"
                      }`}
                    >
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Plandex Reference Clean Centered Support Line (always high-contrast against live canvas!) */}
      <p
        className={`mt-9 text-center text-[14.5px] font-medium leading-[1.5] tracking-[-0.01em] transition-colors duration-300 ${
          darkSurface ? "text-white/65" : "text-[#59595E]"
        }`}
      >
        If you can&apos;t find the answer or need help, email us at{" "}
        <a
          href={DUSEAT_LINKS.email}
          className={`inline-flex min-h-[28px] items-center font-semibold underline underline-offset-4 transition-colors duration-300 ${
            darkSurface
              ? "text-white decoration-[#45E4EC]/70 hover:text-[#45E4EC]"
              : "text-[#111111] decoration-[#00C2CB]/55 hover:text-[#006B73] hover:decoration-[#00C2CB]"
          }`}
        >
          {DUSEAT_LINKS.emailText}
        </a>
      </p>
    </section>
  );
}
