"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PRICING_PLANS } from "@/data/content";
import { SmoothReveal } from "./SmoothReveal";

const CARD_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 38,
  mass: 0.9,
};

function ChromCheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 h-[16px] w-[16px] shrink-0 text-[#00C2CB]"
    >
      <path
        d="M3.25 8.5L6.5 11.75L12.75 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PricingSection() {
  return (
    <section
      id="plans"
      aria-label="Agent Pricing Plans"
      className="relative z-10 mx-auto w-full max-w-[1240px] px-5 py-20 min-[810px]:px-10 min-[1200px]:py-28"
    >
      {/* Chrom Two-Tone Heading */}
      <SmoothReveal className="mx-auto mb-14 flex max-w-[660px] flex-col items-center text-center">
        <h2 className="text-[38px] font-semibold leading-[1.12] tracking-[-0.04em] min-[810px]:text-[48px] min-[1200px]:text-[54px]">
          <span className="block text-[#A0A0A0] dark:text-white/45">Choose the</span>
          <span className="block text-[#141414] dark:text-white">Perfect Plan for You</span>
        </h2>
        <p className="mt-4 text-[16px] font-medium leading-[1.45] tracking-[-0.02em] text-[#757575] dark:text-white/60 min-[810px]:text-[17px]">
          100% free for investors. Flexible monthly agent subscriptions built
          for UAE real estate professionals.
        </p>
      </SmoothReveal>

      {/* Chrom Pricing Cards Grid (4 Real Duseat Plans) */}
      <div className="grid grid-cols-1 items-stretch gap-5 min-[720px]:grid-cols-2 min-[1140px]:grid-cols-4">
        {PRICING_PLANS.map((plan, index) => {
          const numericPrice = plan.price.replace("AED ", "");
          return (
            <motion.article
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4, transition: CARD_SPRING }}
              className={`relative flex flex-col overflow-hidden rounded-[32px] p-0 transition-colors duration-300 ${
                plan.highlighted
                  ? "bg-white shadow-[0_14px_40px_rgba(0,194,203,0.16)] ring-1 ring-[#00C2CB]/30 dark:bg-[#121215] dark:shadow-[0_18px_44px_rgba(0,194,203,0.14)] dark:ring-[#00C2CB]/45"
                  : "bg-[#F5F5F5] ring-1 ring-black/[0.04] dark:bg-[#111114] dark:ring-white/[0.08]"
              }`}
            >
              {/* Chrom Highlighted Top Glow Orb (#00C2CB, pure radial-gradient) */}
              {plan.highlighted && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-16 -top-24 h-[260px] w-[320px] rounded-full opacity-95 dark:opacity-80"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(0, 194, 203, 0.95) 0%, rgba(0, 194, 203, 0.52) 45%, rgba(0, 194, 203, 0) 74%)",
                  }}
                />
              )}

              {/* Top Plan Header Band (52px) */}
              <div className="relative z-10 flex h-[54px] items-center justify-between px-6">
                <h3
                  className={`text-[17px] font-medium tracking-[-0.02em] ${
                    plan.highlighted
                      ? "text-white"
                      : "text-[#808080] dark:text-white/60"
                  }`}
                >
                  {plan.name}
                </h3>
                {plan.badge && (
                  <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#008C94] shadow-[0_2px_8px_rgba(0,194,203,0.22)]">
                    {plan.badge}
                  </span>
                )}
              </div>

              {/* Chrom Inner Rounded Card */}
              <div
                className={`relative z-10 flex flex-1 flex-col justify-between rounded-[32px] p-3 transition-colors duration-300 ${
                  plan.highlighted
                    ? "bg-white/90 dark:bg-[#17171B]/95"
                    : "bg-white dark:bg-[#16161A]"
                }`}
              >
                <div>
                  {/* Description */}
                  <p className="min-h-[44px] px-3 pb-4 pt-3 text-[14px] font-medium leading-[1.45] tracking-[-0.02em] text-[#6E6E73] dark:text-white/60">
                    {plan.description}
                  </p>

                  {/* Chrom Recessed Price + Pill CTA Box */}
                  <div
                    className={`rounded-[24px] p-4 transition-colors duration-300 ${
                      plan.highlighted
                        ? "border border-black/[0.05] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:border-white/[0.08] dark:bg-[#0D0D10]"
                        : "bg-[#F5F5F5] dark:bg-[#0D0D10]"
                    }`}
                  >
                    <div className="flex items-center gap-2 px-1">
                      <span className="text-[18px] font-semibold text-[#9A9A9A] dark:text-white/45">
                        AED
                      </span>
                      <span className="text-[40px] font-bold leading-none tracking-[-0.04em] text-[#141414] dark:text-white">
                        {numericPrice}
                      </span>
                      <span className="flex flex-col text-[11px] font-medium leading-[1.2] text-[#8E8E93] dark:text-white/45">
                        <span>UAE</span>
                        <span>/month</span>
                      </span>
                    </div>

                    <Link
                      href="/QR"
                      className={`mt-5 inline-flex h-[48px] w-full items-center justify-center rounded-full text-[15px] font-medium tracking-[-0.02em] transition-all duration-150 active:scale-[0.98] ${
                        plan.highlighted
                          ? "bg-[#F5F5F5] text-[#141414] hover:bg-[#00C2CB] hover:text-white dark:bg-[#00C2CB] dark:text-white dark:hover:bg-[#00B1B9]"
                          : "bg-[#1C1C1E] text-white hover:bg-[#000000] dark:bg-white dark:text-[#09090B] dark:hover:bg-white/90"
                      }`}
                    >
                      {plan.ctaLabel}
                    </Link>
                  </div>

                  {/* Feature Checkmarks */}
                  <ul className="mt-5 flex flex-col gap-3 px-3 pb-3">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[14px] font-medium leading-[1.35] tracking-[-0.02em] text-[#4A4A4F] dark:text-white/75"
                      >
                        <ChromCheckIcon />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
