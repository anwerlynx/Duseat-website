"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SmoothReveal } from "@/components/SmoothReveal";
import { useTheme } from "@/components/ThemeProvider";
import { DUSEAT_LINKS } from "@/data/content";
import {
  FEATURED_COUNTRIES,
  GLOBAL_INVESTOR_HUB,
  GLOBAL_REGIONS,
  type ContinentId,
  type CountryGuideEntry,
  type FeaturedCountrySpotlight,
} from "@/data/global-and-developers";

const PANEL_EASE = [0.22, 1, 0.36, 1] as const;

const ACCORDION_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 38,
  mass: 0.85,
};

export function GlobalInvestorClient() {
  const { isDarkTheme } = useTheme();
  const [activeRegionId, setActiveRegionId] = useState<ContinentId>("asia");
  const [selectedCountry, setSelectedCountry] =
    useState<CountryGuideEntry | null>(GLOBAL_REGIONS[0].countries[0] ?? null);
  const [countrySearch, setCountrySearch] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeSpotlight, setActiveSpotlight] =
    useState<FeaturedCountrySpotlight | null>(null);

  useEffect(() => {
    if (!activeSpotlight) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveSpotlight(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeSpotlight]);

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

  // Live cross-continent search across all 65+ country guides
  const searchResults = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return null;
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
  }, [countrySearch]);

  const handlePickSearchResult = (
    regionId: ContinentId,
    country: CountryGuideEntry
  ) => {
    setActiveRegionId(regionId);
    setSelectedCountry(country);
    setOpenFaqIndex(0);
    setCountrySearch("");
  };

  const handleJumpToContinent = (continentName: string) => {
    const matched = GLOBAL_REGIONS.find(
      (r) => r.name.toLowerCase() === continentName.toLowerCase()
    );
    if (matched) {
      setActiveSpotlight(null);
      handleSelectRegion(matched.id);
      const el = document.getElementById("region-explorer");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div className="w-full pb-8">
      {/* 1. Architectural Editorial Hero (Cohesive Swiss / Framer Design Language) */}
      <section className="mx-auto w-full max-w-[1180px] px-5 pt-4 min-[810px]:px-10 min-[810px]:pt-8">
        <SmoothReveal y={14}>
          {/* Quiet Breadcrumb & Corridor Status */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-[13px] font-medium text-[#71717A] dark:text-white/45"
            >
              <Link
                href="/"
                className="transition-colors hover:text-[#111111] dark:hover:text-white"
              >
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#111111] dark:text-white">
                Global Investors
              </span>
            </nav>

            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00A8B0] dark:text-[#01CCD2]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00C2CB]" />
              65+ Countries · 6 Continents
            </span>
          </div>

          {/* Editorial 12-Column Display Header */}
          <div className="mt-8 grid grid-cols-1 gap-7 min-[960px]:mt-10 min-[960px]:grid-cols-12 min-[960px]:items-end min-[960px]:gap-10">
            <div className="min-[960px]:col-span-7">
              <h1 className="text-[36px] font-semibold leading-[1.06] tracking-[-0.045em] text-[#111111] dark:text-white min-[600px]:text-[48px] min-[1024px]:text-[58px]">
                <span className="block">Invest in Dubai from</span>
                <span className="block text-[#00C2CB]">
                  anywhere in the world.
                </span>
              </h1>
            </div>

            <div className="flex flex-col items-start min-[960px]:col-span-5">
              <p className="text-[15.5px] font-normal leading-[1.6] tracking-[-0.01em] text-[#52525B] dark:text-white/65 min-[810px]:text-[16.5px]">
                {GLOBAL_INVESTOR_HUB.heroSubtitle}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href="/QR"
                  className="inline-flex h-[44px] items-center gap-2 rounded-full bg-[#00C2CB] px-6 text-[14px] font-semibold tracking-[-0.015em] text-white transition-all hover:bg-[#00AEB6] active:scale-[0.98]"
                >
                  <span>Post Investment Request</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <a
                  href="#region-explorer"
                  className={`inline-flex h-[44px] items-center rounded-full border px-5 text-[14px] font-medium tracking-[-0.015em] transition-colors ${
                    isDarkTheme
                      ? "border-white/12 text-white/80 hover:border-white/25 hover:text-white"
                      : "border-black/10 text-[#3F3F46] hover:border-black/25 hover:text-[#111111]"
                  }`}
                >
                  Explore 6 Continents
                </a>
              </div>
            </div>
          </div>

          {/* Clean Hairline Architectural Metrics Strip */}
          <div className="mt-10 grid grid-cols-2 border-y border-black/[0.07] dark:border-white/[0.08] min-[760px]:mt-12 min-[760px]:grid-cols-4">
            {GLOBAL_INVESTOR_HUB.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-5 min-[760px]:py-6 ${
                  idx % 2 === 1 ? "pl-5 min-[760px]:pl-7" : "pr-4"
                } ${
                  idx > 0
                    ? "min-[760px]:border-l min-[760px]:border-black/[0.07] min-[760px]:pl-7 dark:min-[760px]:border-white/[0.08]"
                    : ""
                } ${
                  idx >= 2
                    ? "border-t border-black/[0.07] dark:border-white/[0.08] min-[760px]:border-t-0"
                    : ""
                }`}
              >
                <p className="text-[26px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[#111111] dark:text-white min-[810px]:text-[32px]">
                  {stat.value}
                </p>
                <p className="mt-2 text-[13px] font-medium tracking-[-0.01em] text-[#71717A] dark:text-white/50">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </SmoothReveal>
      </section>

      {/* 2. Interactive 6-Continent & 65-Country Corridor Explorer */}
      <section
        id="region-explorer"
        aria-label="Global Region Explorer"
        className="mx-auto mt-14 w-full max-w-[1180px] scroll-mt-24 px-5 min-[810px]:mt-20 min-[810px]:px-10"
      >
        <SmoothReveal>
          <div className="flex flex-col justify-between gap-4 min-[810px]:flex-row min-[810px]:items-end">
            <div className="max-w-[580px]">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00A8B0] dark:text-[#01CCD2]">
                6-Continent Corridor Explorer
              </p>
              <h2 className="mt-2.5 text-[28px] font-semibold leading-[1.12] tracking-[-0.04em] text-[#111111] dark:text-white min-[810px]:text-[38px]">
                Tailored UAE property insights by region
              </h2>
            </div>

            {/* Instant Global Country Search */}
            <div className="relative w-full min-[810px]:w-[280px]">
              <svg
                width="15"
                height="15"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71717A] dark:text-white/40"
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
                placeholder="Search 65+ countries..."
                aria-label="Search country investor guides"
                className={`h-[42px] w-full rounded-full border pl-9 pr-8 text-[13.5px] font-medium transition-colors focus:border-[#00C2CB] focus:outline-none ${
                  isDarkTheme
                    ? "border-white/[0.1] bg-[#121215] text-white placeholder:text-white/35"
                    : "border-black/[0.08] bg-white text-[#111111] placeholder:text-[#A1A1AA]"
                }`}
              />
              {countrySearch && (
                <button
                  type="button"
                  onClick={() => setCountrySearch("")}
                  aria-label="Clear country search"
                  className="absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[#71717A] hover:text-[#111111] dark:text-white/50 dark:hover:text-white"
                >
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 3L9 9M9 3L3 9"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              )}

              {/* Instant Search Results Dropdown */}
              {searchResults && (
                <div
                  className={`absolute inset-x-0 top-[48px] z-30 max-h-[260px] overflow-y-auto rounded-[18px] border p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.18)] ${
                    isDarkTheme
                      ? "border-white/[0.1] bg-[#141418]"
                      : "border-black/[0.08] bg-white"
                  }`}
                >
                  {searchResults.length > 0 ? (
                    searchResults.map(({ regionId, regionName, country }) => (
                      <button
                        key={`${regionId}-${country.id}`}
                        type="button"
                        onClick={() =>
                          handlePickSearchResult(regionId, country)
                        }
                        className={`flex w-full cursor-pointer items-center justify-between rounded-[12px] px-3 py-2 text-left text-[13.5px] transition-colors ${
                          isDarkTheme
                            ? "text-white hover:bg-white/[0.07]"
                            : "text-[#111111] hover:bg-black/[0.04]"
                        }`}
                      >
                        <span className="font-medium">{country.name}</span>
                        <span className="text-[11.5px] text-[#71717A] dark:text-white/45">
                          {regionName}
                        </span>
                      </button>
                    ))
                  ) : (
                    <p className="px-3 py-3 text-[13px] text-[#71717A] dark:text-white/50">
                      No country guide matched &ldquo;{countrySearch}&rdquo;.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </SmoothReveal>

        {/* Clean Continent Tabs Bar (Directly on Canvas) */}
        <div
          role="tablist"
          aria-label="Select investor continent"
          className="mt-7 flex gap-1.5 overflow-x-auto border-b border-black/[0.07] pb-4 dark:border-white/[0.08] min-[960px]:flex-wrap min-[960px]:overflow-visible"
        >
          {GLOBAL_REGIONS.map((region) => {
            const isActive = region.id === activeRegion.id;
            return (
              <button
                key={region.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`region-panel-${region.id}`}
                onClick={() => handleSelectRegion(region.id)}
                className={`relative inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-medium tracking-[-0.015em] transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-[#52525B] hover:text-[#111111] dark:text-white/60 dark:hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="globalRegionPill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 36,
                    }}
                    className={`absolute inset-0 rounded-full ${
                      isDarkTheme ? "bg-[#00C2CB]" : "bg-[#111111]"
                    }`}
                  />
                )}
                <span className="relative z-10">{region.name}</span>
                <span
                  className={`relative z-10 text-[11.5px] tabular-nums ${
                    isActive
                      ? "text-white/75"
                      : "text-[#A1A1AA] dark:text-white/35"
                  }`}
                >
                  {region.countries.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Continent Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRegion.id}
            id={`region-panel-${activeRegion.id}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: PANEL_EASE }}
            className="mt-9 space-y-14"
          >
            {/* A. 2-Column Split: Country Selector Index (Left) + Live Country Brief Card (Right) */}
            <div className="grid grid-cols-1 items-start gap-8 min-[960px]:grid-cols-12 min-[960px]:gap-10">
              {/* Left 7 Cols: Region Brief & Clean Country Chips */}
              <div className="min-[960px]:col-span-7">
                <p className="text-[12.5px] font-medium text-[#71717A] dark:text-white/45">
                  {activeRegion.name} · {activeRegion.tagline}
                </p>
                <h3 className="mt-2 text-[24px] font-semibold leading-[1.18] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[30px]">
                  {activeRegion.heroTitle}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#52525B] dark:text-white/65">
                  {activeRegion.heroSubtitle}
                </p>

                {/* Country Index */}
                <div className="mt-7">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#8E8E93] dark:text-white/45">
                      Select a Country in {activeRegion.name} (
                      {activeRegion.countries.length})
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeRegion.countries.map((country) => {
                      const isSelected = selectedCountry?.id === country.id;
                      return (
                        <button
                          key={country.id}
                          type="button"
                          onClick={() => setSelectedCountry(country)}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-all ${
                            isSelected
                              ? "border-[#00C2CB] bg-[#00C2CB] text-white"
                              : isDarkTheme
                                ? "border-white/[0.09] bg-[#121215] text-white/75 hover:border-[#00C2CB]/45 hover:text-white"
                                : "border-black/[0.08] bg-white text-[#27272A] hover:border-[#00C2CB]/50 hover:text-[#00A8B0]"
                          }`}
                        >
                          <span>{country.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right 5 Cols: Live Selected Country Brief Card */}
              <div className="min-[960px]:col-span-5">
                <AnimatePresence mode="wait">
                  {selectedCountry && (
                    <motion.div
                      key={selectedCountry.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: PANEL_EASE }}
                      className={`rounded-[24px] border p-6 min-[810px]:p-7 ${
                        isDarkTheme
                          ? "border-white/[0.09] bg-[#121215]"
                          : "border-black/[0.07] bg-white shadow-[0_14px_38px_rgba(3,10,54,0.05)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#00A8B0] dark:text-[#01CCD2]">
                          {selectedCountry.name} Corridor
                        </span>
                        {selectedCountry.faqCount > 0 && (
                          <span className="text-[12px] font-medium tabular-nums text-[#8E8E93] dark:text-white/45">
                            {selectedCountry.faqCount} Verified FAQs
                          </span>
                        )}
                      </div>

                      <h4 className="mt-3 text-[19px] font-semibold leading-[1.3] tracking-[-0.025em] text-[#111111] dark:text-white">
                        {selectedCountry.title}
                      </h4>

                      <p className="mt-2.5 text-[14px] leading-[1.6] text-[#52525B] dark:text-white/65">
                        {selectedCountry.subtitle}
                      </p>

                      {/* 3 Clean Protection Checks */}
                      <ul className="mt-5 space-y-2 border-t border-black/[0.06] pt-4 text-[13px] font-medium text-[#3F3F46] dark:border-white/[0.08] dark:text-white/75">
                        {[
                          "100% Remote Freehold Ownership",
                          "DLD Escrow-Protected Transactions",
                          "Verified Agents · Zero Cold Calls",
                        ].map((point) => (
                          <li key={point} className="flex items-center gap-2">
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
                        className="mt-6 inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#00C2CB] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#00AEB6]"
                      >
                        <span>Invest from {selectedCountry.name}</span>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* B. Clean 2-Column Comparison: Cross-Border Friction vs Verified Duseat Workflow */}
            <div className="grid grid-cols-1 gap-5 min-[860px]:grid-cols-2">
              {/* Challenges Card */}
              <div
                className={`rounded-[24px] border p-7 min-[810px]:p-8 ${
                  isDarkTheme
                    ? "border-white/[0.08] bg-[#121215]"
                    : "border-black/[0.06] bg-white"
                }`}
              >
                <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#71717A] dark:text-white/45">
                  Cross-Border Friction
                </p>
                <h4 className="mt-2 text-[21px] font-semibold leading-[1.24] tracking-[-0.03em] text-[#111111] dark:text-white">
                  {activeRegion.challengesTitle}
                </h4>
                <ul className="mt-5 space-y-3">
                  {activeRegion.challenges.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14.5px] leading-[1.55] text-[#52525B] dark:text-white/65"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#A1A1AA] dark:bg-white/35"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Solutions Contrast Card */}
              <div
                className={`rounded-[24px] border p-7 text-white min-[810px]:p-8 ${
                  isDarkTheme
                    ? "border-[#00C2CB]/25 bg-[#16171C]"
                    : "border-black/[0.08] bg-[#111114]"
                }`}
              >
                <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#01CCD2]">
                  Verified Duseat Workflow
                </p>
                <h4 className="mt-2 text-[21px] font-semibold leading-[1.24] tracking-[-0.03em] text-white">
                  {activeRegion.solutionsTitle}
                </h4>
                <ul className="mt-5 space-y-3">
                  {activeRegion.solutions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14.5px] leading-[1.55] text-white/75"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className="mt-[3px] shrink-0 text-[#01CCD2]"
                      >
                        <path
                          d="M3.5 8.5L6.5 11.5L12.5 4.5"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* C. Numbered 4-Column Hairline Strip: Why Dubai for {Region} */}
            <div className="border-t border-black/[0.07] pt-10 dark:border-white/[0.08]">
              <div className="flex flex-col justify-between gap-2 min-[720px]:flex-row min-[720px]:items-end">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00A8B0] dark:text-[#01CCD2]">
                    Why Dubai for {activeRegion.name}
                  </p>
                  <h4 className="mt-1.5 text-[24px] font-semibold tracking-[-0.035em] text-[#111111] dark:text-white">
                    Core Investment Fundamentals
                  </h4>
                </div>
                <Link
                  href="/developer"
                  className="text-[13.5px] font-semibold text-[#00A8B0] transition-colors hover:text-[#111111] dark:text-[#01CCD2] dark:hover:text-white"
                >
                  Browse UAE Master Developers &rarr;
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-7 min-[640px]:grid-cols-2 min-[1040px]:grid-cols-4 min-[1040px]:gap-8">
                {activeRegion.whyDubaiHighlights.map((highlight, idx) => (
                  <div
                    key={highlight.title}
                    className="border-t border-black/[0.07] pt-5 dark:border-white/[0.08]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-semibold tabular-nums text-[#00C2CB]">
                        0{idx + 1}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8E8E93] dark:text-white/40">
                        {highlight.tag}
                      </span>
                    </div>
                    <h5 className="mt-3 text-[17px] font-semibold leading-[1.3] tracking-[-0.025em] text-[#111111] dark:text-white">
                      {highlight.title}
                    </h5>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#52525B] dark:text-white/60">
                      {highlight.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* D. Chrom-Style Sticky 2-Column Regional FAQ Accordion (Directly on Canvas) */}
            <div className="border-t border-black/[0.07] pt-12 dark:border-white/[0.08]">
              <div className="grid grid-cols-1 items-start gap-9 min-[960px]:grid-cols-12 min-[960px]:gap-14">
                <div className="min-[960px]:col-span-4">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00A8B0] dark:text-[#01CCD2]">
                    {activeRegion.name} FAQs
                  </p>
                  <h4 className="mt-2.5 text-[28px] font-semibold leading-[1.12] tracking-[-0.04em] text-[#111111] dark:text-white min-[810px]:text-[34px]">
                    Questions {activeRegion.name} investors ask most
                  </h4>
                  <p className="mt-3 text-[14.5px] leading-[1.6] text-[#52525B] dark:text-white/60">
                    Legal, tax, remote-closing, and verification answers for
                    cross-border buyers from {activeRegion.name}. Need bespoke
                    guidance? Email{" "}
                    <a
                      href={DUSEAT_LINKS.email}
                      className="font-semibold text-[#111111] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#00C2CB] dark:text-white dark:decoration-white/30 dark:hover:text-[#01CCD2]"
                    >
                      {DUSEAT_LINKS.emailText}
                    </a>
                    .
                  </p>
                </div>

                <div className="divide-y divide-black/[0.07] border-t border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08] min-[960px]:col-span-8">
                  {activeRegion.faqs.map((faq, index) => {
                    const isOpen = openFaqIndex === index;
                    return (
                      <div key={faq.question}>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenFaqIndex(isOpen ? null : index)
                          }
                          aria-expanded={isOpen}
                          className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                        >
                          <span className="text-[16px] font-medium leading-[1.35] tracking-[-0.02em] text-[#111111] dark:text-white min-[810px]:text-[17px]">
                            {faq.question}
                          </span>
                          <motion.span
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={ACCORDION_SPRING}
                            aria-hidden="true"
                            className="flex h-6 w-6 shrink-0 items-center justify-center text-[#52525B] dark:text-white/65"
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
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
                              <p className="pb-5 pr-8 text-[14.5px] leading-[1.65] text-[#52525B] dark:text-white/65">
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
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 3. Flagship Investor Corridors (Clean Minimalist 3-Column Grid + Interactive Modal) */}
      <section
        aria-label="Flagship Investor Corridors"
        className="mx-auto mt-20 w-full max-w-[1180px] px-5 min-[810px]:mt-28 min-[810px]:px-10"
      >
        <SmoothReveal>
          <div className="border-t border-black/[0.08] pt-14 dark:border-white/[0.08] min-[810px]:pt-16">
            <div className="flex flex-col justify-between gap-4 min-[810px]:flex-row min-[810px]:items-end">
              <div className="max-w-[580px]">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00A8B0] dark:text-[#01CCD2]">
                  Flagship Investor Corridors
                </p>
                <h2 className="mt-2.5 text-[28px] font-semibold leading-[1.12] tracking-[-0.04em] text-[#111111] dark:text-white min-[810px]:text-[38px]">
                  Highest-demand inbound markets
                </h2>
              </div>
              <p className="max-w-[380px] text-[14.5px] leading-[1.6] text-[#52525B] dark:text-white/60">
                Click any flagship corridor to inspect its market brief, key
                protections, and top investor Q&amp;A.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-4 min-[680px]:grid-cols-2 min-[1040px]:grid-cols-3 min-[1040px]:gap-5">
              {FEATURED_COUNTRIES.map((spotlight) => (
                <article
                  key={spotlight.id}
                  onClick={() => setActiveSpotlight(spotlight)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveSpotlight(spotlight);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Inspect ${spotlight.country} investor corridor brief`}
                  className={`group flex cursor-pointer flex-col justify-between rounded-[22px] border p-6 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#00C2CB]/50 ${
                    isDarkTheme
                      ? "border-white/[0.08] bg-[#121215] hover:border-[#00C2CB]/40 hover:bg-[#16161B]"
                      : "border-black/[0.06] bg-white hover:-translate-y-0.5 hover:border-[#00C2CB]/35 hover:shadow-[0_18px_40px_rgba(3,10,54,0.06)]"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#00A8B0] dark:text-[#01CCD2]">
                          {spotlight.continent} · {spotlight.faqCount} FAQs
                        </p>
                        <h3 className="mt-1.5 text-[21px] font-semibold tracking-[-0.03em] text-[#111111] dark:text-white">
                          {spotlight.country}
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                          isDarkTheme
                            ? "border-white/[0.1] text-white/60 group-hover:border-[#00C2CB] group-hover:bg-[#00C2CB] group-hover:text-white"
                            : "border-black/[0.08] text-[#52525B] group-hover:border-[#00C2CB] group-hover:bg-[#00C2CB] group-hover:text-white"
                        }`}
                      >
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 14 14"
                          fill="none"
                        >
                          <path
                            d="M3.5 10.5L10.5 3.5M10.5 3.5H4.75M10.5 3.5V9.25"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>

                    <p className="mt-3 line-clamp-2 text-[14.5px] leading-[1.58] text-[#52525B] dark:text-white/65">
                      {spotlight.keyInsight}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-black/[0.06] pt-4 dark:border-white/[0.07]">
                    <p className="truncate text-[12.5px] font-medium text-[#71717A] dark:text-white/50">
                      {spotlight.whyDubaiTags.join(" · ")}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </SmoothReveal>
      </section>

      {/* 4. Interactive Country Corridor Brief Modal */}
      <AnimatePresence>
        {activeSpotlight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveSpotlight(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[6px]"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="corridor-modal-title"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-[560px] overflow-hidden rounded-[26px] border p-6 shadow-[0_30px_80px_rgba(0,0,0,0.32)] min-[640px]:p-8 ${
                isDarkTheme
                  ? "border-white/[0.1] bg-[#121215] text-white"
                  : "border-black/[0.08] bg-white text-[#111111]"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#00A8B0] dark:text-[#01CCD2]">
                    {activeSpotlight.continent} Corridor ·{" "}
                    {activeSpotlight.badge}
                  </p>
                  <h2
                    id="corridor-modal-title"
                    className="mt-1.5 text-[24px] font-semibold tracking-[-0.03em] text-[#111111] dark:text-white"
                  >
                    Invest in Dubai from {activeSpotlight.country}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveSpotlight(null)}
                  aria-label="Close corridor brief"
                  className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                    isDarkTheme
                      ? "border-white/12 text-white/70 hover:bg-white/10 hover:text-white"
                      : "border-black/10 text-[#52525B] hover:bg-black/5 hover:text-[#111111]"
                  }`}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              <p className="mt-4 text-[15px] font-medium leading-[1.55] text-[#111111] dark:text-white/90">
                {activeSpotlight.keyInsight}
              </p>

              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#52525B] dark:text-white/65">
                {activeSpotlight.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeSpotlight.whyDubaiTags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full border px-3 py-1 text-[12px] font-medium ${
                      isDarkTheme
                        ? "border-white/[0.1] bg-[#1A1A20] text-white/85"
                        : "border-black/[0.07] bg-[#F4F5F7] text-[#27272A]"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {activeSpotlight.topFaq.question && (
                <div
                  className={`mt-5 rounded-[18px] border p-4 ${
                    isDarkTheme
                      ? "border-white/[0.08] bg-[#17171C]"
                      : "border-black/[0.06] bg-[#F8F9FA]"
                  }`}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#00A8B0] dark:text-[#01CCD2]">
                    Top Investor Question
                  </p>
                  <p className="mt-1.5 text-[14px] font-semibold text-[#111111] dark:text-white">
                    {activeSpotlight.topFaq.question}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#52525B] dark:text-white/65">
                    {activeSpotlight.topFaq.answer}
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-2.5 min-[480px]:flex-row">
                <Link
                  href="/QR"
                  className="inline-flex h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#00C2CB] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#00AEB6]"
                >
                  <span>Invest from {activeSpotlight.country}</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    handleJumpToContinent(activeSpotlight.continent)
                  }
                  className={`inline-flex h-[46px] cursor-pointer items-center justify-center rounded-full border px-5 text-[13.5px] font-semibold transition-colors ${
                    isDarkTheme
                      ? "border-white/14 text-white/80 hover:border-white/25 hover:text-white"
                      : "border-black/10 text-[#3F3F46] hover:border-black/25 hover:text-[#111111]"
                  }`}
                >
                  {activeSpotlight.continent} Hub
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
