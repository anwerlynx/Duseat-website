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
  duration: 0.28,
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
      <div className="flex h-[34px] items-center">
        <Image
          src={developer.logoSrc}
          alt={developer.name}
          width={developer.logoWidth}
          height={developer.logoHeight}
          unoptimized
          style={{ width: `${renderW}px`, height: `${renderH}px` }}
          className="max-h-[34px] w-auto select-none object-contain object-left brightness-[0.28] contrast-[1.15] transition-[filter,opacity] duration-300 dark:brightness-0 dark:contrast-100 dark:invert"
        />
      </div>
    );
  }

  return (
    <div className="flex h-[34px] items-center gap-2.5">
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
                UAE Developers
              </span>
            </nav>

            <span className="text-[12.5px] font-medium text-[#00A8B0] dark:text-[#01CCD2]">
              RERA &amp; DLD Escrow Registered Directory
            </span>
          </div>

          <div className="mx-auto mt-10 max-w-[640px] text-center min-[810px]:mt-14">
            <h1 className="text-[34px] font-semibold leading-[1.08] tracking-[-0.038em] text-[#111111] dark:text-white min-[640px]:text-[42px] min-[960px]:text-[48px]">
              Leading UAE developers,
              <br />
              verified under one roof
            </h1>

            <p className="mt-5 text-[15.5px] font-normal leading-[1.6] tracking-[-0.012em] text-[#52525B] dark:text-white/65 min-[810px]:text-[16.5px]">
              Compare RERA-registered master developers across Dubai, Abu Dhabi,
              and Sharjah. Post your brief once on Duseat to receive competing,
              escrow-protected offers from verified agents.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/QR"
                className="inline-flex h-[42px] items-center gap-2 rounded-[8px] bg-[#00C2CB] px-5 text-[14px] font-semibold tracking-[-0.015em] text-[#041214] transition-colors hover:bg-[#01CCD2] active:scale-[0.98]"
              >
                <span>Request Verified Offers</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <a
                href="#role-of-agents-developers"
                className={`inline-flex h-[42px] items-center rounded-[8px] border px-4 text-[13.5px] font-medium transition-colors ${
                  isDarkTheme
                    ? "border-white/[0.12] text-white/80 hover:border-white/25 hover:text-white"
                    : "border-black/[0.1] text-[#27272A] hover:border-black/25 hover:text-[#111111]"
                }`}
              >
                How Agents &amp; Developers Work
              </a>
            </div>
          </div>
        </SmoothReveal>

        {/* 2x2 Architectural Bento Mosaic */}
        <div className="mt-12 grid grid-cols-1 gap-[12px] min-[900px]:mt-14 min-[900px]:h-[500px] min-[900px]:grid-cols-2">
          <motion.div
            initial={{ opacity: 0.001, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: PANEL_EASE }}
            className={`group relative h-[320px] overflow-hidden rounded-[16px] border min-[900px]:row-span-2 min-[900px]:h-full ${surfaceCard}`}
          >
            <Image
              src={dubaiPhotoSrc}
              alt="Dubai skyline showcasing tier-one UAE master developers"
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
              <span>{UAE_DEVELOPERS.length} Verified Master Developers</span>
              <span className="text-white/75">Dubai &middot; Abu Dhabi &middot; Sharjah</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0.001, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: PANEL_EASE }}
            className={`group relative flex h-[244px] items-stretch justify-between overflow-hidden rounded-[16px] border px-6 pt-6 transition-colors duration-200 hover:border-black/[0.14] dark:hover:border-white/[0.16] min-[900px]:h-auto ${surfaceCard}`}
          >
            <div className="flex max-w-[260px] flex-col justify-between pb-6">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#00A8B0] dark:text-[#01CCD2]">
                  Verified Inventory
                </p>
                <p className="mt-2 text-[34px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[#111111] dark:text-white min-[1040px]:text-[38px]">
                  5.5–9%
                </p>
                <p className="mt-1.5 text-[14px] font-medium text-[#52525B] dark:text-white/65">
                  Typical annual UAE rental yields
                </p>
              </div>
              <div className="text-[13px] font-medium text-[#52525B] dark:text-white/60">
                Off-Plan Launches &middot; Ready Units
              </div>
            </div>

            <div className="relative flex w-[144px] shrink-0 items-start justify-end pt-1 min-[520px]:w-[168px]">
              <Image
                src="/images/duseat/screen-2.webp"
                alt="Duseat deal budget confirmation screen"
                width={800}
                height={1422}
                unoptimized
                priority
                className="h-auto w-full select-none object-contain object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5"
              />
            </div>
          </motion.div>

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
              <span>Regulatory Protection</span>
              <span className="text-white/75">DLD &amp; DMT Regulated</span>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div>
                <p className="text-[34px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[#01CCD2] min-[1040px]:text-[40px]">
                  100%
                </p>
                <p className="mt-2 text-[14px] font-semibold text-white">
                  Escrow-Protected Projects
                </p>
              </div>
              <div>
                <p className="text-[34px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-white min-[1040px]:text-[40px]">
                  1–3 Hr
                </p>
                <p className="mt-2 text-[14px] font-semibold text-white">
                  Competing Agent Offers
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Authentic Monochrome UAE Developer Marquee */}
      <div className="mt-14 border-y border-black/[0.06] dark:border-white/[0.07]">
        <PartnerTicker />
      </div>

      {/* 3. Unified Filter Bar & 2-Column Editorial Directory */}
      <section
        aria-label="UAE Real Estate Developers Directory"
        className="mx-auto mt-12 w-full max-w-[1200px] px-5 min-[810px]:mt-16 min-[810px]:px-10"
      >
        <div className="flex flex-col gap-4 border-b border-black/[0.08] pb-5 dark:border-white/[0.08] min-[1024px]:flex-row min-[1024px]:items-center min-[1024px]:justify-between">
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

          <div className="flex flex-wrap items-center gap-2.5 min-[1024px]:flex-nowrap">
            <div className="relative flex-1 min-[640px]:w-[250px] min-[640px]:flex-none">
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
                placeholder="Search developer or area..."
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
                  className="absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[#71717A] hover:text-[#111111] dark:text-white/50 dark:hover:text-white"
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

        <div className="mt-5 flex items-center justify-between text-[13px] text-[#71717A] dark:text-white/45">
          <span>
            Showing{" "}
            <strong className="font-semibold text-[#111111] dark:text-white">
              {filteredDevelopers.length}
            </strong>{" "}
            of {UAE_DEVELOPERS.length} verified developers
          </span>
          <span className="hidden min-[640px]:inline">
            Click any developer to inspect full brief &amp; request offers
          </span>
        </div>

        {filteredDevelopers.length > 0 ? (
          <motion.div
            layout
            className="mt-5 grid grid-cols-1 gap-[12px] min-[760px]:grid-cols-2"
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
                  className={`group flex cursor-pointer flex-col justify-between rounded-[14px] border p-6 text-left transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#00C2CB]/50 min-[810px]:p-7 ${
                    isDarkTheme
                      ? "border-white/[0.08] bg-[#121215] hover:border-[#00C2CB]/40"
                      : "border-black/[0.06] bg-white hover:border-[#00C2CB]/45 hover:shadow-[0_10px_28px_rgba(0,0,0,0.04)]"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <DeveloperBrandMark developer={developer} />

                      <div className="shrink-0 text-right">
                        <p className="text-[15px] font-semibold leading-none tracking-[-0.02em] tabular-nums text-[#00A8B0] dark:text-[#01CCD2]">
                          {developer.typicalYield}
                        </p>
                        <p className="mt-1 text-[11.5px] font-medium text-[#8E8E93] dark:text-white/40">
                          {developer.emirate} &middot; Yield
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <h2 className="text-[18px] font-semibold tracking-[-0.025em] text-[#111111] dark:text-white">
                        {developer.name}
                      </h2>
                      <span
                        aria-hidden="true"
                        className="text-[#D4D4D8] dark:text-white/25"
                      >
                        &middot;
                      </span>
                      <span className="text-[13.5px] font-medium text-[#71717A] dark:text-white/55">
                        {developer.specialization}
                      </span>
                    </div>

                    <p className="mt-2.5 line-clamp-2 text-[14.5px] leading-[1.6] tracking-[-0.01em] text-[#52525B] dark:text-white/60">
                      {developer.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-black/[0.06] pt-4 dark:border-white/[0.07]">
                    <p className="truncate text-[13px] font-medium text-[#52525B] dark:text-white/55">
                      {developer.flagshipCommunities.join(" · ")}
                    </p>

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
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div
            className={`mt-6 flex flex-col items-center justify-center rounded-[14px] border px-6 py-16 text-center ${surfaceCard}`}
          >
            <p className="text-[17px] font-semibold tracking-[-0.025em] text-[#111111] dark:text-white">
              No matching developers found
            </p>
            <p className="mt-2 max-w-[380px] text-[14px] leading-[1.6] text-[#71717A] dark:text-white/55">
              Try clearing your search or switching back to All to browse every
              verified UAE master developer on Duseat.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex h-[40px] cursor-pointer items-center rounded-[8px] bg-[#00C2CB] px-5 text-[13.5px] font-semibold text-[#041214] transition-colors hover:bg-[#01CCD2]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* 4. Editorial Guide: Role of Agents and Developers */}
      <section
        id="role-of-agents-developers"
        aria-label="Role of Agents and Developers Guide"
        className="mx-auto mt-20 w-full max-w-[1200px] scroll-mt-24 px-5 min-[810px]:mt-24 min-[810px]:px-10"
      >
        <SmoothReveal>
          <div className="border-t border-black/[0.08] pt-12 dark:border-white/[0.08]">
            <div className="grid grid-cols-1 gap-10 min-[960px]:grid-cols-12 min-[960px]:gap-14">
              <div className="min-[960px]:col-span-4">
                <h2 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[34px]">
                  {ROLE_OF_AGENTS_DEVELOPERS.title}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#52525B] dark:text-white/60">
                  {ROLE_OF_AGENTS_DEVELOPERS.subtitle}
                </p>
                <div className="mt-6 flex flex-col gap-2.5 text-[14px] font-semibold">
                  <Link
                    href={DUSEAT_LINKS.globalInvestor}
                    className="inline-flex items-center gap-1.5 text-[#00A8B0] hover:underline dark:text-[#01CCD2]"
                  >
                    <span>Explore Global Investors Hub</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                  <Link
                    href={DUSEAT_LINKS.globalAgents}
                    className="inline-flex items-center gap-1.5 text-[#00A8B0] hover:underline dark:text-[#01CCD2]"
                  >
                    <span>Explore Global Agents Hub</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>

              <div className="divide-y divide-black/[0.07] dark:divide-white/[0.08] min-[960px]:col-span-8">
                {ROLE_OF_AGENTS_DEVELOPERS.questions.map((item, idx) => (
                  <div
                    key={item.id}
                    className={idx === 0 ? "pb-8" : "pt-8"}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[12px] font-semibold tabular-nums text-[#00A8B0] dark:text-[#01CCD2]">
                        0{idx + 1}
                      </span>
                      <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#71717A] dark:text-white/45">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-[20px] font-semibold leading-[1.28] tracking-[-0.03em] text-[#111111] dark:text-white min-[810px]:text-[22px]">
                      {item.question}
                    </h3>

                    <p className="mt-2.5 text-[15px] leading-[1.65] text-[#52525B] dark:text-white/65">
                      {item.answer}
                    </p>

                    <ul className="mt-4 grid grid-cols-1 gap-2">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#27272A] dark:text-white/75"
                        >
                          <svg
                            width="15"
                            height="15"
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
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-[12px] min-[860px]:grid-cols-2">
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
                        isContrast || isDarkTheme
                          ? "text-white"
                          : "text-[#111111]"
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
          </div>
        </SmoothReveal>
      </section>

      {/* 5. Interactive Developer Brief Modal */}
      <AnimatePresence>
        {selectedDev && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedDev(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[6px]"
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
              className={`w-full max-w-[540px] overflow-hidden rounded-[16px] border p-6 shadow-[0_30px_80px_rgba(0,0,0,0.32)] min-[640px]:p-8 ${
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

              <div className="mt-6 grid grid-cols-3 gap-3 border-y border-black/[0.07] py-4 dark:border-white/[0.08]">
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
                    Escrow Verified
                  </p>
                </div>
              </div>

              <p className="mt-5 text-[14.5px] leading-[1.65] text-[#52525B] dark:text-white/70">
                {selectedDev.excerpt}
              </p>

              <div className="mt-5">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#8E8E93] dark:text-white/45">
                  Flagship Communities
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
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
              </div>

              <div className="mt-5 flex items-center gap-2 text-[12.5px] font-medium text-[#71717A] dark:text-white/55">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0 text-[#00C2CB]"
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
                <span>{selectedDev.verifiedNote}</span>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 min-[460px]:flex-row">
                <Link
                  href="/QR"
                  className="inline-flex h-[42px] flex-1 items-center justify-center gap-2 rounded-[8px] bg-[#00C2CB] px-5 text-[14px] font-semibold text-[#041214] transition-colors hover:bg-[#01CCD2]"
                >
                  <span>Request Offers for {selectedDev.name}</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
