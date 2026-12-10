"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SmoothReveal } from "@/components/SmoothReveal";
import { useTheme } from "@/components/ThemeProvider";
import { DUSEAT_LINKS } from "@/data/content";
import {
  ROLE_OF_AGENTS_DEVELOPERS,
  UAE_DEVELOPERS,
  type DeveloperDirectoryItem,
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

const PANEL_EASE = [0.16, 1, 0.3, 1] as const;

const CARD_TRANSITION = {
  duration: 0.26,
  ease: PANEL_EASE,
};

function DeveloperBrandMark({
  developer,
  size = "card",
}: {
  developer: DeveloperDirectoryItem;
  size?: "card" | "modal";
}) {
  if (
    developer.logoSrc &&
    developer.logoWidth &&
    developer.logoHeight &&
    developer.logoRenderWidth &&
    developer.logoRenderHeight
  ) {
    const scale = size === "modal" ? 1.12 : 1;
    const renderW = Math.round(developer.logoRenderWidth * scale);
    const renderH = Math.round(developer.logoRenderHeight * scale);

    return (
      <div className="flex h-[32px] items-center">
        <Image
          src={developer.logoSrc}
          alt={developer.name}
          width={developer.logoWidth}
          height={developer.logoHeight}
          unoptimized
          style={{ width: `${renderW}px`, height: `${renderH}px` }}
          className="max-h-[32px] w-auto select-none object-contain object-left brightness-[0.28] contrast-[1.15] transition-[filter,opacity] duration-300 dark:brightness-0 dark:contrast-100 dark:invert"
        />
      </div>
    );
  }

  return (
    <div className="flex h-[32px] items-center gap-2.5">
      <span className="inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[7px] border border-[#00C2CB]/30 bg-[#00C2CB]/10 text-[10.5px] font-bold tracking-[0.04em] text-[#00A8B0] dark:text-[#01CCD2]">
        {developer.monogram}
      </span>
      <span
        className={`font-semibold uppercase tracking-[0.14em] text-[#111111] dark:text-white ${
          size === "modal" ? "text-[16px]" : "text-[14.5px]"
        }`}
      >
        {developer.name.replace(" Properties", "").replace(" Holding", "")}
      </span>
    </div>
  );
}

export function DeveloperDirectoryClient() {
  const { isDarkTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [selectedDev, setSelectedDev] = useState<DeveloperDirectoryItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedDev) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDev(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedDev]);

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
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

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

    return [...matches].sort((a, b) =>
      sortBy === "az"
        ? a.name.localeCompare(b.name)
        : a.featuredRank - b.featuredRank
    );
  }, [activeFilter, searchQuery, sortBy]);

  const handleReset = () => {
    setSearchQuery("");
    setActiveFilter("All");
    setSortBy("featured");
  };

  const surfaceCard = isDarkTheme
    ? "border-white/[0.08] bg-[#121215]"
    : "border-black/[0.06] bg-white";

  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 pb-16 pt-6 min-[810px]:px-10 min-[810px]:pt-10">
      {/* 1. Instant-Utility Editorial Header (Exact Parity with /blog) */}
      <SmoothReveal y={14}>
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
          <span className="text-[#111111] dark:text-white">UAE Developers</span>
        </nav>

        <div className="mt-5 flex flex-col justify-between gap-6 border-b border-black/[0.08] pb-7 dark:border-white/[0.08] min-[900px]:flex-row min-[900px]:items-end">
          <div className="max-w-[580px]">
            <h1 className="text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[42px]">
              Verified UAE master developers
            </h1>
            <p className="mt-2.5 text-[15.5px] font-normal leading-[1.55] tracking-[-0.012em] text-[#52525B] dark:text-white/60">
              Compare RERA &amp; DLD escrow-registered developers across Dubai
              and Abu Dhabi. Click any developer to view communities and request
              competing offers.
            </p>
          </div>

          <Link
            href="/QR"
            className="inline-flex h-[42px] w-fit shrink-0 items-center gap-2 rounded-[8px] bg-[#00C2CB] px-5 text-[14px] font-semibold tracking-[-0.015em] text-[#041214] transition-colors hover:bg-[#01CCD2] active:scale-[0.98]"
          >
            <span>Request Verified Offers</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </SmoothReveal>

      {/* 2. Clean Filter Bar + 2-Column Developer Directory */}
      <section aria-label="UAE Developers Directory" className="mt-7">
        <div className="flex flex-col gap-4 min-[1024px]:flex-row min-[1024px]:items-center min-[1024px]:justify-between">
          <div
            role="tablist"
            aria-label="Filter developers by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] px-3.5 py-2 text-[13.5px] font-medium tracking-[-0.015em] transition-colors ${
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
                      layoutId="devFilterTab"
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
                  <span className="relative z-10">{option}</span>
                  <span
                    className={`relative z-10 text-[11.5px] tabular-nums ${
                      isActive
                        ? isDarkTheme
                          ? "text-[#041214]/75"
                          : "text-white/75"
                        : "text-[#8E8E93] dark:text-white/35"
                    }`}
                  >
                    {filterCounts[option]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 min-[1024px]:flex-nowrap">
            <div className="relative flex-1 min-[640px]:w-[230px] min-[640px]:flex-none">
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
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search developer..."
                aria-label="Search UAE developers or communities"
                className={`h-[40px] w-full rounded-[8px] border pl-9 pr-8 text-[13.5px] font-medium transition-colors focus:border-[#00C2CB] focus:outline-none ${
                  isDarkTheme
                    ? "border-white/[0.1] bg-[#121215] text-white placeholder:text-white/35"
                    : "border-black/[0.08] bg-white text-[#111111] placeholder:text-[#A1A1AA]"
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center text-[#71717A] hover:text-[#111111] dark:text-white/50 dark:hover:text-white"
                >
                  &times;
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Sort developers"
              className={`inline-flex h-[40px] shrink-0 items-center rounded-[8px] border p-1 ${
                isDarkTheme
                  ? "border-white/[0.09] bg-[#121215]"
                  : "border-black/[0.07] bg-[#F4F5F7]"
              }`}
            >
              <button
                type="button"
                onClick={() => setSortBy("featured")}
                className={`cursor-pointer rounded-[6px] px-3 py-1 text-[12.5px] font-semibold transition-colors ${
                  sortBy === "featured"
                    ? isDarkTheme
                      ? "bg-[#222228] text-white"
                      : "bg-white text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                    : "text-[#71717A] hover:text-[#111111] dark:text-white/50 dark:hover:text-white"
                }`}
              >
                Featured
              </button>
              <button
                type="button"
                onClick={() => setSortBy("az")}
                className={`cursor-pointer rounded-[6px] px-3 py-1 text-[12.5px] font-semibold transition-colors ${
                  sortBy === "az"
                    ? isDarkTheme
                      ? "bg-[#222228] text-white"
                      : "bg-white text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                    : "text-[#71717A] hover:text-[#111111] dark:text-white/50 dark:hover:text-white"
                }`}
              >
                A–Z
              </button>
            </div>
          </div>
        </div>

        {filteredDevelopers.length > 0 ? (
          <motion.div
            layout
            className="mt-7 grid grid-cols-1 gap-[12px] min-[760px]:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {filteredDevelopers.map((developer) => (
                <motion.article
                  key={developer.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={CARD_TRANSITION}
                  onClick={() => setSelectedDev(developer)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedDev(developer);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Inspect ${developer.name} developer profile`}
                  className={`group flex cursor-pointer flex-col justify-between rounded-[14px] border p-6 text-left transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#00C2CB]/50 ${
                    isDarkTheme
                      ? "border-white/[0.08] bg-[#121215] hover:border-[#00C2CB]/40"
                      : "border-black/[0.06] bg-white hover:border-[#00C2CB]/45 hover:shadow-[0_10px_28px_rgba(0,0,0,0.04)]"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <DeveloperBrandMark developer={developer} />
                      <div className="shrink-0 text-right">
                        <p className="text-[14.5px] font-semibold leading-none tabular-nums text-[#00A8B0] dark:text-[#01CCD2]">
                          {developer.typicalYield}
                        </p>
                        <p className="mt-1 text-[11.5px] font-medium text-[#8E8E93] dark:text-white/40">
                          {developer.emirate}
                        </p>
                      </div>
                    </div>

                    <h2 className="mt-5 text-[18px] font-semibold tracking-[-0.025em] text-[#111111] dark:text-white">
                      {developer.name}
                    </h2>

                    <p className="mt-2 line-clamp-2 text-[14.5px] leading-[1.58] text-[#52525B] dark:text-white/60">
                      {developer.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-black/[0.06] pt-4 dark:border-white/[0.07]">
                    <p className="truncate text-[13px] font-medium text-[#71717A] dark:text-white/50">
                      {developer.flagshipCommunities.join(" · ")}
                    </p>
                    <span
                      aria-hidden="true"
                      className="text-[13px] font-semibold text-[#00A8B0] transition-transform duration-200 group-hover:translate-x-0.5 dark:text-[#01CCD2]"
                    >
                      &rarr;
                    </span>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div
            className={`mt-7 flex flex-col items-center justify-center rounded-[14px] border px-6 py-14 text-center ${surfaceCard}`}
          >
            <p className="text-[17px] font-semibold text-[#111111] dark:text-white">
              No matching developers found
            </p>
            <p className="mt-2 text-[14px] text-[#71717A] dark:text-white/55">
              Clear your filter to view all {UAE_DEVELOPERS.length} verified UAE
              master developers.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 cursor-pointer rounded-[8px] bg-[#00C2CB] px-4 py-2 text-[13.5px] font-semibold text-[#041214]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* 3. Concise Off-Plan vs Ready Comparison */}
      <section className="mt-20 border-t border-black/[0.08] pt-14 dark:border-white/[0.08]">
        <SmoothReveal>
          <div className="flex flex-col justify-between gap-4 min-[810px]:flex-row min-[810px]:items-end">
            <h2 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[32px]">
              Primary off-plan vs. ready resale
            </h2>
            <div className="flex flex-wrap items-center gap-5 text-[13.5px] font-semibold">
              <Link
                href={DUSEAT_LINKS.globalInvestor}
                className="text-[#00A8B0] hover:underline dark:text-[#01CCD2]"
              >
                Global Investors &rarr;
              </Link>
              <Link
                href={DUSEAT_LINKS.globalAgents}
                className="text-[#00A8B0] hover:underline dark:text-[#01CCD2]"
              >
                Global Agents &rarr;
              </Link>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-[12px] min-[860px]:grid-cols-2">
            {ROLE_OF_AGENTS_DEVELOPERS.comparison.map((col, idx) => {
              const isContrast = idx === 1;
              return (
                <div
                  key={col.id}
                  className={`rounded-[14px] border p-6 min-[810px]:p-7 ${
                    isContrast
                      ? isDarkTheme
                        ? "border-white/[0.1] bg-[#16171C] text-white"
                        : "border-black/[0.08] bg-[#111114] text-white"
                      : isDarkTheme
                        ? "border-white/[0.08] bg-[#121215] text-white"
                        : "border-black/[0.06] bg-white text-[#111111]"
                  }`}
                >
                  <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#01CCD2]">
                    {col.label}
                  </p>
                  <h3
                    className={`mt-2 text-[20px] font-semibold tracking-[-0.03em] ${
                      isContrast || isDarkTheme ? "text-white" : "text-[#111111]"
                    }`}
                  >
                    {col.title}
                  </h3>
                  <ul className="mt-5 space-y-2.5">
                    {col.points.map((pt) => (
                      <li
                        key={pt}
                        className={`flex items-start gap-2.5 text-[14.5px] leading-[1.58] ${
                          isContrast || isDarkTheme
                            ? "text-white/75"
                            : "text-[#52525B]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00C2CB]"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </SmoothReveal>
      </section>

      {/* Developer Brief Modal */}
      <AnimatePresence>
        {selectedDev && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedDev(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 min-[810px]:bg-black/55 min-[810px]:backdrop-blur-[6px]"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="developer-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: PANEL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-[520px] overflow-hidden rounded-[16px] border p-6 shadow-[0_30px_80px_rgba(0,0,0,0.32)] min-[640px]:p-8 ${
                isDarkTheme
                  ? "border-white/[0.1] bg-[#121215] text-white"
                  : "border-black/[0.08] bg-white text-[#111111]"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <DeveloperBrandMark developer={selectedDev} size="modal" />
                  <h2
                    id="developer-modal-title"
                    className="mt-3 text-[22px] font-semibold tracking-[-0.03em] text-[#111111] dark:text-white"
                  >
                    {selectedDev.name}
                  </h2>
                  <p className="mt-0.5 text-[13.5px] font-medium text-[#00A8B0] dark:text-[#01CCD2]">
                    {selectedDev.specialization}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedDev(null)}
                  aria-label="Close developer brief"
                  className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border transition-colors ${
                    isDarkTheme
                      ? "border-white/12 text-white/70 hover:bg-[#1E1F26] hover:text-white"
                      : "border-black/10 text-[#52525B] hover:bg-black/5 hover:text-[#111111]"
                  }`}
                >
                  &times;
                </button>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 border-y border-black/[0.07] py-4 dark:border-white/[0.08]">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8E8E93] dark:text-white/40">
                    Emirate
                  </p>
                  <p className="mt-1 text-[14.5px] font-semibold text-[#111111] dark:text-white">
                    {selectedDev.emirate}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8E8E93] dark:text-white/40">
                    Typical Yield
                  </p>
                  <p className="mt-1 text-[14.5px] font-semibold tabular-nums text-[#00A8B0] dark:text-[#01CCD2]">
                    {selectedDev.typicalYield}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8E8E93] dark:text-white/40">
                    Protection
                  </p>
                  <p className="mt-1 text-[14.5px] font-semibold text-[#111111] dark:text-white">
                    DLD Escrow
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[14.5px] leading-[1.65] text-[#52525B] dark:text-white/70">
                {selectedDev.excerpt}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {selectedDev.flagshipCommunities.map((community) => (
                  <span
                    key={community}
                    className={`rounded-[6px] border px-2.5 py-1 text-[12px] font-medium ${
                      isDarkTheme
                        ? "border-white/[0.1] bg-[#1A1A20] text-white/85"
                        : "border-black/[0.07] bg-[#F4F5F7] text-[#27272A]"
                    }`}
                  >
                    {community}
                  </span>
                ))}
              </div>

              <Link
                href="/QR"
                className="mt-6 inline-flex h-[42px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#00C2CB] px-5 text-[14px] font-semibold text-[#041214] transition-colors hover:bg-[#01CCD2]"
              >
                <span>Request Offers for {selectedDev.name}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
