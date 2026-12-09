"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SmoothReveal } from "@/components/SmoothReveal";
import { PartnerTicker } from "@/components/PartnerTicker";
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

const PANEL_EASE = [0.16, 1, 0.3, 1] as const;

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
                Global Investors
              </span>
            </nav>

            <Link
              href={DUSEAT_LINKS.globalAgents}
              className="text-[13px] font-medium text-[#00A8B0] transition-colors hover:underline dark:text-[#01CCD2]"
            >
              Are you a UAE Agent? Explore Global Agents &rarr;
            </Link>
          </div>

          <div className="mx-auto mt-10 max-w-[640px] text-center min-[810px]:mt-14">
            <h1 className="text-[34px] font-semibold leading-[1.08] tracking-[-0.038em] text-[#111111] dark:text-white min-[640px]:text-[42px] min-[960px]:text-[48px]">
              Invest in Dubai from
              <br />
              anywhere in the world
            </h1>

            <p className="mt-5 text-[15.5px] font-normal leading-[1.6] tracking-[-0.012em] text-[#52525B] dark:text-white/65 min-[810px]:text-[16.5px]">
              {GLOBAL_INVESTOR_HUB.heroSubtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/QR"
                className="inline-flex h-[42px] items-center gap-2 rounded-[8px] bg-[#00C2CB] px-5 text-[14px] font-semibold tracking-[-0.015em] text-[#041214] transition-colors hover:bg-[#01CCD2] active:scale-[0.98]"
              >
                <span>Post Investment Request</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <a
                href="#region-explorer"
                className={`inline-flex h-[42px] items-center rounded-[8px] border px-4 text-[13.5px] font-medium transition-colors ${
                  isDarkTheme
                    ? "border-white/[0.12] text-white/80 hover:border-white/25 hover:text-white"
                    : "border-black/[0.1] text-[#27272A] hover:border-black/25 hover:text-[#111111]"
                }`}
              >
                Explore 65+ Country Guides
              </a>
            </div>
          </div>
        </SmoothReveal>

        {/* 2x2 Architectural Bento Mosaic (Exact Unified Token Parity with /about) */}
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
              alt="Dubai skyline representing cross-border UAE real estate ownership"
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
              <span>65+ Countries &middot; 6 Continents</span>
              <span className="text-white/75">100% Remote Freehold</span>
            </div>
          </motion.div>

          {/* Right Top Tile: Real Duseat Investor Goal Screen + Global Metrics */}
          <motion.div
            initial={{ opacity: 0.001, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: PANEL_EASE }}
            className={`group relative flex h-[244px] items-stretch justify-between overflow-hidden rounded-[16px] border px-6 pt-6 transition-colors duration-200 hover:border-black/[0.14] dark:hover:border-white/[0.16] min-[900px]:h-auto ${surfaceCard}`}
          >
            <div className="flex max-w-[260px] flex-col justify-between pb-6">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#00A8B0] dark:text-[#01CCD2]">
                  Cross-Border Access
                </p>
                <p className="mt-2 text-[34px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[#111111] dark:text-white min-[1040px]:text-[38px]">
                  65+
                </p>
                <p className="mt-1.5 text-[14px] font-medium text-[#52525B] dark:text-white/65">
                  Country-specific UAE buying corridors
                </p>
              </div>

              <div className="text-[13px] font-medium text-[#52525B] dark:text-white/60">
                100% DLD Escrow &middot; Zero Cold Calls
              </div>
            </div>

            <div className="relative flex w-[144px] shrink-0 items-start justify-end pt-1 min-[520px]:w-[168px]">
              <Image
                src="/images/duseat/screen-5.webp"
                alt="Duseat app investor request goal selection screen"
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
              <span>UAE Tax &amp; Residency</span>
              <span className="tabular-nums text-white/75">
                Golden Visa &ge; AED 2M
              </span>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div>
                <p className="text-[34px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[#01CCD2] min-[1040px]:text-[40px]">
                  0%
                </p>
                <p className="mt-2 text-[14px] font-semibold text-white">
                  Rental &amp; Capital Gains Tax
                </p>
              </div>
              <div>
                <p className="text-[34px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-white min-[1040px]:text-[40px]">
                  AED 0
                </p>
                <p className="mt-2 text-[14px] font-semibold text-white">
                  Platform Fee for Investors
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Interactive 6-Continent & 65+ Country Corridor Explorer */}
      <section
        id="region-explorer"
        aria-label="Global Region Explorer"
        className="mx-auto mt-16 w-full max-w-[1200px] scroll-mt-24 px-5 min-[810px]:mt-24 min-[810px]:px-10"
      >
        <SmoothReveal>
          <div className="flex flex-col justify-between gap-5 border-t border-black/[0.08] pt-12 dark:border-white/[0.08] min-[860px]:flex-row min-[860px]:items-end">
            <div className="max-w-[560px]">
              <h2 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[34px]">
                Explore 6 continents &amp; 65+ markets
              </h2>
              <p className="mt-2 text-[15px] leading-[1.55] text-[#52525B] dark:text-white/60">
                Select your region or search your country to view tailored UAE
                investing workflows, banking notes, and verified FAQs.
              </p>
            </div>

            {/* Instant Global Country Search */}
            <div className="relative w-full min-[860px]:w-[280px]">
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
                placeholder="Search 65+ countries..."
                aria-label="Search country investor guides"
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
                  aria-label="Clear country search"
                  className="absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[#71717A] hover:text-[#111111] dark:text-white/50 dark:hover:text-white"
                >
                  &times;
                </button>
              )}

              {searchResults && (
                <div
                  className={`absolute inset-x-0 top-[46px] z-30 max-h-[260px] overflow-y-auto rounded-[12px] border p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.18)] ${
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
                        className={`flex w-full cursor-pointer items-center justify-between rounded-[8px] px-3 py-2 text-left text-[13.5px] transition-colors ${
                          isDarkTheme
                            ? "text-white hover:bg-[#1E1F26]"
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

        {/* Unified Kendi Rounded-[8px] Continent Tabs Bar */}
        <div
          role="tablist"
          aria-label="Select investor continent"
          className="mt-7 flex gap-1.5 overflow-x-auto border-b border-black/[0.08] pb-4 dark:border-white/[0.08] min-[960px]:flex-wrap min-[960px]:overflow-visible"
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
                className={`relative inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-[8px] px-3.5 py-2 text-[13.5px] font-medium tracking-[-0.015em] transition-colors ${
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
            className="mt-8 space-y-12"
          >
            {/* A. 2-Column Split: Country Selector Index + Live Selected Country Brief */}
            <div className="grid grid-cols-1 items-start gap-[12px] min-[960px]:grid-cols-12">
              <div
                className={`rounded-[14px] border p-6 min-[810px]:p-7 min-[960px]:col-span-7 ${surfaceCard}`}
              >
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#00A8B0] dark:text-[#01CCD2]">
                  {activeRegion.name} &middot; {activeRegion.tagline}
                </p>
                <h3 className="mt-2 text-[22px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#111111] dark:text-white min-[810px]:text-[26px]">
                  {activeRegion.heroTitle}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#52525B] dark:text-white/65">
                  {activeRegion.heroSubtitle}
                </p>

                <div className="mt-6 border-t border-black/[0.07] pt-5 dark:border-white/[0.08]">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#8E8E93] dark:text-white/40">
                    Select Country ({activeRegion.countries.length})
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activeRegion.countries.map((country) => {
                      const isSelected = selectedCountry?.id === country.id;
                      return (
                        <button
                          key={country.id}
                          type="button"
                          onClick={() => setSelectedCountry(country)}
                          className={`inline-flex cursor-pointer items-center rounded-[8px] border px-3 py-1.5 text-[13px] font-medium transition-colors ${
                            isSelected
                              ? "border-[#00C2CB] bg-[#00C2CB] text-[#041214]"
                              : isDarkTheme
                                ? "border-white/[0.09] bg-[#18181D] text-white/75 hover:border-[#00C2CB]/45 hover:text-white"
                                : "border-black/[0.08] bg-[#F6F6F7] text-[#27272A] hover:border-[#00C2CB]/55 hover:text-[#111111]"
                          }`}
                        >
                          {country.name}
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
                      className={`rounded-[14px] border p-6 min-[810px]:p-7 ${surfaceCard}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#00A8B0] dark:text-[#01CCD2]">
                          {selectedCountry.name} Corridor
                        </span>
                        {selectedCountry.faqCount > 0 && (
                          <span className="text-[12px] font-medium tabular-nums text-[#8E8E93] dark:text-white/45">
                            {selectedCountry.faqCount} Verified FAQs
                          </span>
                        )}
                      </div>

                      <h4 className="mt-2.5 text-[19px] font-semibold leading-[1.28] tracking-[-0.025em] text-[#111111] dark:text-white">
                        {selectedCountry.title}
                      </h4>

                      <p className="mt-2.5 text-[14px] leading-[1.6] text-[#52525B] dark:text-white/65">
                        {selectedCountry.subtitle}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-black/[0.07] pt-4 text-[13.5px] font-medium text-[#27272A] dark:border-white/[0.08] dark:text-white/75">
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
                        className="mt-6 inline-flex h-[42px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#00C2CB] px-5 text-[14px] font-semibold text-[#041214] transition-colors hover:bg-[#01CCD2] active:scale-[0.98]"
                      >
                        <span>Invest from {selectedCountry.name}</span>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* B. 2-Column Comparison: Cross-Border Friction vs Verified Duseat Workflow */}
            <div className="grid grid-cols-1 gap-[12px] min-[860px]:grid-cols-2">
              <div
                className={`rounded-[14px] border p-6 min-[810px]:p-7 ${surfaceCard}`}
              >
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#71717A] dark:text-white/45">
                  Cross-Border Friction
                </p>
                <h4 className="mt-2 text-[20px] font-semibold leading-[1.24] tracking-[-0.03em] text-[#111111] dark:text-white">
                  {activeRegion.challengesTitle}
                </h4>
                <ul className="mt-5 space-y-2.5">
                  {activeRegion.challenges.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14.5px] leading-[1.58] text-[#52525B] dark:text-white/65"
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

              <div
                className={`rounded-[14px] border p-6 text-white min-[810px]:p-7 ${
                  isDarkTheme
                    ? "border-white/[0.1] bg-[#16171C]"
                    : "border-black/[0.08] bg-[#111114]"
                }`}
              >
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#01CCD2]">
                  Verified Duseat Workflow
                </p>
                <h4 className="mt-2 text-[20px] font-semibold leading-[1.24] tracking-[-0.03em] text-white">
                  {activeRegion.solutionsTitle}
                </h4>
                <ul className="mt-5 space-y-2.5">
                  {activeRegion.solutions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14.5px] leading-[1.58] text-white/75"
                    >
                      <svg
                        width="15"
                        height="15"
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

            {/* C. 4-Column Numbered Fundamentals Cards (Exact Match with /about Pillars) */}
            <div>
              <div className="flex flex-col justify-between gap-2 min-[720px]:flex-row min-[720px]:items-end">
                <h4 className="text-[22px] font-semibold tracking-[-0.03em] text-[#111111] dark:text-white min-[810px]:text-[26px]">
                  Why Dubai for {activeRegion.name}
                </h4>
                <Link
                  href="/developer"
                  className="text-[13.5px] font-semibold text-[#00A8B0] transition-colors hover:underline dark:text-[#01CCD2]"
                >
                  Browse UAE Master Developers &rarr;
                </Link>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-[12px] min-[640px]:grid-cols-2 min-[1040px]:grid-cols-4">
                {activeRegion.whyDubaiHighlights.map((highlight, idx) => (
                  <div
                    key={highlight.title}
                    className={`flex flex-col justify-between rounded-[14px] border p-5 transition-all duration-200 hover:-translate-y-0.5 ${
                      isDarkTheme
                        ? "border-white/[0.08] bg-[#121215] hover:border-[#00C2CB]/35"
                        : "border-black/[0.06] bg-white hover:border-[#00C2CB]/45 hover:shadow-[0_10px_28px_rgba(0,0,0,0.04)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-semibold tabular-nums text-[#00A8B0] dark:text-[#01CCD2]">
                        0{idx + 1}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8E8E93] dark:text-white/40">
                        {highlight.tag}
                      </span>
                    </div>
                    <div className="mt-6">
                      <h5 className="text-[16.5px] font-semibold leading-[1.28] tracking-[-0.025em] text-[#111111] dark:text-white">
                        {highlight.title}
                      </h5>
                      <p className="mt-2 text-[13.5px] leading-[1.58] text-[#52525B] dark:text-white/60">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* D. Clean 2-Column Regional FAQ Accordion */}
            <div className="border-t border-black/[0.08] pt-10 dark:border-white/[0.08]">
              <div className="grid grid-cols-1 items-start gap-8 min-[960px]:grid-cols-12 min-[960px]:gap-12">
                <div className="min-[960px]:col-span-4">
                  <h4 className="text-[24px] font-semibold leading-[1.15] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[28px]">
                    Questions {activeRegion.name} investors ask most
                  </h4>
                  <p className="mt-3 text-[14.5px] leading-[1.6] text-[#52525B] dark:text-white/60">
                    Legal, tax, remote-closing, and verification answers for
                    buyers from {activeRegion.name}. Need bespoke guidance?{" "}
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
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 3. Flagship Investor Corridors (3-Column Unified Cards + Modal) */}
      <section
        aria-label="Flagship Investor Corridors"
        className="mx-auto mt-20 w-full max-w-[1200px] px-5 min-[810px]:mt-24 min-[810px]:px-10"
      >
        <SmoothReveal>
          <div className="border-t border-black/[0.08] pt-12 dark:border-white/[0.08]">
            <div className="flex flex-col justify-between gap-4 min-[810px]:flex-row min-[810px]:items-end">
              <h2 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[34px]">
                Highest-demand inbound markets
              </h2>
              <p className="max-w-[380px] text-[15px] leading-[1.55] text-[#52525B] dark:text-white/60">
                Select any flagship corridor to inspect its brief, key
                protections, and top investor Q&amp;A.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-[12px] min-[680px]:grid-cols-2 min-[1040px]:grid-cols-3">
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
                  className={`group flex cursor-pointer flex-col justify-between rounded-[14px] border p-6 text-left transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#00C2CB]/50 ${
                    isDarkTheme
                      ? "border-white/[0.08] bg-[#121215] hover:border-[#00C2CB]/40"
                      : "border-black/[0.06] bg-white hover:border-[#00C2CB]/45 hover:shadow-[0_10px_28px_rgba(0,0,0,0.04)]"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#00A8B0] dark:text-[#01CCD2]">
                          {spotlight.continent} &middot; {spotlight.faqCount} FAQs
                        </p>
                        <h3 className="mt-1.5 text-[20px] font-semibold tracking-[-0.03em] text-[#111111] dark:text-white">
                          {spotlight.country}
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border transition-colors duration-200 ${
                          isDarkTheme
                            ? "border-white/[0.1] text-white/60 group-hover:border-[#00C2CB] group-hover:bg-[#00C2CB] group-hover:text-[#041214]"
                            : "border-black/[0.08] text-[#52525B] group-hover:border-[#00C2CB] group-hover:bg-[#00C2CB] group-hover:text-[#041214]"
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

                  <div className="mt-5 border-t border-black/[0.06] pt-3.5 dark:border-white/[0.07]">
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

      {/* 4. UAE Developer Marquee + Quiet Ecosystem Cross-Links */}
      <section className="mt-16 border-t border-black/[0.06] pt-6 dark:border-white/[0.07] min-[810px]:mt-24">
        <p className="pt-2 text-center text-[12px] font-semibold uppercase tracking-[0.09em] text-[#8E8E93] dark:text-white/40">
          Direct access to tier-one UAE master developers
        </p>
        <PartnerTicker />
      </section>

      <section className="mx-auto mt-8 w-full max-w-[1200px] px-5 min-[810px]:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.08] pt-6 text-[13.5px] font-medium dark:border-white/[0.08]">
          <p className="text-[#71717A] dark:text-white/45">
            Looking for deeper UAE buying documentation or agent onboarding?
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href={DUSEAT_LINKS.kbInvestor}
              className="text-[#00A8B0] hover:underline dark:text-[#01CCD2]"
            >
              Investor Knowledge Base
            </Link>
            <Link
              href={DUSEAT_LINKS.globalAgents}
              className="text-[#00A8B0] hover:underline dark:text-[#01CCD2]"
            >
              Global Agents Hub
            </Link>
            <Link
              href={DUSEAT_LINKS.developerList}
              className="text-[#52525B] transition-colors hover:text-[#111111] dark:text-white/60 dark:hover:text-white"
            >
              UAE Developers
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Interactive Country Corridor Brief Modal */}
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
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: PANEL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-[560px] overflow-hidden rounded-[16px] border p-6 shadow-[0_30px_80px_rgba(0,0,0,0.32)] min-[640px]:p-8 ${
                isDarkTheme
                  ? "border-white/[0.1] bg-[#121215] text-white"
                  : "border-black/[0.08] bg-white text-[#111111]"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#00A8B0] dark:text-[#01CCD2]">
                    {activeSpotlight.continent} Corridor &middot;{" "}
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
                  className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border transition-colors ${
                    isDarkTheme
                      ? "border-white/12 text-white/70 hover:bg-[#1E1F26] hover:text-white"
                      : "border-black/10 text-[#52525B] hover:bg-black/5 hover:text-[#111111]"
                  }`}
                >
                  &times;
                </button>
              </div>

              <p className="mt-4 text-[15px] font-medium leading-[1.55] text-[#111111] dark:text-white/90">
                {activeSpotlight.keyInsight}
              </p>

              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#52525B] dark:text-white/65">
                {activeSpotlight.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {activeSpotlight.whyDubaiTags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-[6px] border px-2.5 py-1 text-[12px] font-medium ${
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
                  className={`mt-5 rounded-[12px] border p-4 ${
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
                  className="inline-flex h-[42px] flex-1 items-center justify-center gap-2 rounded-[8px] bg-[#00C2CB] px-5 text-[14px] font-semibold text-[#041214] transition-colors hover:bg-[#01CCD2]"
                >
                  <span>Invest from {activeSpotlight.country}</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    handleJumpToContinent(activeSpotlight.continent)
                  }
                  className={`inline-flex h-[42px] cursor-pointer items-center justify-center rounded-[8px] border px-4 text-[13.5px] font-medium transition-colors ${
                    isDarkTheme
                      ? "border-white/14 text-white/80 hover:border-white/25 hover:text-white"
                      : "border-black/10 text-[#27272A] hover:border-black/25 hover:text-[#111111]"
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
