"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SmoothReveal } from "@/components/SmoothReveal";
import { useTheme } from "@/components/ThemeProvider";
import { DUSEAT_LINKS, PRICING_PLANS } from "@/data/content";

const ACCORDION_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 38,
  mass: 0.85,
};

const AGENT_METRICS = [
  { value: "65+", label: "Global Buyer Markets" },
  { value: "0%", label: "Commission Split Taken" },
  { value: "8 / mo", label: "Free Starter Offers" },
  { value: "100%", label: "RERA-Verified Network" },
];

const AGENT_STEPS = [
  {
    number: "01",
    title: "Complete RERA verification",
    description:
      "Verify your UAE brokerage identity and specialization inside the Duseat app so international buyers immediately trust your profile.",
  },
  {
    number: "02",
    title: "Respond to real investor briefs",
    description:
      "Browse active requests with clear budgets, emirates, and ROI goals — submit tailored offers instead of buying cold portal leads.",
  },
  {
    number: "03",
    title: "Chat, close & keep 100% commission",
    description:
      "Direct chat opens the moment an investor accepts your proposal. Commissions stay directly between you and your client.",
  },
];

const AGENT_FAQS = [
  {
    question: "Who can join Duseat as an agent?",
    answer:
      "Any licensed UAE real estate professional or brokerage operating under RERA regulations can join Duseat after completing profile verification.",
  },
  {
    question: "Does Duseat take a cut of my brokerage commission?",
    answer:
      "No. Commissions follow standard UAE real estate practice directly between agent and investor. You keep 100% of your commission.",
  },
  {
    question: "How does DuSeat Club ranking work?",
    answer:
      "Rankings reward offer relevance, acceptance rate, fast response times, verified closed deals, and investor ratings — never spam volume.",
  },
  {
    question: "When does chat open with an investor?",
    answer:
      "In-app chat opens as soon as an investor accepts your proposal, ensuring every conversation starts with real intent and zero cold calls.",
  },
  {
    question: "Can I start for free before subscribing?",
    answer:
      "Yes. Every verified agent starts on the Free plan with 8 monthly offers and basic analytics, and can upgrade or cancel anytime.",
  },
];

export function GlobalAgentsClient() {
  const { isDarkTheme } = useTheme();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const surfaceCard = isDarkTheme
    ? "border-white/[0.08] bg-[#121215]"
    : "border-black/[0.06] bg-white";

  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 pb-16 pt-6 min-[810px]:px-10 min-[810px]:pt-10">
      {/* 1. Calm Editorial Header + Clean 4-Metric Hairline Strip */}
      <SmoothReveal y={14}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[13.5px] font-medium tracking-[-0.015em] text-[#71717A] dark:text-white/45"
          >
            <Link
              href="/"
              className="transition-colors hover:text-[#111111] dark:hover:text-white"
            >
              Home
            </Link>
            <span aria-hidden="true">&rsaquo;</span>
            <span className="text-[#111111] dark:text-white">
              Global Agents
            </span>
          </nav>

          <Link
            href={DUSEAT_LINKS.globalInvestor}
            className="text-[13px] font-medium text-[#00A8B0] transition-colors hover:underline dark:text-[#01CCD2]"
          >
            For Global Investors &rarr;
          </Link>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-6 min-[900px]:mt-10 min-[900px]:flex-row min-[900px]:items-end">
          <div className="max-w-[620px]">
            <h1 className="text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#111111] dark:text-white min-[640px]:text-[40px] min-[960px]:text-[46px]">
              Close global UAE deals without cold calling
            </h1>
            <p className="mt-3.5 text-[15.5px] font-normal leading-[1.6] tracking-[-0.012em] text-[#52525B] dark:text-white/65">
              Connect with serious international buyers across 65+ countries.
              Receive structured property briefs, send tailored proposals, and
              keep 100% of your brokerage commission.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              href="/QR"
              className="inline-flex h-[42px] items-center gap-2 rounded-[8px] bg-[#00C2CB] px-5 text-[14px] font-semibold tracking-[-0.015em] text-[#041214] transition-colors hover:bg-[#01CCD2] active:scale-[0.98]"
            >
              <span>Join as Verified Agent</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              href={DUSEAT_LINKS.kbAgent}
              className={`inline-flex h-[42px] items-center rounded-[8px] border px-4 text-[13.5px] font-medium transition-colors ${
                isDarkTheme
                  ? "border-white/[0.12] text-white/80 hover:border-white/25 hover:text-white"
                  : "border-black/[0.1] text-[#27272A] hover:border-black/25 hover:text-[#111111]"
              }`}
            >
              Agent Guide
            </Link>
          </div>
        </div>

        {/* Clean 4-Metric Hairline Strip Directly on Canvas */}
        <dl className="mt-9 grid grid-cols-2 border-y border-black/[0.08] dark:border-white/[0.08] min-[760px]:grid-cols-4">
          {AGENT_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-5 min-[760px]:py-6 ${
                idx % 2 === 1 ? "pl-5 min-[760px]:pl-6" : "pr-4"
              } ${
                idx > 0
                  ? "min-[760px]:border-l min-[760px]:border-black/[0.08] min-[760px]:pl-6 dark:min-[760px]:border-white/[0.08]"
                  : ""
              } ${
                idx >= 2
                  ? "border-t border-black/[0.08] dark:border-white/[0.08] min-[760px]:border-t-0"
                  : ""
              }`}
            >
              <dt className="text-[12.5px] font-medium text-[#71717A] dark:text-white/50">
                {metric.label}
              </dt>
              <dd className="mt-1.5 text-[26px] font-semibold leading-none tracking-[-0.035em] tabular-nums text-[#111111] dark:text-white min-[810px]:text-[30px]">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </SmoothReveal>

      {/* 2. Clear 2-Column Workflow: 3 Steps Left + Real Duseat Offer Preview Right */}
      <section className="mt-14 min-[810px]:mt-16">
        <div className="grid grid-cols-1 items-center gap-10 min-[960px]:grid-cols-12 min-[960px]:gap-12">
          <SmoothReveal className="min-[960px]:col-span-6">
            <h2 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[32px]">
              How Duseat works for UAE agents
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#52525B] dark:text-white/60">
              Earn visibility through offer relevance and speed — not by buying
              recycled portal leads.
            </p>

            <div className="mt-7 divide-y divide-black/[0.07] border-y border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08]">
              {AGENT_STEPS.map((step) => (
                <div key={step.number} className="flex gap-4 py-5">
                  <span className="mt-0.5 text-[12.5px] font-semibold tabular-nums text-[#00A8B0] dark:text-[#01CCD2]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-[16.5px] font-semibold tracking-[-0.02em] text-[#111111] dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[14.5px] leading-[1.6] text-[#52525B] dark:text-white/60">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </SmoothReveal>

          <SmoothReveal delay={0.08} className="min-[960px]:col-span-6">
            <div
              className={`group flex items-end justify-center overflow-hidden rounded-[16px] border px-6 pt-8 ${surfaceCard}`}
            >
              <div className="w-[240px] shrink-0 min-[640px]:w-[270px]">
                <Image
                  src="/images/duseat/screen-4.webp"
                  alt="Duseat app verified agent offer submitted to international investor request"
                  width={800}
                  height={1422}
                  unoptimized
                  priority
                  className="h-auto w-full select-none object-contain object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5"
                />
              </div>
            </div>
          </SmoothReveal>
        </div>
      </section>

      {/* 3. Transparent Agent Subscription Plans */}
      <section
        id="agent-plans"
        aria-label="Agent Subscription Plans"
        className="mt-20 scroll-mt-24 border-t border-black/[0.08] pt-14 dark:border-white/[0.08]"
      >
        <SmoothReveal>
          <div className="flex flex-col justify-between gap-3 min-[810px]:flex-row min-[810px]:items-end">
            <div>
              <h2 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[32px]">
                Simple, transparent agent plans
              </h2>
              <p className="mt-2 text-[15px] leading-[1.55] text-[#52525B] dark:text-white/60">
                Start free with 8 monthly offers and upgrade only when you want
                more monthly reach.
              </p>
            </div>
            <span className="text-[13px] font-medium text-[#00A8B0] dark:text-[#01CCD2]">
              0% commission split on every tier
            </span>
          </div>
        </SmoothReveal>

        <div className="mt-8 grid grid-cols-1 gap-[12px] min-[640px]:grid-cols-2 min-[1060px]:grid-cols-4">
          {PRICING_PLANS.map((plan, idx) => {
            const isHighlighted = Boolean(plan.highlighted);
            return (
              <SmoothReveal key={plan.id} delay={idx * 0.04} y={14}>
                <div
                  className={`flex h-full flex-col justify-between rounded-[14px] border p-6 transition-colors duration-200 ${
                    isHighlighted
                      ? isDarkTheme
                        ? "border-[#00C2CB]/45 bg-[#16171C] text-white"
                        : "border-black/[0.08] bg-[#111114] text-white"
                      : isDarkTheme
                        ? "border-white/[0.08] bg-[#121215] text-white hover:border-white/[0.16]"
                        : "border-black/[0.06] bg-white text-[#111111] hover:border-black/[0.14]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`text-[17px] font-semibold tracking-[-0.02em] ${
                          isHighlighted
                            ? "text-white"
                            : "text-[#111111] dark:text-white"
                        }`}
                      >
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span className="rounded-[6px] bg-[#00C2CB] px-2 py-0.5 text-[11px] font-semibold text-[#041214]">
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-baseline gap-1">
                      <span
                        className={`text-[30px] font-semibold leading-none tracking-[-0.04em] tabular-nums ${
                          isHighlighted
                            ? "text-[#01CCD2]"
                            : "text-[#111111] dark:text-white"
                        }`}
                      >
                        {plan.price}
                      </span>
                      <span
                        className={`text-[13px] font-medium ${
                          isHighlighted
                            ? "text-white/55"
                            : "text-[#71717A] dark:text-white/45"
                        }`}
                      >
                        {plan.period}
                      </span>
                    </div>

                    <ul
                      className={`mt-5 space-y-2.5 border-t pt-5 text-[13.5px] ${
                        isHighlighted
                          ? "border-white/[0.1] text-white/80"
                          : "border-black/[0.07] text-[#27272A] dark:border-white/[0.08] dark:text-white/75"
                      }`}
                    >
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                            className="mt-[3px] shrink-0 text-[#00C2CB]"
                          >
                            <path
                              d="M3.5 8.5L6.5 11.5L12.5 4.5"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/QR"
                    className={`mt-6 inline-flex h-[40px] w-full items-center justify-center rounded-[8px] px-4 text-[13.5px] font-semibold transition-colors active:scale-[0.98] ${
                      isHighlighted
                        ? "bg-[#00C2CB] text-[#041214] hover:bg-[#01CCD2]"
                        : isDarkTheme
                          ? "border border-white/[0.12] bg-[#18181D] text-white hover:border-white/25"
                          : "border border-black/[0.1] bg-[#F6F6F7] text-[#111111] hover:bg-[#ECECEF]"
                    }`}
                  >
                    {plan.ctaLabel}
                  </Link>
                </div>
              </SmoothReveal>
            );
          })}
        </div>
      </section>

      {/* 4. Focused Agent FAQ Accordion */}
      <section className="mt-20 border-t border-black/[0.08] pt-14 dark:border-white/[0.08]">
        <div className="grid grid-cols-1 items-start gap-8 min-[960px]:grid-cols-12 min-[960px]:gap-12">
          <div className="min-[960px]:col-span-4">
            <h2 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[30px]">
              Agent questions answered
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.6] text-[#52525B] dark:text-white/60">
              Everything you need to know about RERA onboarding, commissions,
              and DuSeat Club ranking.
            </p>
            <Link
              href={DUSEAT_LINKS.kbAgent}
              className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#00A8B0] hover:underline dark:text-[#01CCD2]"
            >
              <span>Open Full Agent Playbook</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="divide-y divide-black/[0.07] border-y border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08] min-[960px]:col-span-8">
            {AGENT_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="text-[15.5px] font-semibold leading-[1.35] tracking-[-0.02em] text-[#111111] dark:text-white min-[810px]:text-[16.5px]">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={ACCORDION_SPRING}
                      aria-hidden="true"
                      className="flex h-6 w-6 shrink-0 items-center justify-center text-[#71717A] dark:text-white/55"
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M8 3.25V12.75M3.25 8H12.75"
                          stroke="currentColor"
                          strokeWidth="1.65"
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
                        <p className="pb-4 pr-8 text-[14.5px] leading-[1.65] text-[#52525B] dark:text-white/65">
                          {faq.answer}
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
    </div>
  );
}
