"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SmoothReveal } from "@/components/SmoothReveal";
import {
  DEVELOPER_HUB,
  ROLE_OF_AGENTS_DEVELOPERS,
  UAE_DEVELOPERS,
  type DeveloperFocusCategory,
} from "@/data/global-and-developers";

type FilterOption = "All" | DeveloperFocusCategory;
type SortOption = "featured" | "az";

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Dubai",
  "Abu Dhabi",
  "Waterfront & Luxury",
  "Master Communities",
];

const CARD_TRANSITION = {
  duration: 0.32,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function DeveloperDirectoryClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filterCounts = useMemo(() => {
    const counts: Record<FilterOption, number> = {
      All: UAE_DEVELOPERS.length,
      Dubai: 0,
      "Abu Dhabi": 0,
      "Waterfront & Luxury": 0,
      "Master Communities": 0,
    };

    for (const dev of UAE_DEVELOPERS) {
      for (const cat of dev.categories) {
        counts[cat] += 1;
      }
    }
    return counts;
  }, []);

  const filteredDevelopers = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const matches = UAE_DEVELOPERS.filter((dev) => {
      const matchesCategory =
        activeFilter === "All" || dev.categories.includes(activeFilter);

      if (!matchesCategory) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const searchable = [
        dev.name,
        dev.emirate,
        dev.specialization,
        dev.excerpt,
        ...dev.flagshipCommunities,
        ...dev.categories,
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(normalizedQuery);
    });

    return [...matches].sort((a, b) => {
      if (sortBy === "az") {
        return a.name.localeCompare(b.name);
      }
      return a.featuredRank - b.featuredRank;
    });
  }, [activeFilter, searchQuery, sortBy]);

  const handleReset = () => {
    setSearchQuery("");
    setActiveFilter("All");
    setSortBy("featured");
  };

  return (
    <div className="w-full pb-10">
      {/* Dramatic Rounded Dubai Skyline Hero Banner (RealDev + AYLAAA inspired) */}
      <section className="mx-auto w-full max-w-[1280px] px-4 pt-2 min-[810px]:px-10">
        <SmoothReveal y={16}>
          <div className="relative overflow-hidden rounded-[28px] border border-black/[0.06] bg-[#070B16] shadow-[0_24px_70px_rgba(5,10,25,0.14)] min-[810px]:rounded-[32px]">
            <div className="relative min-h-[420px] w-full min-[810px]:min-h-[470px]">
              <Image
                src={DEVELOPER_HUB.heroImage}
                alt="Dubai architectural skyline showcasing UAE master developments"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover object-center"
              />
              {/* Editorial Dark Gradient Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#050814]/92 via-[#050814]/65 to-[#050814]/35 min-[810px]:bg-gradient-to-r min-[810px]:from-[#050814]/92 min-[810px]:via-[#050814]/68 min-[810px]:to-[#050814]/25"
              />

              {/* Hero Overlay Content */}
              <div className="relative z-10 flex min-h-[420px] flex-col justify-between p-6 min-[810px]:min-h-[470px] min-[810px]:p-12">
                {/* Top Breadcrumb + Badge Row */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <nav
                    aria-label="Breadcrumb"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[12px] font-medium text-white/85 backdrop-blur-md"
                  >
                    <Link
                      href="/"
                      className="transition-colors hover:text-white"
                    >
                      Home
                    </Link>
                    <span className="text-white/40">/</span>
                    <span className="text-white">Developers</span>
                  </nav>

                  <span className="inline-flex items-center gap-2 rounded-full border border-[#52D1FF]/30 bg-[#0888FF]/20 px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.02em] text-[#8CE0FF] backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#52D1FF]" />
                    UAE Verified Directory
                  </span>
                </div>

                {/* Main Display Headline & Frosted Stat Pills */}
                <div className="mt-10 max-w-[680px]">
                  <h1 className="text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] text-white min-[640px]:text-[46px] min-[1024px]:text-[56px]">
                    {DEVELOPER_HUB.sectionSubtitle}
                  </h1>
                  <p className="mt-4 max-w-[560px] text-[15px] leading-[1.6] tracking-[-0.01em] text-white/75 min-[810px]:text-[17px]">
                    Explore RERA-registered master developers across Dubai, Abu
                    Dhabi, and Sharjah. Submit one investment request on Duseat
                    to receive competing, escrow-protected offers from verified
                    local agents.
                  </p>

                  {/* Frosted Glass Stat Pills */}
                  <div className="mt-7 flex flex-wrap items-center gap-2.5">
                    {DEVELOPER_HUB.heroStats.map((stat) => (
                      <div
                        key={stat}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.11] px-4 py-2 text-[13px] font-medium tracking-[-0.01em] text-white backdrop-blur-md"
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                          className="shrink-0 text-[#52D1FF]"
                        >
                          <path
                            d="M3.5 8.5L6.5 11.5L12.5 4.5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{stat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Hero CTAs */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      href="/QR"
                      className="inline-flex h-[46px] items-center gap-2 rounded-full bg-[#0888FF] px-6 text-[14px] font-semibold tracking-[-0.02em] text-white shadow-[0_10px_28px_rgba(8,136,255,0.38)] transition-all hover:bg-[#1A94FF] active:scale-[0.98]"
                    >
                      <span>Request Verified Offers</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                    <a
                      href="#role-of-agents-developers"
                      className="inline-flex h-[46px] items-center rounded-full border border-white/20 bg-white/[0.08] px-5 text-[14px] font-medium tracking-[-0.01em] text-white backdrop-blur-md transition-colors hover:bg-white/[0.15]"
                    >
                      Role of Agents &amp; Developers
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SmoothReveal>
      </section>

      {/* Interactive Filter Bar & Developer Directory Showcase */}
      <section
        aria-label="UAE Real Estate Developers Directory"
        className="mx-auto mt-10 w-full max-w-[1280px] px-4 min-[810px]:mt-14 min-[810px]:px-10"
      >
        <SmoothReveal y={14}>
          <div className="rounded-[24px] border border-black/[0.05] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.035)] min-[810px]:p-5">
            <div className="flex flex-col gap-4 min-[960px]:flex-row min-[960px]:items-center min-[960px]:justify-between">
              {/* Live Search Input */}
              <div className="relative w-full min-[960px]:max-w-[380px]">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#6E6E73]"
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
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search developer, community (e.g. Marina, Saadiyat)..."
                  aria-label="Search UAE developers or communities"
                  className="h-[46px] w-full rounded-[14px] border border-black/[0.08] bg-[#FAFAFB] pl-11 pr-10 text-[14px] font-medium text-[#111111] placeholder:text-[#8A8A8F] transition-all focus:border-[#0888FF] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0888FF]/10"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-black/[0.06] text-[#555555] transition-colors hover:bg-black/[0.12] hover:text-black"
                  >
                    <svg
                      width="12"
                      height="12"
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
              </div>

              {/* Sort Toggle */}
              <div className="flex items-center justify-between gap-3 min-[960px]:justify-end">
                <span className="text-[13px] font-medium text-[#6E6E73]">
                  Showing{" "}
                  <strong className="font-semibold text-[#111111]">
                    {filteredDevelopers.length}
                  </strong>{" "}
                  of {UAE_DEVELOPERS.length} developers
                </span>

                <div
                  role="group"
                  aria-label="Sort developers"
                  className="inline-flex rounded-[12px] border border-black/[0.06] bg-[#F5F6F8] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setSortBy("featured")}
                    className={`rounded-[9px] px-3 py-1.5 text-[13px] font-semibold tracking-[-0.01em] transition-all ${
                      sortBy === "featured"
                        ? "bg-white text-[#111111] shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                        : "text-[#6E6E73] hover:text-[#111111]"
                    }`}
                  >
                    Most Featured
                  </button>
                  <button
                    type="button"
                    onClick={() => setSortBy("az")}
                    className={`rounded-[9px] px-3 py-1.5 text-[13px] font-semibold tracking-[-0.01em] transition-all ${
                      sortBy === "az"
                        ? "bg-white text-[#111111] shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                        : "text-[#6E6E73] hover:text-[#111111]"
                    }`}
                  >
                    A &rarr; Z
                  </button>
                </div>
              </div>
            </div>

            {/* Focus Filter Pills */}
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-black/[0.05] pt-4">
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setActiveFilter(option)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold tracking-[-0.01em] transition-all ${
                      isActive
                        ? "bg-[#111111] text-white shadow-[0_4px_14px_rgba(17,17,17,0.16)]"
                        : "border border-black/[0.06] bg-[#FAFAFB] text-[#45454A] hover:border-black/[0.12] hover:bg-white hover:text-[#111111]"
                    }`}
                  >
                    <span>{option}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${
                        isActive
                          ? "bg-white/15 text-white"
                          : "bg-black/[0.05] text-[#6E6E73]"
                      }`}
                    >
                      {filterCounts[option]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </SmoothReveal>

        {/* Developer Showcase Grid */}
        {filteredDevelopers.length > 0 ? (
          <motion.div
            layout
            className="mt-7 grid grid-cols-1 gap-5 min-[680px]:grid-cols-2 min-[1080px]:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredDevelopers.map((developer) => (
                <motion.article
                  key={developer.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={CARD_TRANSITION}
                  className="group flex flex-col justify-between rounded-[24px] border border-black/[0.05] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.035)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0888FF]/25 hover:shadow-[0_18px_42px_rgba(8,136,255,0.08)]"
                >
                  <div>
                    {/* Brand Stage Header */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-[62px] min-w-[154px] items-center rounded-[16px] border border-black/[0.045] bg-[#FAFAFB] px-4">
                        {developer.logoSrc &&
                        developer.logoWidth &&
                        developer.logoHeight &&
                        developer.logoRenderWidth &&
                        developer.logoRenderHeight ? (
                          <Image
                            src={developer.logoSrc}
                            alt={developer.name}
                            width={developer.logoWidth}
                            height={developer.logoHeight}
                            unoptimized
                            style={{
                              width: `${developer.logoRenderWidth}px`,
                              height: `${developer.logoRenderHeight}px`,
                            }}
                            className="object-contain opacity-95 transition-opacity group-hover:opacity-100"
                          />
                        ) : (
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#111111] text-[13px] font-bold tracking-[-0.02em] text-white">
                              {developer.monogram}
                            </span>
                            <span className="text-[16px] font-semibold tracking-[-0.03em] text-[#111111]">
                              {developer.name}
                            </span>
                          </div>
                        )}
                      </div>

                      <span className="shrink-0 rounded-full border border-black/[0.06] bg-[#F5F7FA] px-3 py-1 text-[12px] font-semibold text-[#3C3C43]">
                        {developer.emirate}
                      </span>
                    </div>

                    {/* Title & Specialization Row */}
                    <div className="mt-5 flex items-baseline justify-between gap-2">
                      <h2 className="text-[20px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#111111]">
                        {developer.name}
                      </h2>
                      <span className="shrink-0 rounded-full bg-[#EFF8FF] px-2.5 py-0.5 text-[12px] font-semibold text-[#0888FF]">
                        {developer.typicalYield} Yield
                      </span>
                    </div>

                    <p className="mt-1.5 text-[13px] font-semibold tracking-[-0.01em] text-[#0888FF]">
                      {developer.specialization}
                    </p>

                    {/* Real Duseat Excerpt */}
                    <p className="mt-3 text-[14px] leading-[1.6] tracking-[-0.01em] text-[#6E6E73]">
                      {developer.excerpt}
                    </p>

                    {/* Flagship Communities */}
                    <div className="mt-4">
                      <p className="text-[11px] font-semibold tracking-[0.06em] text-[#8A8A8F] uppercase">
                        Flagship Communities
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {developer.flagshipCommunities.map((community) => (
                          <span
                            key={community}
                            className="rounded-full border border-black/[0.06] bg-[#FCFCFC] px-2.5 py-1 text-[12px] font-medium text-[#3A3A3E]"
                          >
                            {community}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 border-t border-black/[0.05] pt-4">
                    <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#6E6E73]">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className="shrink-0 text-[#0888FF]"
                      >
                        <path
                          d="M8 1.5L13.5 3.8V7.8C13.5 11.1 11.1 13.7 8 14.5C4.9 13.7 2.5 11.1 2.5 7.8V3.8L8 1.5Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M5.75 8.15L7.25 9.65L10.4 6.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{developer.verifiedNote}</span>
                    </div>

                    <Link
                      href="/QR"
                      className="mt-3.5 inline-flex w-full items-center justify-between rounded-[14px] border border-black/[0.06] bg-[#FAFAFB] px-4 py-3 text-[13.5px] font-semibold tracking-[-0.01em] text-[#111111] transition-all group-hover:border-[#0888FF]/30 group-hover:bg-[#0888FF] group-hover:text-white"
                    >
                      <span>Request Verified Offers</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        &rarr;
                      </span>
                    </Link>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-7 flex flex-col items-center justify-center rounded-[28px] border border-black/[0.05] bg-white px-6 py-16 text-center shadow-[0_8px_30px_rgba(0,0,0,0.035)]">
            <p className="text-[18px] font-semibold tracking-[-0.03em] text-[#111111]">
              No matching developers found
            </p>
            <p className="mt-2 max-w-[400px] text-[14px] leading-[1.6] text-[#6E6E73]">
              Try clearing your search query or switching to All developers to
              explore every verified UAE master developer on Duseat.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex h-[42px] items-center rounded-full bg-[#111111] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0888FF]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* Editorial Section: Role of Agents and Developers (Direct from pages.developer) */}
      <section
        id="role-of-agents-developers"
        aria-label="Role of Agents and Developers Guide"
        className="mx-auto mt-20 w-full max-w-[1280px] px-4 min-[810px]:mt-24 min-[810px]:px-10"
      >
        <SmoothReveal>
          <div className="rounded-[28px] border border-black/[0.05] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.035)] min-[810px]:p-12">
            {/* Editorial Header */}
            <div className="flex flex-col justify-between gap-6 border-b border-black/[0.06] pb-8 min-[900px]:flex-row min-[900px]:items-end">
              <div className="max-w-[620px]">
                <span className="inline-flex items-center rounded-full bg-[#EFF8FF] px-3.5 py-1 text-[12px] font-semibold tracking-[0.04em] text-[#0888FF] uppercase">
                  Duseat Investor Guide
                </span>
                <h2 className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.04em] text-[#111111] min-[810px]:text-[40px]">
                  {ROLE_OF_AGENTS_DEVELOPERS.title}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.6] tracking-[-0.01em] text-[#6E6E73] min-[810px]:text-[16px]">
                  {ROLE_OF_AGENTS_DEVELOPERS.subtitle}
                </p>
              </div>

              <Link
                href="/globalinvestor"
                className="inline-flex h-[44px] w-fit shrink-0 items-center gap-2 rounded-full border border-black/[0.08] bg-[#FAFAFB] px-5 text-[14px] font-semibold tracking-[-0.01em] text-[#111111] transition-colors hover:border-[#0888FF]/30 hover:bg-[#EFF8FF] hover:text-[#0888FF]"
              >
                <span>Explore Global Investor Hub</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            {/* Core Q&A Cards from Duseat CMS */}
            <div className="mt-8 grid grid-cols-1 gap-5 min-[900px]:grid-cols-2">
              {ROLE_OF_AGENTS_DEVELOPERS.questions.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-[24px] border border-black/[0.05] bg-[#FCFCFC] p-6 min-[810px]:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold tracking-[0.05em] text-[#0888FF] uppercase shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
                        {item.badge}
                      </span>
                      <span className="text-[12px] font-semibold text-[#8A8A8F]">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-4 text-[21px] font-semibold leading-[1.28] tracking-[-0.03em] text-[#111111]">
                      {item.question}
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.65] tracking-[-0.01em] text-[#4A4A4F]">
                      {item.answer}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-black/[0.06] pt-5">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#5A5A60]"
                      >
                        <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0888FF]/12 text-[#0888FF]">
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
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Off-Plan vs Secondary Market Comparison Bento */}
            <div className="mt-6 grid grid-cols-1 gap-5 min-[900px]:grid-cols-2">
              {ROLE_OF_AGENTS_DEVELOPERS.comparison.map((col, idx) => (
                <div
                  key={col.id}
                  className={`rounded-[24px] p-6 min-[810px]:p-7 ${
                    idx === 0
                      ? "border border-[#0888FF]/20 bg-gradient-to-br from-[#F4FAFF] to-white"
                      : "border border-black/[0.06] bg-[#11131A] text-white"
                  }`}
                >
                  <p
                    className={`text-[12px] font-semibold tracking-[0.06em] uppercase ${
                      idx === 0 ? "text-[#0888FF]" : "text-[#52D1FF]"
                    }`}
                  >
                    {col.label}
                  </p>
                  <h3
                    className={`mt-2 text-[22px] font-semibold tracking-[-0.03em] ${
                      idx === 0 ? "text-[#111111]" : "text-white"
                    }`}
                  >
                    {col.title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {col.points.map((pt) => (
                      <li
                        key={pt}
                        className={`flex items-start gap-2.5 text-[14px] leading-[1.55] ${
                          idx === 0 ? "text-[#4B4B52]" : "text-white/75"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                            idx === 0 ? "bg-[#0888FF]" : "bg-[#52D1FF]"
                          }`}
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </SmoothReveal>
      </section>
    </div>
  );
}
