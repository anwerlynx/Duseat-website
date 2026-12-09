"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SmoothReveal } from "@/components/SmoothReveal";
import { PartnerTicker } from "@/components/PartnerTicker";
import { useTheme } from "@/components/ThemeProvider";
import { DUSEAT_LINKS, PRICING_PLANS } from "@/data/content";
import { AGENT_KB_TABS } from "@/data/guides-and-company";

const PANEL_EASE = [0.16, 1, 0.3, 1] as const;

const ACCORDION_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 38,
  mass: 0.85,
};

const AGENT_PILLARS = [
  {
    number: "01",
    title: "Verified RERA Onboarding",
    description:
      "Every participating UAE agent completes identity and RERA credential verification before submitting proposals, building immediate trust with international buyers.",
  },
  {
    number: "02",
    title: "Structured Global Demand",
    description:
      "Every incoming brief specifies budget range, emirate, property type, investment goal, and timeline — eliminating unqualified cold leads.",
  },
  {
    number: "03",
    title: "DuSeat Club Merit Ranking",
    description:
      "Visibility is earned through offer relevance, acceptance rate, response speed, and verified closed deals rather than ad spend or spam.",
  },
  {
    number: "04",
    title: "Keep 100% of Your Commission",
    description:
      "Commissions follow standard UAE brokerage practice directly between agent and investor. Duseat takes zero commission split on closed transactions.",
  },
];

const AGENT_PRINCIPLES = [
  {
    title: "Zero Cold Calling",
    description:
      "Chat opens only when an investor accepts your tailored offer — every conversation starts with verified intent.",
  },
  {
    title: "Cross-Border Reach Across 65+ Markets",
    description:
      "Connect directly with overseas buyers across Europe, Asia, GCC, Africa, North America, and Australia looking for UAE property.",
  },
  {
    title: "Start Free with 8 Monthly Offers",
    description:
      "Test real investor demand at AED 0/mo and upgrade to Pro, Elite, or Power Agent plans anytime as your pipeline scales.",
  },
];

const AGENT_FAQS = [
  {
    question: "Who can join Duseat as an agent?",
    answer:
      "Any licensed UAE real estate professional or brokerage operating under RERA regulations can join Duseat. All agents complete profile verification before submitting offers to maintain investor trust.",
  },
  {
    question: "Does Duseat take a cut of my brokerage commission?",
    answer:
      "No. Commissions follow standard UAE real estate practices and are agreed directly between the agent and investor outside the platform. Agents only pay for optional monthly subscription tiers.",
  },
  {
    question: "How does DuSeat Club ranking work?",
    answer:
      "Rankings evaluate offer relevance, investor acceptance rate, response speed, verified completed deals, and investor ratings — rewarding consistent quality over high-volume spam.",
  },
  {
    question: "When does direct chat open with an investor?",
    answer:
      "Direct in-app chat opens immediately once an investor reviews and accepts your tailored proposal, ensuring high-intent conversations with zero cold solicitation.",
  },
  {
    question: "Can I start on Duseat for free as an agent?",
    answer:
      "Yes. Duseat offers a Free plan with 8 offers per month and basic analytics so you can evaluate real investor demand before upgrading to Pro, Elite, or Power Agent.",
  },
];

function PillarIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
          <path
            d="M12 3L4 7v5c0 5.25 3.4 9.74 8 11 4.6-1.26 8-5.75 8-11V7l-8-4z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 12l2 2 4-4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
          <path
            d="M12 2.5l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.8-5.4 2.8 1-6.1-4.4-4.3 6.1-.9L12 2.5z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
          <path
            d="M4 7h16M4 12h10M4 17h7M17 15l2 2 4-4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function GlobalAgentsClient() {
  const { isDarkTheme } = useTheme();
  const [activeTabId, setActiveTabId] = useState<string>(
    AGENT_KB_TABS[0]?.id ?? ""
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeModule =
    AGENT_KB_TABS.find((tab) => tab.id === activeTabId) ?? AGENT_KB_TABS[0];

  const dubaiPhotoSrc = isDarkTheme
    ? "/images/hero-dubai-night.webp"
    : "/images/hero-dubai-day.webp";

  const surfaceCard = isDarkTheme
    ? "border-white/[0.08] bg-[#121215]"
    : "border-black/[0.06] bg-white";

  return (
    <div className="w-full pb-12">
      {/* 1. Kendi-Unified Breadcrumb + Centered Editorial Header + 2x2 Architectural Bento Mosaic */}
      <section className="mx-auto w-full max-w-[1200px] px-5 pt-6 min-[810px]:px-10 min-[810px]:pt-10">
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
              Investing in the UAE? Explore Global Investors &rarr;
            </Link>
          </div>

          <div className="mx-auto mt-10 max-w-[640px] text-center min-[810px]:mt-14">
            <h1 className="text-[34px] font-semibold leading-[1.08] tracking-[-0.038em] text-[#111111] dark:text-white min-[640px]:text-[42px] min-[960px]:text-[48px]">
              Close global UAE deals
              <br />
              without cold calling
            </h1>

            <p className="mt-5 text-[15.5px] font-normal leading-[1.6] tracking-[-0.012em] text-[#52525B] dark:text-white/65 min-[810px]:text-[16.5px]">
              Connect with verified international property investors across 65+
              countries. Receive structured UAE buying briefs, submit tailored
              proposals, and grow your reputation under RERA compliance.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/QR"
                className="inline-flex h-[42px] items-center gap-2 rounded-[8px] bg-[#00C2CB] px-5 text-[14px] font-semibold tracking-[-0.015em] text-[#041214] transition-colors hover:bg-[#01CCD2] active:scale-[0.98]"
              >
                <span>Join as a Verified Agent</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <a
                href="#agent-plans"
                className={`inline-flex h-[42px] items-center rounded-[8px] border px-4 text-[13.5px] font-medium transition-colors ${
                  isDarkTheme
                    ? "border-white/[0.12] text-white/80 hover:border-white/25 hover:text-white"
                    : "border-black/[0.1] text-[#27272A] hover:border-black/25 hover:text-[#111111]"
                }`}
              >
                Compare Agent Plans
              </a>
            </div>
          </div>
        </SmoothReveal>

        {/* 2x2 Architectural Bento Mosaic (Exact Unified Token Parity with /about & /globalinvestor) */}
        <div className="mt-12 grid grid-cols-1 gap-[12px] min-[900px]:mt-14 min-[900px]:h-[500px] min-[900px]:grid-cols-2">
          {/* Left Tall Architectural Photo Tile */}
          <motion.div
            initial={{ opacity: 0.001, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: PANEL_EASE }}
            className={`group relative h-[320px] overflow-hidden rounded-[16px] border min-[900px]:row-span-2 min-[900px]:h-full ${surfaceCard}`}
          >
            <Image
              src={dubaiPhotoSrc}
              alt="Dubai skyline representing RERA-verified UAE brokerage opportunities"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 594px"
              className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[135px] bg-gradient-to-t from-black/70 via-black/25 to-transparent"
            />
            <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-center justify-between gap-2 text-[12.5px] font-medium text-white">
              <span>Dubai &middot; Abu Dhabi &middot; Sharjah &middot; Ajman &middot; RAK</span>
              <span className="text-white/75">RERA Compliant Network</span>
            </div>
          </motion.div>

          {/* Right Top Tile: Real Duseat Agent Offer Screen + High-Intent Demand */}
          <motion.div
            initial={{ opacity: 0.001, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: PANEL_EASE }}
            className={`group relative flex h-[244px] items-stretch justify-between overflow-hidden rounded-[16px] border px-6 pt-6 transition-colors duration-200 hover:border-black/[0.14] dark:hover:border-white/[0.16] min-[900px]:h-auto ${surfaceCard}`}
          >
            <div className="flex max-w-[260px] flex-col justify-between pb-6">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#00A8B0] dark:text-[#01CCD2]">
                  High-Intent Briefs
                </p>
                <p className="mt-2 text-[34px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[#111111] dark:text-white min-[1040px]:text-[38px]">
                  100%
                </p>
                <p className="mt-1.5 text-[14px] font-medium text-[#52525B] dark:text-white/65">
                  Request-driven global investor leads
                </p>
              </div>

              <div className="text-[13px] font-medium text-[#52525B] dark:text-white/60">
                RERA Verified &middot; DuSeat Club
              </div>
            </div>

            <div className="relative flex w-[144px] shrink-0 items-start justify-end pt-1 min-[520px]:w-[168px]">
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
          </motion.div>

          {/* Right Bottom Contrast Dark Tile */}
          <motion.div
            initial={{ opacity: 0.001, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: PANEL_EASE }}
            className={`flex flex-col justify-between rounded-[16px] border p-6 text-white ${
              isDarkTheme
                ? "border-white/[0.1] bg-[#16171C]"
                : "border-black/[0.08] bg-[#111114]"
            }`}
          >
            <div className="flex items-center justify-between gap-4 text-[12.5px] font-medium text-white/55">
              <span>Agent Economics</span>
              <span className="tabular-nums text-white/75">
                Start Free &middot; 8 Offers / mo
              </span>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div>
                <p className="text-[34px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[#01CCD2] min-[1040px]:text-[40px]">
                  0%
                </p>
                <p className="mt-2 text-[14px] font-semibold text-white">
                  Commission Split Taken
                </p>
              </div>
              <div>
                <p className="text-[34px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-white min-[1040px]:text-[40px]">
                  75
                </p>
                <p className="mt-2 text-[14px] font-semibold text-white">
                  Monthly Offers on Power
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Centered Editorial Thesis + Quiet Action Card (Exact Match with /about) */}
      <section className="mx-auto mt-16 w-full max-w-[620px] px-5 min-[810px]:mt-24">
        <SmoothReveal y={16}>
          <h2 className="text-[24px] font-semibold leading-[1.22] tracking-[-0.032em] text-[#111111] dark:text-white min-[810px]:text-[28px]">
            Built for performance-driven UAE agents — not lead-buying volume.
          </h2>

          <p className="mt-5 text-[16px] font-normal leading-[1.68] tracking-[-0.012em] text-[#52525B] dark:text-white/68">
            Traditional portals sell the same unverified inquiry to dozens of
            brokers and reward whoever dials fastest. Duseat flips the model:
            global investors publish clear budgets, target communities, and ROI
            goals once, and RERA-licensed specialists compete with transparent,
            structured proposals.
          </p>

          <ul className="mt-8 divide-y divide-black/[0.07] border-y border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08]">
            {AGENT_PRINCIPLES.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3 py-4 text-[14.5px] leading-[1.58]"
              >
                <span className="mt-[3px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#00C2CB]/15 text-[#00A8B0] dark:text-[#01CCD2]">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2.5 6.3L4.8 8.6L9.5 3.6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>
                  <strong className="font-semibold text-[#111111] dark:text-white">
                    {item.title}:
                  </strong>{" "}
                  <span className="text-[#52525B] dark:text-white/65">
                    {item.description}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div
            className={`mt-9 rounded-[14px] border p-6 min-[810px]:p-7 ${surfaceCard}`}
          >
            <h3 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.028em] text-[#111111] dark:text-white min-[810px]:text-[22px]">
              Ready to receive qualified international buyer requests?
            </h3>
            <p className="mt-2 text-[14.5px] leading-[1.55] text-[#52525B] dark:text-white/60">
              Complete your RERA verification in the Duseat app and start
              submitting tailored offers on the Free tier today.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/QR"
                className="inline-flex h-[42px] items-center gap-2 rounded-[8px] bg-[#00C2CB] px-5 text-[14px] font-semibold tracking-[-0.015em] text-[#041214] transition-colors hover:bg-[#01CCD2] active:scale-[0.98]"
              >
                <span>Download Duseat</span>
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
                Full Agent Knowledge Base
              </Link>
            </div>
          </div>
        </SmoothReveal>
      </section>

      {/* 3. Interactive 7-Module Agent Playbook Explorer (Powered by Real AGENT_KB_TABS) */}
      <section
        id="agent-playbook"
        aria-label="Agent Operating Playbook"
        className="mx-auto mt-20 w-full max-w-[1200px] scroll-mt-24 px-5 min-[810px]:mt-24 min-[810px]:px-10"
      >
        <SmoothReveal>
          <div className="flex flex-col justify-between gap-4 border-t border-black/[0.08] pt-12 dark:border-white/[0.08] min-[860px]:flex-row min-[860px]:items-end">
            <h2 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[34px]">
              Agent operating playbook
            </h2>
            <p className="max-w-[400px] text-[15px] leading-[1.55] text-[#52525B] dark:text-white/60">
              Explore all {AGENT_KB_TABS.length} official modules — from writing
              winning proposals to DuSeat Club rankings and RERA compliance.
            </p>
          </div>
        </SmoothReveal>

        {/* Clean Rounded-[8px] Module Tabs */}
        <div
          role="tablist"
          aria-label="Agent playbook modules"
          className="mt-7 flex gap-1.5 overflow-x-auto border-b border-black/[0.08] pb-4 dark:border-white/[0.08] min-[1040px]:flex-wrap min-[1040px]:overflow-visible"
        >
          {AGENT_KB_TABS.map((tab) => {
            const isActive = tab.id === activeModule.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTabId(tab.id)}
                className={`relative shrink-0 cursor-pointer rounded-[8px] px-3.5 py-2 text-[13.5px] font-medium tracking-[-0.015em] transition-colors ${
                  isActive
                    ? isDarkTheme
                      ? "text-[#041214]"
                      : "text-white"
                    : isDarkTheme
                      ? "text-white/60 hover:bg-[#1C1C22] hover:text-white"
                      : "text-[#52525B] hover:bg-black/[0.04] hover:text-[#111111]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="agentModuleTab"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 36,
                    }}
                    className={`absolute inset-0 rounded-[8px] ${
                      isDarkTheme ? "bg-[#00C2CB]" : "bg-[#111111]"
                    }`}
                  />
                )}
                <span className="relative z-10">{tab.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Module Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeModule.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: PANEL_EASE }}
            className="mt-7"
          >
            <div className="grid grid-cols-1 gap-[12px] min-[760px]:grid-cols-2">
              {activeModule.blocks
                .filter((b) => Boolean(b.heading))
                .map((block, idx) => (
                  <div
                    key={`${activeModule.id}-${idx}`}
                    className={`flex flex-col justify-between rounded-[14px] border p-6 transition-colors duration-200 ${
                      isDarkTheme
                        ? "border-white/[0.08] bg-[#121215] hover:border-white/[0.15]"
                        : "border-black/[0.06] bg-white hover:border-black/[0.12]"
                    }`}
                  >
                    <div>
                      <span className="text-[11.5px] font-semibold tabular-nums text-[#00A8B0] dark:text-[#01CCD2]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-2 text-[17.5px] font-semibold leading-[1.3] tracking-[-0.025em] text-[#111111] dark:text-white">
                        {block.heading}
                      </h3>
                      <div className="mt-2.5 space-y-2">
                        {block.paragraphs.map((p, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-[14.5px] leading-[1.62] text-[#52525B] dark:text-white/65"
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
            </div>

            <div className="mt-5 flex justify-end">
              <Link
                href={DUSEAT_LINKS.kbAgent}
                className="text-[13.5px] font-semibold text-[#00A8B0] transition-colors hover:underline dark:text-[#01CCD2]"
              >
                Read complete documentation in Agent Knowledge Base &rarr;
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 4. Four Core Agent Pillars (Exact Unified Match with /about) */}
      <section className="mx-auto mt-20 w-full max-w-[1200px] px-5 min-[810px]:mt-24 min-[810px]:px-10">
        <SmoothReveal>
          <div className="flex flex-col justify-between gap-4 border-t border-black/[0.08] pt-12 dark:border-white/[0.08] min-[810px]:flex-row min-[810px]:items-end">
            <h2 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[34px]">
              Why top UAE agents choose Duseat
            </h2>
            <p className="max-w-[380px] text-[15px] leading-[1.55] text-[#52525B] dark:text-white/60">
              Merit-based visibility, structured buyer intent, and zero
              brokerage commission cuts.
            </p>
          </div>
        </SmoothReveal>

        <div className="mt-8 grid grid-cols-1 gap-[12px] min-[760px]:grid-cols-2">
          {AGENT_PILLARS.map((pillar, idx) => (
            <SmoothReveal key={pillar.title} delay={idx * 0.05} y={14}>
              <div
                className={`group flex h-full flex-col justify-between rounded-[14px] border p-6 transition-all duration-200 hover:-translate-y-0.5 min-[810px]:p-7 ${
                  isDarkTheme
                    ? "border-white/[0.08] bg-[#121215] hover:border-[#00C2CB]/35"
                    : "border-black/[0.06] bg-white hover:border-[#00C2CB]/45 hover:shadow-[0_10px_28px_rgba(0,0,0,0.04)]"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-[10px] transition-colors ${
                      isDarkTheme
                        ? "bg-[#1A1A20] text-[#01CCD2] group-hover:bg-[#00C2CB]/15"
                        : "bg-[#F4F5F7] text-[#00A8B0] group-hover:bg-[#00C2CB]/12"
                    }`}
                  >
                    <PillarIcon index={idx} />
                  </span>
                  <span className="text-[12.5px] font-semibold tabular-nums tracking-[0.04em] text-[#8E8E93] dark:text-white/35">
                    {pillar.number}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="text-[19px] font-semibold leading-[1.24] tracking-[-0.025em] text-[#111111] dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#52525B] dark:text-white/60">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </SmoothReveal>
          ))}
        </div>
      </section>

      {/* 5. Transparent Agent Subscription Plans (4-Column Unified Grid) */}
      <section
        id="agent-plans"
        aria-label="Agent Subscription Plans"
        className="mx-auto mt-20 w-full max-w-[1200px] scroll-mt-24 px-5 min-[810px]:mt-24 min-[810px]:px-10"
      >
        <SmoothReveal>
          <div className="flex flex-col justify-between gap-4 border-t border-black/[0.08] pt-12 dark:border-white/[0.08] min-[810px]:flex-row min-[810px]:items-end">
            <div>
              <h2 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[34px]">
                Simple, transparent agent plans
              </h2>
              <p className="mt-2 text-[15px] leading-[1.55] text-[#52525B] dark:text-white/60">
                Start free with 8 monthly offers. Upgrade anytime as your global
                deal flow grows.
              </p>
            </div>
            <span className="text-[13px] font-medium text-[#00A8B0] dark:text-[#01CCD2]">
              100% Free Forever for Investors
            </span>
          </div>
        </SmoothReveal>

        <div className="mt-8 grid grid-cols-1 gap-[12px] min-[640px]:grid-cols-2 min-[1060px]:grid-cols-4">
          {PRICING_PLANS.map((plan, idx) => {
            const isHighlighted = Boolean(plan.highlighted);
            return (
              <SmoothReveal key={plan.id} delay={idx * 0.05} y={14}>
                <div
                  className={`flex h-full flex-col justify-between rounded-[14px] border p-6 transition-all duration-200 hover:-translate-y-0.5 ${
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

                    <p
                      className={`mt-2 text-[13.5px] leading-[1.5] ${
                        isHighlighted
                          ? "text-white/65"
                          : "text-[#52525B] dark:text-white/60"
                      }`}
                    >
                      {plan.description}
                    </p>

                    <div className="mt-5 flex items-baseline gap-1">
                      <span
                        className={`text-[32px] font-semibold leading-none tracking-[-0.04em] tabular-nums ${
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

      {/* 6. Agent FAQ Accordion + UAE Developer Ticker */}
      <section className="mx-auto mt-20 w-full max-w-[1200px] px-5 min-[810px]:mt-24 min-[810px]:px-10">
        <div className="border-t border-black/[0.08] pt-12 dark:border-white/[0.08]">
          <div className="grid grid-cols-1 items-start gap-8 min-[960px]:grid-cols-12 min-[960px]:gap-12">
            <div className="min-[960px]:col-span-4">
              <h2 className="text-[24px] font-semibold leading-[1.15] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[28px]">
                Agent questions answered
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#52525B] dark:text-white/60">
                Verification, commissions, DuSeat Club rankings, and onboarding.
                Need brokerage support?{" "}
                <a
                  href={DUSEAT_LINKS.email}
                  className="font-medium text-[#00A8B0] hover:underline dark:text-[#01CCD2]"
                >
                  {DUSEAT_LINKS.emailText}
                </a>
                .
              </p>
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
        </div>
      </section>

      <section className="mt-16 border-t border-black/[0.06] pt-6 dark:border-white/[0.07] min-[810px]:mt-24">
        <p className="pt-2 text-center text-[12px] font-semibold uppercase tracking-[0.09em] text-[#8E8E93] dark:text-white/40">
          Inventory spanning leading UAE master developers
        </p>
        <PartnerTicker />
      </section>
    </div>
  );
}
