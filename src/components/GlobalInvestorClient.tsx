"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SmoothReveal } from "@/components/SmoothReveal";
import { DUSEAT_LINKS } from "@/data/content";
import {
  FEATURED_COUNTRIES,
  GLOBAL_INVESTOR_HUB,
  GLOBAL_REGIONS,
  type ContinentId,
  type CountryGuideEntry,
} from "@/data/global-and-developers";

const PANEL_EASE = [0.22, 1, 0.36, 1] as const;

const ACCORDION_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 38,
  mass: 0.85,
};

export function GlobalInvestorClient() {
  const [activeRegionId, setActiveRegionId] = useState<ContinentId>("asia");
  const [selectedCountry, setSelectedCountry] =
    useState<CountryGuideEntry | null>(GLOBAL_REGIONS[0].countries[0] ?? null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [expandedSpotlightId, setExpandedSpotlightId] = useState<string | null>(
    null,
  );

  const activeRegion =
    GLOBAL_REGIONS.find((region) => region.id === activeRegionId) ??
    GLOBAL_REGIONS[0];

  const handleSelectRegion = (regionId: ContinentId) => {
    setActiveRegionId(regionId);
    const nextRegion = GLOBAL_REGIONS.find((r) => r.id === regionId);
    setSelectedCountry(nextRegion?.countries[0] ?? null);
    setOpenFaqIndex(0);
  };

  const handleJumpToContinent = (continentName: string) => {
    const matched = GLOBAL_REGIONS.find(
      (r) => r.name.toLowerCase() === continentName.toLowerCase(),
    );
    if (matched) {
      handleSelectRegion(matched.id);
      const el = document.getElementById("region-explorer");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div className="w-full pb-10">
      {/* Editorial Split Hero (Plandex / Chrom Light Aesthetic) */}
      <section className="mx-auto w-full max-w-[1280px] px-4 pt-3 min-[810px]:px-10 min-[810px]:pt-6">
        <div className="grid grid-cols-1 items-center gap-10 min-[1024px]:grid-cols-[1.08fr_0.92fr] min-[1024px]:gap-14">
          {/* Left Column: Typography & CTAs */}
          <SmoothReveal y={18}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0888FF]/20 bg-[#EFF8FF] px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.04em] text-[#0888FF] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0888FF]" />
              <span>{GLOBAL_INVESTOR_HUB.heroBadge}</span>
            </div>

            <h1 className="mt-5 text-[38px] font-semibold leading-[1.06] tracking-[-0.04em] text-[#111111] min-[640px]:text-[50px] min-[1160px]:text-[58px]">
              <span className="text-gradient-dark-fade block">
                Invest in Dubai from
              </span>
              <span className="block text-[#111111]">
                Anywhere in the World
              </span>
            </h1>

            <p className="mt-5 max-w-[560px] text-[16px] font-medium leading-[1.6] tracking-[-0.015em] text-[#6E6E73] min-[810px]:text-[18px]">
              {GLOBAL_INVESTOR_HUB.heroSubtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/QR"
                className="inline-flex h-[48px] items-center gap-2 rounded-full bg-[#0888FF] px-6 text-[14.5px] font-semibold tracking-[-0.02em] text-white shadow-[0_12px_30px_rgba(8,136,255,0.28)] transition-all hover:bg-[#1A94FF] active:scale-[0.98]"
              >
                <span>Post Investment Request</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>

              <a
                href="#region-explorer"
                className="inline-flex h-[48px] items-center gap-2 rounded-full border border-black/[0.08] bg-white px-6 text-[14.5px] font-semibold tracking-[-0.02em] text-[#111111] shadow-[0_4px_16px_rgba(0,0,0,0.03)] transition-colors hover:border-black/[0.16] hover:bg-[#FAFAFB]"
              >
                <span>Explore 6 Continents</span>
              </a>
            </div>

            {/* Trust Micro-Bar */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#6E6E73]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                0% Property &amp; Capital Gains Tax
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#0888FF]" />
                DLD Escrow Protected
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#111111]" />
                Zero Cold Calls
              </span>
            </div>
          </SmoothReveal>

          {/* Right Column: Dual Editorial Photography Composition */}
          <SmoothReveal delay={0.08} y={20}>
            <div className="relative mx-auto w-full max-w-[560px]">
              {/* Primary Editorial Photo */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-black/[0.06] bg-[#0B0F1A] shadow-[0_22px_60px_rgba(8,15,35,0.12)]">
                <Image
                  src={GLOBAL_INVESTOR_HUB.heroImages.primary}
                  alt="Global investors exploring Dubai real estate investment corridors"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050814]/75 via-transparent to-transparent"
                />

                {/* Top-Left Live Corridor Pill */}
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3.5 py-1.5 text-[12px] font-semibold text-white backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#52D1FF]" />
                  <span>{GLOBAL_INVESTOR_HUB.totalGuides} Active Country Guides</span>
                </div>

                {/* Bottom Caption Bar */}
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div className="rounded-[18px] border border-white/15 bg-black/50 px-4 py-3 text-white backdrop-blur-md">
                    <p className="text-[11px] font-semibold tracking-[0.06em] text-[#8CE0FF] uppercase">
                      Cross-Border Access
                    </p>
                    <p className="mt-0.5 text-[14px] font-semibold tracking-[-0.02em]">
                      100% Remote Freehold Ownership
                    </p>
                  </div>

                  {/* Secondary Inset Preview Thumbnail */}
                  <div className="relative hidden h-[86px] w-[124px] shrink-0 overflow-hidden rounded-[16px] border-2 border-white/85 shadow-[0_12px_28px_rgba(0,0,0,0.3)] min-[480px]:block">
                    <Image
                      src={GLOBAL_INVESTOR_HUB.heroImages.secondary}
                      alt="Dubai real estate architecture for international investors"
                      fill
                      sizes="124px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </SmoothReveal>
        </div>

        {/* Animated Global Stats Strip */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 min-[810px]:mt-14 min-[810px]:grid-cols-4 min-[810px]:gap-5">
          {GLOBAL_INVESTOR_HUB.stats.map((stat, idx) => (
            <SmoothReveal key={stat.label} delay={idx * 0.06} y={14}>
              <div className="flex h-full flex-col justify-between rounded-[24px] border border-black/[0.05] bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.035)] min-[810px]:p-6">
                <p className="text-[30px] font-semibold leading-none tracking-[-0.04em] text-[#111111] min-[810px]:text-[36px]">
                  {stat.value}
                </p>
                <div className="mt-3">
                  <p className="text-[14px] font-semibold tracking-[-0.02em] text-[#111111]">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-[12.5px] leading-[1.45] text-[#6E6E73]">
                    {stat.detail}
                  </p>
                </div>
              </div>
            </SmoothReveal>
          ))}
        </div>
      </section>

      {/* Interactive 6-Continent Region Explorer (RealDev Region Explorer Style) */}
      <section
        id="region-explorer"
        aria-label="Global Region Explorer"
        className="mx-auto mt-16 w-full max-w-[1280px] scroll-mt-24 px-4 min-[810px]:mt-24 min-[810px]:px-10"
      >
        <SmoothReveal>
          <div className="flex flex-col justify-between gap-5 min-[810px]:flex-row min-[810px]:items-end">
            <div className="max-w-[620px]">
              <p className="text-[12.5px] font-semibold tracking-[0.08em] text-[#0888FF] uppercase">
                6-Continent Region Explorer
              </p>
              <h2 className="mt-2.5 text-[30px] font-semibold leading-[1.12] tracking-[-0.04em] text-[#111111] min-[810px]:text-[42px]">
                Select your region for tailored UAE market insights
              </h2>
            </div>
            <p className="max-w-[380px] text-[14.5px] leading-[1.6] text-[#6E6E73]">
              Explore all 65 country and regional guides published on Duseat —
              complete with cross-border legal protections, pain-point
              solutions, and regional FAQs.
            </p>
          </div>
        </SmoothReveal>

        {/* Continent Tabs Strip */}
        <div
          role="tablist"
          aria-label="Select investor continent"
          className="mt-7 flex gap-2 overflow-x-auto pb-2 min-[960px]:flex-wrap min-[960px]:overflow-visible min-[960px]:pb-0"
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
                className={`relative inline-flex shrink-0 items-center gap-2.5 rounded-full px-4 py-2.5 text-[14px] font-semibold tracking-[-0.02em] transition-colors ${
                  isActive
                    ? "text-white"
                    : "border border-black/[0.06] bg-white text-[#3D3D42] hover:border-black/[0.14] hover:text-[#111111]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeContinentPill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 36,
                    }}
                    className="absolute inset-0 rounded-full bg-[#111111] shadow-[0_8px_24px_rgba(17,17,17,0.18)]"
                  />
                )}
                <span className="relative z-10">{region.name}</span>
                <span
                  className={`relative z-10 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    isActive
                      ? "bg-white/15 text-white"
                      : "bg-black/[0.05] text-[#6E6E73]"
                  }`}
                >
                  {region.countries.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Active Continent Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRegion.id}
            id={`region-panel-${activeRegion.id}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: PANEL_EASE }}
            className="mt-6 space-y-6"
          >
            {/* 1. Regional Header + Interactive Country Pills Card */}
            <div className="overflow-hidden rounded-[28px] border border-black/[0.05] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.035)]">
              <div className="grid grid-cols-1 min-[960px]:grid-cols-[1.25fr_0.75fr]">
                {/* Left Narrative & Country Pills */}
                <div className="p-6 min-[810px]:p-9">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-[#EFF8FF] px-3 py-1 text-[12px] font-semibold text-[#0888FF]">
                      {activeRegion.name} Hub
                    </span>
                    <span className="text-[13px] font-medium text-[#6E6E73]">
                      {activeRegion.tagline}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-[26px] font-semibold leading-[1.15] tracking-[-0.04em] text-[#111111] min-[810px]:text-[32px]">
                    {activeRegion.heroTitle}
                  </h3>

                  <p className="mt-3 text-[15px] leading-[1.65] text-[#55555B]">
                    {activeRegion.narrative}
                  </p>

                  {/* Interactive Country Pills */}
                  <div className="mt-6 border-t border-black/[0.06] pt-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[12px] font-semibold tracking-[0.06em] text-[#6E6E73] uppercase">
                        Countries &amp; Guides in {activeRegion.name} (
                        {activeRegion.countries.length})
                      </p>
                      <span className="text-[12px] font-medium text-[#8A8A8F]">
                        Click any country to preview its brief
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {activeRegion.countries.map((country) => {
                        const isSelected = selectedCountry?.id === country.id;
                        return (
                          <button
                            key={country.id}
                            type="button"
                            onClick={() => setSelectedCountry(country)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all ${
                              isSelected
                                ? "bg-[#0888FF] text-white shadow-[0_6px_18px_rgba(8,136,255,0.28)]"
                                : "border border-black/[0.07] bg-[#FAFAFB] text-[#2C2C30] hover:border-[#0888FF]/40 hover:bg-[#EFF8FF] hover:text-[#0888FF]"
                            }`}
                          >
                            <span>{country.name}</span>
                            {country.faqCount > 0 && (
                              <span
                                className={`text-[11px] ${
                                  isSelected
                                    ? "text-white/80"
                                    : "text-[#8A8A8F]"
                                }`}
                              >
                                &bull; {country.faqCount} FAQs
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Selected Country Brief Preview Box */}
                    <AnimatePresence mode="wait">
                      {selectedCountry && (
                        <motion.div
                          key={selectedCountry.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.22, ease: PANEL_EASE }}
                          className="mt-4 rounded-[20px] border border-[#0888FF]/20 bg-gradient-to-br from-[#F4FAFF] via-white to-white p-5"
                        >
                          <div className="flex flex-col justify-between gap-4 min-[680px]:flex-row min-[680px]:items-center">
                            <div className="max-w-[540px]">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-full bg-[#0888FF]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#0888FF]">
                                  {selectedCountry.name}
                                </span>
                                <span className="text-[12px] font-medium text-[#6E6E73]">
                                  {selectedCountry.faqCount} Verified FAQs in
                                  Duseat Guide
                                </span>
                              </div>
                              <h4 className="mt-2 text-[16px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#111111]">
                                {selectedCountry.title}
                              </h4>
                              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#5B5B62]">
                                {selectedCountry.subtitle}
                              </p>
                            </div>

                            <Link
                              href="/QR"
                              className="inline-flex h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#111111] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#0888FF]"
                            >
                              <span>Invest from {selectedCountry.name}</span>
                              <span aria-hidden="true">&rarr;</span>
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Right Editorial Visual Column */}
                <div className="relative min-h-[260px] bg-[#0B0F1A] min-[960px]:min-h-full">
                  <Image
                    src={activeRegion.coverImage}
                    alt={`${activeRegion.name} investors Dubai real estate overview`}
                    fill
                    sizes="(max-width: 960px) 100vw, 460px"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050814]/88 via-[#050814]/35 to-transparent"
                  />
                  <div className="absolute inset-x-5 bottom-5 rounded-[20px] border border-white/15 bg-black/55 p-4 text-white backdrop-blur-md">
                    <p className="text-[11px] font-semibold tracking-[0.06em] text-[#8CE0FF] uppercase">
                      {activeRegion.name} Summary
                    </p>
                    <p className="mt-1.5 line-clamp-3 text-[13.5px] leading-[1.55] text-white/85">
                      {activeRegion.heroSubtitle}
                    </p>
                    <Link
                      href="/QR"
                      className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#52D1FF] transition-colors hover:text-white"
                    >
                      <span>Post a request for {activeRegion.name}</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Side-by-Side Cross-Border Challenges -> How Duseat Solves Them */}
            <div className="grid grid-cols-1 gap-5 min-[900px]:grid-cols-2">
              {/* Challenges Card */}
              <div className="rounded-[26px] border border-black/[0.05] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.035)] min-[810px]:p-8">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#FFF2F0] text-[#E5484D]">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M8 5.2V8.4M8 11.1H8.01M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C11.3137 2 14 4.68629 14 8Z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <span className="text-[12px] font-semibold tracking-[0.06em] text-[#B42318] uppercase">
                    Cross-Border Friction
                  </span>
                </div>

                <h4 className="mt-3.5 text-[22px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#111111]">
                  {activeRegion.challengesTitle}
                </h4>

                <ul className="mt-5 space-y-3.5">
                  {activeRegion.challenges.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14.5px] leading-[1.55] text-[#55555B]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E5484D]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Solutions Card */}
              <div className="rounded-[26px] border border-[#0888FF]/20 bg-gradient-to-br from-[#F3FAFF] via-white to-white p-6 shadow-[0_8px_30px_rgba(8,136,255,0.06)] min-[810px]:p-8">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#0888FF] text-white">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3.5 8.3L6.4 11.2L12.5 4.8"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-[12px] font-semibold tracking-[0.06em] text-[#0888FF] uppercase">
                    Verified Duseat Workflow
                  </span>
                </div>

                <h4 className="mt-3.5 text-[22px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#111111]">
                  {activeRegion.solutionsTitle}
                </h4>

                <ul className="mt-5 space-y-3.5">
                  {activeRegion.solutions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14.5px] leading-[1.55] text-[#2B2B30]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0888FF]/12 text-[#0888FF]">
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 12 12"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M2.5 6.3L4.8 8.6L9.5 3.6"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 3. Why Dubai Highlights Bento Grid */}
            <div className="rounded-[28px] border border-black/[0.05] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.035)] min-[810px]:p-8">
              <div className="flex flex-col justify-between gap-2 min-[720px]:flex-row min-[720px]:items-end">
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.06em] text-[#0888FF] uppercase">
                    Why Dubai for {activeRegion.name}
                  </p>
                  <h4 className="mt-1.5 text-[24px] font-semibold tracking-[-0.035em] text-[#111111]">
                    Core Investment Fundamentals
                  </h4>
                </div>
                <Link
                  href="/developer"
                  className="text-[13.5px] font-semibold text-[#0888FF] transition-colors hover:text-[#111111]"
                >
                  Browse UAE Master Developers &rarr;
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 min-[680px]:grid-cols-2 min-[1080px]:grid-cols-4">
                {activeRegion.whyDubaiHighlights.map((highlight) => (
                  <div
                    key={highlight.title}
                    className="flex flex-col justify-between rounded-[22px] border border-black/[0.05] bg-[#FAFAFB] p-5 transition-colors hover:border-[#0888FF]/25 hover:bg-white"
                  >
                    <div>
                      <span className="inline-flex rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold tracking-[0.04em] text-[#0888FF] uppercase shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
                        {highlight.tag}
                      </span>
                      <h5 className="mt-3.5 text-[17px] font-semibold leading-[1.28] tracking-[-0.025em] text-[#111111]">
                        {highlight.title}
                      </h5>
                      <p className="mt-2 text-[13.5px] leading-[1.6] text-[#6E6E73]">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Regional FAQ Accordion (Chrom Sticky 2-Column Pattern) */}
            <div className="rounded-[28px] border border-black/[0.05] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.035)] min-[810px]:p-9">
              <div className="grid grid-cols-1 items-start gap-8 min-[960px]:grid-cols-[0.82fr_1.18fr] min-[960px]:gap-12">
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.08em] text-[#0888FF] uppercase">
                    {activeRegion.name} FAQs
                  </p>
                  <h4 className="mt-2.5 text-[28px] font-semibold leading-[1.14] tracking-[-0.04em] text-[#111111] min-[810px]:text-[34px]">
                    Questions {activeRegion.name} investors ask most
                  </h4>
                  <p className="mt-3 text-[14.5px] leading-[1.6] text-[#6E6E73]">
                    Direct legal, tax, remote-closing, and verification answers
                    tailored for cross-border buyers from {activeRegion.name}.
                    Need bespoke guidance? Email{" "}
                    <a
                      href={DUSEAT_LINKS.email}
                      className="font-semibold text-[#111111] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#0888FF]"
                    >
                      {DUSEAT_LINKS.emailText}
                    </a>
                    .
                  </p>

                  {/* Editorial Support Visual */}
                  <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-black/[0.06] bg-[#F5F7FA]">
                    <Image
                      src={GLOBAL_INVESTOR_HUB.heroImages.problem}
                      alt="Structured cross-border Dubai real estate guidance on Duseat"
                      fill
                      sizes="(max-width: 960px) 100vw, 420px"
                      className="object-cover object-center"
                    />
                  </div>
                </div>

                {/* Accordion List */}
                <div className="flex flex-col gap-3">
                  {activeRegion.faqs.map((faq, index) => {
                    const isOpen = openFaqIndex === index;
                    return (
                      <div
                        key={faq.question}
                        className={`overflow-hidden rounded-[20px] transition-colors duration-200 ${
                          isOpen
                            ? "fintap-card-shadow bg-white"
                            : "bg-black/[0.03] hover:bg-black/[0.05]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setOpenFaqIndex(isOpen ? null : index)
                          }
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left min-[810px]:px-6 min-[810px]:py-5"
                        >
                          <span className="text-[15.5px] font-medium leading-[1.35] tracking-[-0.025em] text-[#111111] min-[810px]:text-[16.5px]">
                            {faq.question}
                          </span>
                          <motion.span
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={ACCORDION_SPRING}
                            aria-hidden="true"
                            className="flex h-6 w-6 shrink-0 items-center justify-center text-black/75"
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
                              <p className="px-5 pb-5 pt-0 text-[14.5px] leading-[1.6] tracking-[-0.01em] text-[#5F5F66] min-[810px]:px-6">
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

      {/* Featured Country Spotlights (Egypt, Saudi Arabia, UK, USA, India, Germany) */}
      <section
        aria-label="Featured Country Investor Spotlights"
        className="mx-auto mt-20 w-full max-w-[1280px] px-4 min-[810px]:mt-24 min-[810px]:px-10"
      >
        <SmoothReveal>
          <div className="flex flex-col justify-between gap-4 min-[810px]:flex-row min-[810px]:items-end">
            <div className="max-w-[600px]">
              <p className="text-[12.5px] font-semibold tracking-[0.08em] text-[#0888FF] uppercase">
                Flagship Investor Corridors
              </p>
              <h2 className="mt-2 text-[30px] font-semibold leading-[1.12] tracking-[-0.04em] text-[#111111] min-[810px]:text-[42px]">
                Featured Country Spotlights
              </h2>
            </div>
            <p className="max-w-[380px] text-[14.5px] leading-[1.6] text-[#6E6E73]">
              Deep-dive insights from Duseat&apos;s six highest-demand inbound
              corridors: Egypt, Saudi Arabia, the UK, the United States, India,
              and Germany.
            </p>
          </div>
        </SmoothReveal>

        <div className="mt-8 grid grid-cols-1 gap-6 min-[680px]:grid-cols-2 min-[1080px]:grid-cols-3">
          {FEATURED_COUNTRIES.map((spotlight, idx) => {
            const isFaqOpen = expandedSpotlightId === spotlight.id;
            return (
              <SmoothReveal key={spotlight.id} delay={idx * 0.05} y={16}>
                <article className="group flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-black/[0.05] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.035)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0888FF]/25 hover:shadow-[0_18px_42px_rgba(8,136,255,0.08)]">
                  <div>
                    {/* Editorial Image Header */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E1320]">
                      <Image
                        src={spotlight.imageSrc}
                        alt={`Invest in Dubai real estate from ${spotlight.country}`}
                        fill
                        sizes="(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 400px"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#050814]/82 via-[#050814]/20 to-transparent"
                      />

                      <div className="absolute left-4 top-4 flex items-center gap-2">
                        <span className="rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                          {spotlight.badge}
                        </span>
                      </div>

                      <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-2">
                        <div>
                          <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.03em] text-white">
                            {spotlight.country}
                          </h3>
                          <p className="text-[12px] font-medium text-white/75">
                            {spotlight.continent} &bull; {spotlight.faqCount}{" "}
                            FAQs Covered
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handleJumpToContinent(spotlight.continent)
                          }
                          className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11.5px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#111111]"
                        >
                          {spotlight.continent} Hub
                        </button>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-6">
                      <p className="text-[15px] font-semibold leading-[1.4] tracking-[-0.02em] text-[#111111]">
                        {spotlight.keyInsight}
                      </p>

                      {/* Highlight Pills */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {spotlight.whyDubaiTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-black/[0.06] bg-[#FAFAFB] px-2.5 py-1 text-[11.5px] font-medium text-[#44444A]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Expandable Country Top FAQ */}
                      {spotlight.topFaq.question && (
                        <div className="mt-4 rounded-[16px] border border-black/[0.05] bg-[#FCFCFC]">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedSpotlightId(
                                isFaqOpen ? null : spotlight.id,
                              )
                            }
                            aria-expanded={isFaqOpen}
                            className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-[12.5px] font-semibold text-[#111111]"
                          >
                            <span className="line-clamp-1">
                              Q: {spotlight.topFaq.question}
                            </span>
                            <span className="shrink-0 text-[#0888FF]">
                              {isFaqOpen ? "−" : "+"}
                            </span>
                          </button>

                          <AnimatePresence initial={false}>
                            {isFaqOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={ACCORDION_SPRING}
                                className="overflow-hidden"
                              >
                                <p className="px-3.5 pb-3.5 pt-0 text-[12.5px] leading-[1.55] text-[#6E6E73]">
                                  {spotlight.topFaq.answer}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="px-6 pb-6">
                    <Link
                      href="/QR"
                      className="inline-flex w-full items-center justify-between rounded-[14px] border border-black/[0.06] bg-[#FAFAFB] px-4 py-3 text-[13.5px] font-semibold tracking-[-0.01em] text-[#111111] transition-all group-hover:border-[#0888FF]/30 group-hover:bg-[#0888FF] group-hover:text-white"
                    >
                      <span>Start Investing from {spotlight.country}</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        &rarr;
                      </span>
                    </Link>
                  </div>
                </article>
              </SmoothReveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
