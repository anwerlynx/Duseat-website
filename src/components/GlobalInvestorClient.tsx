"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SmoothReveal } from "@/components/SmoothReveal";
import { useTheme } from "@/components/ThemeProvider";
import { DUSEAT_LINKS } from "@/data/content";
import {
  GLOBAL_INVESTOR_HUB,
  GLOBAL_REGIONS,
  type ContinentId,
  type CountryGuideEntry,
} from "@/data/global-and-developers";

const EASE = [0.16, 1, 0.3, 1] as const;

const ACCORDION_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 38,
  mass: 0.85,
};

const INVESTOR_METRICS = [
  { value: "65+", label: "Supported Countries" },
  { value: "0%", label: "Income & Capital Gains Tax" },
  { value: "100%", label: "Remote Freehold Ownership" },
  { value: "AED 0", label: "Platform Fee for Investors" },
];

const REMOTE_STEPS = [
  {
    number: "01",
    title: "Post your brief once",
    description:
      "Share your target emirate, budget, payment plan, and ROI goal in two minutes — your phone number stays completely private.",
  },
  {
    number: "02",
    title: "Compare RERA-verified offers",
    description:
      "Licensed UAE specialists compete with structured proposals side by side so you evaluate real numbers without sales pressure.",
  },
  {
    number: "03",
    title: "Close safely via DLD escrow",
    description:
      "Open in-app chat only with the agent you select and complete payments directly through regulated UAE bank escrow accounts.",
  },
];

export function GlobalInvestorClient() {
  const { isDarkTheme } = useTheme();
  const [activeRegionId, setActiveRegionId] = useState<ContinentId>("asia");
  const [selectedCountry, setSelectedCountry] =
    useState<CountryGuideEntry | null>(GLOBAL_REGIONS[0].countries[0] ?? null);
  const [countrySearch, setCountrySearch] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeRegion =
    GLOBAL_REGIONS.find((region) => region.id === activeRegionId) ??
    GLOBAL_REGIONS[0];

  const handleSelectRegion = (regionId: ContinentId) => {
    setActiveRegionId(regionId);
    const nextRegion = GLOBAL_REGIONS.find((r) => r.id === regionId);
    setSelectedCountry(nextRegion?.countries[0] ?? null);
    setOpenFaqIndex(0);
    setCountrySearch("");
  };

  // Inline filtered countries across all regions when searching, or active region when empty
  const displayedCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) {
      return activeRegion.countries.map((country) => ({
        regionId: activeRegion.id,
        regionName: activeRegion.name,
        country,
      }));
    }
    const hits: Array<{
      regionId: ContinentId;
      regionName: string;
      country: CountryGuideEntry;
    }> = [];
    for (const region of GLOBAL_REGIONS) {
      for (const country of region.countries) {
        if (
          country.name.toLowerCase().includes(q) ||
          region.name.toLowerCase().includes(q)
        ) {
          hits.push({
            regionId: region.id,
            regionName: region.name,
            country,
          });
        }
      }
    }
    return hits;
  }, [activeRegion, countrySearch]);

  const activeCountry = useMemo(() => {
    if (
      selectedCountry &&
      displayedCountries.some((item) => item.country.id === selectedCountry.id)
    ) {
      return selectedCountry;
    }
    return displayedCountries[0]?.country ?? null;
  }, [displayedCountries, selectedCountry]);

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
              Global Investors
            </span>
          </nav>

          <Link
            href={DUSEAT_LINKS.globalAgents}
            className="text-[13px] font-medium text-[#00A8B0] transition-colors hover:underline dark:text-[#01CCD2]"
          >
            For UAE Agents &rarr;
          </Link>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-6 min-[900px]:mt-10 min-[900px]:flex-row min-[900px]:items-end">
          <div className="max-w-[620px]">
            <h1 className="text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#111111] dark:text-white min-[640px]:text-[40px] min-[960px]:text-[46px]">
              Invest in Dubai from anywhere in the world
            </h1>
            <p className="mt-3.5 text-[15.5px] font-normal leading-[1.6] tracking-[-0.012em] text-[#52525B] dark:text-white/65">
              {GLOBAL_INVESTOR_HUB.heroSubtitle}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              href="/QR"
              className="inline-flex h-[42px] items-center gap-2 rounded-[8px] bg-[#00C2CB] px-5 text-[14px] font-semibold tracking-[-0.015em] text-[#041214] transition-colors hover:bg-[#01CCD2] active:scale-[0.98]"
            >
              <span>Start Free Request</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              href={DUSEAT_LINKS.kbInvestor}
              className={`inline-flex h-[42px] items-center rounded-[8px] border px-4 text-[13.5px] font-medium transition-colors ${
                isDarkTheme
                  ? "border-white/[0.12] text-white/80 hover:border-white/25 hover:text-white"
                  : "border-black/[0.1] text-[#27272A] hover:border-black/25 hover:text-[#111111]"
              }`}
            >
              Investor Guide
            </Link>
          </div>
        </div>

        {/* Clean 4-Metric Hairline Strip Directly on Canvas */}
        <dl className="mt-9 grid grid-cols-2 border-y border-black/[0.08] dark:border-white/[0.08] min-[760px]:grid-cols-4">
          {INVESTOR_METRICS.map((metric, idx) => (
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

      {/* 2. One Unified Country & Region Explorer (Zero Redundant Sections or Modals) */}
      <section
        id="region-explorer"
        aria-label="Country and Region Explorer"
        className="mt-14 scroll-mt-24 min-[810px]:mt-16"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-black/[0.08] pb-5 dark:border-white/[0.08] min-[900px]:flex-row min-[900px]:items-center">
          {/* 6 Continent Tabs */}
          <div
            role="tablist"
            aria-label="Select continent"
            className="flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden min-[960px]:flex-wrap min-[960px]:overflow-visible"
          >
            {GLOBAL_REGIONS.map((region) => {
              const isActive =
                !countrySearch.trim() && region.id === activeRegion.id;
              return (
                <button
                  key={region.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleSelectRegion(region.id)}
                  className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[8px] px-3.5 py-2 text-[13.5px] font-medium tracking-[-0.015em] transition-colors ${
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
                      layoutId="globalRegionTab"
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
                  <span className="relative z-10">{region.name}</span>
                  <span
                    className={`relative z-10 text-[11.5px] tabular-nums ${
                      isActive
                        ? isDarkTheme
                          ? "text-[#041214]/75"
                          : "text-white/75"
                        : "text-[#8E8E93] dark:text-white/35"
                    }`}
                  >
                    {region.countries.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Simple Inline Filter Input */}
          <div className="relative w-full min-[900px]:w-[250px]">
            <svg
              width="15"
              height="15"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#71717A] dark:text-white/40"
            >
              <path
                d="M9 15.5C12.5899 15.5 15.5 12.5899 15.5 9C15.5 5.41015 12.5899 2.5 9 2.5C5.41015 2.5 2.5 5.41015 2.5 9C2.5 12.5899 5.41015 15.5 9 15.5Z"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path
                d="M13.8 13.8L17.5 17.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="text"
              value={countrySearch}
              onChange={(e) => setCountrySearch(e.target.value)}
              placeholder="Find your country..."
              aria-label="Filter countries"
              className={`h-[40px] w-full rounded-[8px] border pl-9 pr-8 text-[13.5px] font-medium transition-colors focus:border-[#00C2CB] focus:outline-none ${
                isDarkTheme
                  ? "border-white/[0.1] bg-[#121215] text-white placeholder:text-white/35"
                  : "border-black/[0.08] bg-white text-[#111111] placeholder:text-[#A1A1AA]"
              }`}
            />
            {countrySearch && (
              <button
                type="button"
                onClick={() => setCountrySearch("")}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center text-[#71717A] hover:text-[#111111] dark:text-white/50 dark:hover:text-white"
              >
                &times;
              </button>
            )}
          </div>
        </div>

        {/* Clean 2-Column Workspace: Country Selector (Left) + Active Brief (Right) */}
        <div className="mt-7 grid grid-cols-1 items-start gap-6 min-[960px]:grid-cols-12 min-[960px]:gap-8">
          <div className="min-[960px]:col-span-7">
            <h2 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#111111] dark:text-white min-[810px]:text-[26px]">
              {countrySearch.trim()
                ? `Matching countries (${displayedCountries.length})`
                : `${activeRegion.name} investor corridors`}
            </h2>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-[#52525B] dark:text-white/60">
              {countrySearch.trim()
                ? "Select any country below to inspect its UAE buying pathway."
                : activeRegion.heroSubtitle}
            </p>

            {displayedCountries.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {displayedCountries.map(({ regionId, country }) => {
                  const isSelected = activeCountry?.id === country.id;
                  return (
                    <button
                      key={`${regionId}-${country.id}`}
                      type="button"
                      onClick={() => {
                        setActiveRegionId(regionId);
                        setSelectedCountry(country);
                      }}
                      className={`inline-flex cursor-pointer items-center rounded-[8px] border px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                        isSelected
                          ? "border-[#00C2CB] bg-[#00C2CB] text-[#041214]"
                          : isDarkTheme
                            ? "border-white/[0.08] bg-[#121215] text-white/75 hover:border-[#00C2CB]/45 hover:text-white"
                            : "border-black/[0.08] bg-white text-[#27272A] hover:border-[#00C2CB]/55 hover:text-[#111111]"
                      }`}
                    >
                      {country.name}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-6 py-4">
                <p className="text-[14.5px] text-[#71717A] dark:text-white/55">
                  No country matched &ldquo;{countrySearch}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setCountrySearch("")}
                  className="mt-2 cursor-pointer text-[13.5px] font-semibold text-[#00A8B0] hover:underline dark:text-[#01CCD2]"
                >
                  Reset search
                </button>
              </div>
            )}
          </div>

          {/* Right: Clean Active Country Summary Card */}
          <div className="min-[960px]:col-span-5">
            <AnimatePresence mode="wait">
              {activeCountry && (
                <motion.div
                  key={activeCountry.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className={`rounded-[14px] border p-6 min-[810px]:p-7 ${surfaceCard}`}
                >
                  <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#00A8B0] dark:text-[#01CCD2]">
                    {activeCountry.name} &rarr; UAE
                  </p>

                  <h3 className="mt-2 text-[19px] font-semibold leading-[1.28] tracking-[-0.025em] text-[#111111] dark:text-white">
                    {activeCountry.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#52525B] dark:text-white/65">
                    {activeCountry.subtitle}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-black/[0.07] pt-5 text-[13.5px] font-medium text-[#27272A] dark:border-white/[0.08] dark:text-white/75">
                    {[
                      "100% remote freehold title deed ownership",
                      "DLD escrow-regulated developer payments",
                      "Verified UAE agents — zero cold calls",
                    ].map((point) => (
                      <li key={point} className="flex items-center gap-2.5">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                          className="shrink-0 text-[#00C2CB]"
                        >
                          <path
                            d="M3.5 8.5L6.5 11.5L12.5 4.5"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/QR"
                    className="mt-6 inline-flex h-[42px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#00C2CB] px-5 text-[14px] font-semibold text-[#041214] transition-colors hover:bg-[#01CCD2] active:scale-[0.98]"
                  >
                    <span>Invest from {activeCountry.name}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. Simple 3-Step Remote Investing Flow (Clear UX — Zero Noise) */}
      <section className="mt-20 border-t border-black/[0.08] pt-14 dark:border-white/[0.08]">
        <SmoothReveal>
          <div className="flex flex-col justify-between gap-4 min-[810px]:flex-row min-[810px]:items-end">
            <h2 className="text-[26px] font-semibold leading-[1.14] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[32px]">
              How remote UAE investing works
            </h2>
            <Link
              href={DUSEAT_LINKS.developerList}
              className="text-[13.5px] font-semibold text-[#00A8B0] hover:underline dark:text-[#01CCD2]"
            >
              Browse Verified UAE Developers &rarr;
            </Link>
          </div>
        </SmoothReveal>

        <div className="mt-8 grid grid-cols-1 gap-[12px] min-[810px]:grid-cols-3">
          {REMOTE_STEPS.map((step, idx) => (
            <SmoothReveal key={step.number} delay={idx * 0.05} y={14}>
              <div
                className={`flex h-full flex-col justify-between rounded-[14px] border p-6 transition-colors duration-200 ${
                  isDarkTheme
                    ? "border-white/[0.08] bg-[#121215] hover:border-white/[0.15]"
                    : "border-black/[0.06] bg-white hover:border-black/[0.12]"
                }`}
              >
                <span className="text-[12.5px] font-semibold tabular-nums text-[#00A8B0] dark:text-[#01CCD2]">
                  {step.number}
                </span>
                <div className="mt-6">
                  <h3 className="text-[18px] font-semibold leading-[1.26] tracking-[-0.025em] text-[#111111] dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#52525B] dark:text-white/60">
                    {step.description}
                  </p>
                </div>
              </div>
            </SmoothReveal>
          ))}
        </div>
      </section>

      {/* 4. Focused Regional FAQ Accordion */}
      <section className="mt-20 border-t border-black/[0.08] pt-14 dark:border-white/[0.08]">
        <div className="grid grid-cols-1 items-start gap-8 min-[960px]:grid-cols-12 min-[960px]:gap-12">
          <div className="min-[960px]:col-span-4">
            <h2 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[30px]">
              {activeRegion.name} investor FAQs
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.6] text-[#52525B] dark:text-white/60">
              Clear answers on ownership, remote transfers, taxes, and Golden
              Visa eligibility. Need full legal &amp; escrow guides?
            </p>
            <Link
              href={DUSEAT_LINKS.kbInvestor}
              className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#00A8B0] hover:underline dark:text-[#01CCD2]"
            >
              <span>Open Investor Knowledge Base</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="divide-y divide-black/[0.07] border-y border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08] min-[960px]:col-span-8">
            {activeRegion.faqs.slice(0, 5).map((faq, index) => {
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
