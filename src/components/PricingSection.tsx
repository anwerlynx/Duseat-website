"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PRICING_PLANS } from "@/data/content";

const CARD_SPRING = {
  type: "spring" as const,
  stiffness: 500,
  damping: 55,
  mass: 1,
};

function CheckIcon({ highlighted }: { highlighted?: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`mt-0.5 h-[16px] w-[16px] shrink-0 ${
        highlighted ? "text-[#0888FF]" : "text-black/70"
      }`}
    >
      <path
        d="M3.5 8.5L6.5 11.5L12.5 4.5"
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
      className="relative z-10 mx-auto w-full max-w-[1200px] px-5 py-20 min-[810px]:px-10 min-[1200px]:py-28"
    >
      {/* Heading */}
      <div className="mx-auto mb-14 flex max-w-[640px] flex-col items-center text-center">
        <p className="text-[13px] font-semibold tracking-[0.08em] text-[#0888FF] uppercase">
          Pricing Plans
        </p>
        <h2 className="mt-3 text-[36px] font-medium leading-[1.18] tracking-[-0.05em] min-[810px]:text-[44px] min-[1200px]:text-[48px]">
          <span className="text-gradient-dark-fade">Flexible Pricing Plans</span>
        </h2>
        <p className="mt-3.5 text-[16px] font-medium leading-[1.45] tracking-[-0.03em] text-[#757575] min-[810px]:text-[18px]">
          100% free for investors. Transparent monthly subscriptions crafted for
          verified UAE real estate agents.
        </p>
      </div>

      {/* Plandex-inspired 4-Card Pricing Grid */}
      <div className="grid grid-cols-1 items-stretch gap-6 min-[720px]:grid-cols-2 min-[1140px]:grid-cols-4">
        {PRICING_PLANS.map((plan) => (
          <motion.article
            key={plan.id}
            whileHover={{ y: -4 }}
            transition={CARD_SPRING}
            className={`relative flex flex-col overflow-hidden rounded-[24px] bg-white ${
              plan.highlighted
                ? "border-2 border-[#0888FF] shadow-[0_16px_44px_rgba(8,136,255,0.14)]"
                : "fintap-card-shadow"
            }`}
          >
            {/* Plandex-style Top Highlight Ribbon for Best Offer */}
            {plan.highlighted && plan.badge && (
              <div className="w-full bg-[#0888FF] py-2 text-center text-[13px] font-semibold tracking-[-0.01em] text-white">
                {plan.badge}
              </div>
            )}

            <div className="flex flex-1 flex-col justify-between p-6 min-[1200px]:p-7">
              <div>
                <h3 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.03em] text-black">
                  {plan.name}
                </h3>
                <p className="mt-2 min-h-[42px] text-[14px] font-medium leading-[1.45] tracking-[-0.02em] text-[#757575]">
                  {plan.description}
                </p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-[36px] font-bold leading-none tracking-[-0.04em] text-black">
                    {plan.price}
                  </span>
                  <span className="text-[14px] font-medium text-[#757575]">
                    {plan.period}
                  </span>
                </div>

                <ul className="mt-6 flex flex-col gap-3 border-t border-black/[0.06] pt-6">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-[14px] font-medium leading-[1.4] tracking-[-0.02em] text-[#4D4E53]"
                    >
                      <CheckIcon highlighted={plan.highlighted} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/QR"
                className={`mt-8 inline-flex h-[46px] w-full items-center justify-center rounded-[14px] text-[15px] font-medium tracking-[-0.02em] transition-colors duration-150 ${
                  plan.highlighted
                    ? "bg-[#0888FF] text-white hover:bg-[#0888FF]/90 active:bg-[#0075E3]"
                    : "bg-black text-white hover:bg-black/85 active:bg-black/95"
                }`}
              >
                {plan.ctaLabel}
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
