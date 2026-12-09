"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SmoothReveal } from "./SmoothReveal";
import { DUSEAT_LINKS } from "@/data/content";

type CountryCode = "AE" | "SA" | "DE" | "GB" | "EG" | "SG";
type RequestFilter = "All" | "Investment" | "Living" | "Off-plan" | "Ready";

interface LiveInvestorRequest {
  id: string;
  investorName: string;
  country: CountryCode;
  countryLabel: string;
  avatarSrc: string;
  onlineLabel: string;
  postedAgo: string;
  summary: string;
  note: string;
  budget: string;
  type: "Investment" | "Living";
  method: "Off-plan" | "Ready";
  offersCount: number;
  communities: string[];
  preferredPlan: string;
}

const LIVE_INVESTOR_REQUESTS: LiveInvestorRequest[] = [
  {
    id: "req-marina-yield",
    investorName: "Tariq Al Mansoori",
    country: "AE",
    countryLabel: "United Arab Emirates",
    avatarSrc: "/images/duseat/avatar-khalifa.webp",
    onlineLabel: "Online (Avg 8m)",
    postedAgo: "4 min ago",
    summary:
      "Looking for a 2 Bedroom Marina-view apartment in Emaar Beachfront or Dubai Marina for high-yield holiday rental.",
    note: "Strong 8%+ short-term ROI and private beach access preferred.",
    budget: "2.5M–3.5M AED",
    type: "Investment",
    method: "Ready",
    offersCount: 14,
    communities: ["Emaar Beachfront", "Dubai Marina"],
    preferredPlan: "Cash buyer · Immediate transfer",
  },
  {
    id: "req-creek-offplan",
    investorName: "Nadia Al Harbi",
    country: "SA",
    countryLabel: "Saudi Arabia",
    avatarSrc: "/images/avatars/fatima.png",
    onlineLabel: "Online (Avg 10m)",
    postedAgo: "11 min ago",
    summary:
      "Interested in a 3 Bedroom waterfront off-plan residence in Dubai Creek Harbour with developer post-handover terms.",
    note: "Flexible 60/40 payment plan & Golden Visa eligible.",
    budget: "3M–4.2M AED",
    type: "Investment",
    method: "Off-plan",
    offersCount: 19,
    communities: ["Dubai Creek Harbour", "Creek Beach"],
    preferredPlan: "60/40 post-handover developer plan",
  },
  {
    id: "req-hills-family",
    investorName: "Daniel Weber",
    country: "DE",
    countryLabel: "Germany",
    avatarSrc: "/images/avatars/linus.png",
    onlineLabel: "Online (Avg 12m)",
    postedAgo: "19 min ago",
    summary:
      "Searching for a modern 4 Bedroom townhouse in Dubai Hills Estate or Tilal Al Ghaf for family relocation.",
    note: "Near international schools, parks, and quiet corner plot.",
    budget: "4.5M–5.5M AED",
    type: "Living",
    method: "Ready",
    offersCount: 9,
    communities: ["Dubai Hills Estate", "Tilal Al Ghaf"],
    preferredPlan: "Pre-approved UAE mortgage",
  },
  {
    id: "req-downtown-roi",
    investorName: "Claire Bennett",
    country: "GB",
    countryLabel: "United Kingdom",
    avatarSrc: "/images/avatars/elizabeth.png",
    onlineLabel: "Online (Avg 6m)",
    postedAgo: "34 min ago",
    summary:
      "Looking for a high-floor 1 Bedroom investment unit in Business Bay or Downtown Dubai near Metro access.",
    note: "Minimum 7.5% net rental yield with low service charges.",
    budget: "1.4M–1.9M AED",
    type: "Investment",
    method: "Ready",
    offersCount: 23,
    communities: ["Business Bay", "Downtown Dubai"],
    preferredPlan: "Cash buyer · Ready tenanted or vacant",
  },
  {
    id: "req-ranches-villa",
    investorName: "Omar El-Sayed",
    country: "EG",
    countryLabel: "Egypt",
    avatarSrc: "/images/duseat/avatar-omar.webp",
    onlineLabel: "Online (Avg 10m)",
    postedAgo: "48 min ago",
    summary:
      "Seeking a spacious 5 Bedroom standalone villa in Arabian Ranches 3 or Damac Lagoons with private pool space.",
    note: "Open to handover within 12 months, direct cash purchase.",
    budget: "6M–8M AED",
    type: "Living",
    method: "Off-plan",
    offersCount: 11,
    communities: ["Arabian Ranches 3", "Damac Lagoons"],
    preferredPlan: "Direct cash · Near handover",
  },
  {
    id: "req-palm-penthouse",
    investorName: "Marcus Tan",
    country: "SG",
    countryLabel: "Singapore",
    avatarSrc: "/images/duseat/avatar-mohamed.webp",
    onlineLabel: "Online (Avg 15m)",
    postedAgo: "1 hr ago",
    summary:
      "Looking for a branded 3 Bedroom penthouse in Palm Jumeirah or Saadiyat Island with panoramic sea views.",
    note: "Strong capital appreciation and direct developer allocation.",
    budget: "9M–12M AED",
    type: "Investment",
    method: "Off-plan",
    offersCount: 17,
    communities: ["Palm Jumeirah", "Saadiyat Island"],
    preferredPlan: "50/50 construction-linked milestones",
  },
];

const FILTERS: RequestFilter[] = [
  "All",
  "Investment",
  "Living",
  "Off-plan",
  "Ready",
];

function CountryFlagBadge({ code }: { code: CountryCode }) {
  switch (code) {
    case "AE":
      return (
        <svg viewBox="0 0 24 16" className="h-full w-full" aria-hidden="true">
          <rect width="24" height="5.33" fill="#00732F" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#000000" />
          <rect width="6.5" height="16" fill="#FF0000" />
        </svg>
      );
    case "SA":
      return (
        <svg viewBox="0 0 24 16" className="h-full w-full" aria-hidden="true">
          <rect width="24" height="16" fill="#006C35" />
          <rect x="5" y="5.5" width="14" height="2" rx="1" fill="#FFFFFF" />
          <rect x="6.5" y="9.5" width="11" height="1.4" rx="0.7" fill="#FFFFFF" />
        </svg>
      );
    case "DE":
      return (
        <svg viewBox="0 0 24 16" className="h-full w-full" aria-hidden="true">
          <rect width="24" height="5.33" fill="#111111" />
          <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
          <rect y="10.67" width="24" height="5.33" fill="#FFCE00" />
        </svg>
      );
    case "GB":
      return (
        <svg viewBox="0 0 24 16" className="h-full w-full" aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="2.8" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.2" />
          <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="4.4" />
          <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.4" />
        </svg>
      );
    case "EG":
      return (
        <svg viewBox="0 0 24 16" className="h-full w-full" aria-hidden="true">
          <rect width="24" height="5.33" fill="#CE1126" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#111111" />
          <circle cx="12" cy="8" r="1.4" fill="#C09300" />
        </svg>
      );
    case "SG":
      return (
        <svg viewBox="0 0 24 16" className="h-full w-full" aria-hidden="true">
          <rect width="24" height="8" fill="#EF3340" />
          <rect y="8" width="24" height="8" fill="#FFFFFF" />
          <circle cx="6.5" cy="4.2" r="2.3" fill="#FFFFFF" />
          <circle cx="7.4" cy="4.2" r="1.9" fill="#EF3340" />
        </svg>
      );
  }
}

function VerifiedSealIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-[17px] w-[17px] shrink-0 text-[#00BFC8]"
    >
      <path
        d="M12 2.2l2.3 1.7 2.8-.2 1.2 2.6 2.5 1.3-.3 2.8 1.6 2.3-1.6 2.3.3 2.8-2.5 1.3-1.2 2.6-2.8-.2L12 21.8l-2.3-1.7-2.8.2-1.2-2.6-2.5-1.3.3-2.8L1.9 12l1.6-2.3-.3-2.8 2.5-1.3 1.2-2.6 2.8.2L12 2.2z"
        fill="currentColor"
      />
      <path
        d="M8.7 12.2l2.2 2.2 4.6-4.6"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LatestRequestsSection() {
  const [activeFilter, setActiveFilter] = useState<RequestFilter>("All");
  const [selectedRequest, setSelectedRequest] =
    useState<LiveInvestorRequest | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [stageWidth, setStageWidth] = useState(1160);

  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const wheelLockRef = useRef<number>(0);

  const filteredRequests = useMemo(() => {
    if (activeFilter === "All") return LIVE_INVESTOR_REQUESTS;
    return LIVE_INVESTOR_REQUESTS.filter(
      (req) => req.type === activeFilter || req.method === activeFilter
    );
  }, [activeFilter]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateWidth = () => {
      setStageWidth(el.clientWidth || 1160);
    };
    updateWidth();

    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedRequest) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedRequest(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedRequest]);

  // Responsive card dimensions intentionally leave a crisp peek of the next card on the right
  const isCompactViewport = stageWidth < 680;
  const cardGap = isCompactViewport ? 12 : 16;
  const cardWidth = isCompactViewport
    ? Math.max(292, Math.min(320, stageWidth - 28))
    : stageWidth >= 1040
      ? 344
      : 332;
  const stride = cardWidth + cardGap;

  const visibleCount = Math.max(1, Math.floor((stageWidth + cardGap) / stride));
  const maxIndex = Math.max(0, filteredRequests.length - visibleCount);
  const clampedIndex = Math.min(slideIndex, maxIndex);

  const totalTrackWidth =
    filteredRequests.length * cardWidth +
    Math.max(0, filteredRequests.length - 1) * cardGap;
  const maxOffset = Math.max(0, totalTrackWidth - stageWidth);
  const targetOffset =
    maxIndex === 0
      ? 0
      : clampedIndex >= maxIndex
        ? maxOffset
        : Math.min(clampedIndex * stride, maxOffset);

  const canPrev = clampedIndex > 0;
  const canNext = clampedIndex < maxIndex;

  const goPrev = () => setSlideIndex((prev) => Math.max(0, Math.min(prev, maxIndex) - 1));
  const goNext = () => setSlideIndex((prev) => Math.min(maxIndex, Math.min(prev, maxIndex) + 1));

  // Strictly horizontal touch swipe — NEVER interferes with vertical page scroll
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const t = e.changedTouches[0];
    if (!start || !t) return;

    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.55) {
      if (dx < 0 && canNext) goNext();
      else if (dx > 0 && canPrev) goPrev();
    }
  };

  // Deliberate horizontal-only two-finger trackpad swipe (never intercepts vertical deltaY)
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const absX = Math.abs(e.deltaX);
    const absY = Math.abs(e.deltaY);
    if (absX < 28 || absX < absY * 1.8) return;

    const now = Date.now();
    if (now - wheelLockRef.current < 420) return;
    wheelLockRef.current = now;

    if (e.deltaX > 0 && canNext) goNext();
    else if (e.deltaX < 0 && canPrev) goPrev();
  };

  const rangeStart = filteredRequests.length === 0 ? 0 : clampedIndex + 1;
  const rangeEnd = Math.min(filteredRequests.length, clampedIndex + visibleCount);

  return (
    <section
      id="live-requests"
      aria-label="Latest Investor Requests from the Duseat App"
      className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col items-center px-5 py-[84px] min-[810px]:px-10 min-[810px]:py-[104px]"
    >
      {/* Plandex / Lunera Centered Header */}
      <SmoothReveal className="flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white px-3.5 py-1.5 text-[13px] font-medium leading-none tracking-[-0.01em] text-[#595959] shadow-[0_2px_10px_rgba(0,0,0,0.04)] dark:border-white/10 dark:bg-[#111624] dark:text-white/75 dark:shadow-none">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-65" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
          </span>
          <span>Live from the App</span>
        </span>

        <h2 className="mt-5 text-[32px] font-semibold leading-[1.18] tracking-[-0.03em] min-[810px]:text-[40px]">
          <span className="text-black dark:text-white">Latest investor </span>
          <span className="text-[#787878] dark:text-white/50">requests</span>
        </h2>

        <p className="mt-3 max-w-[480px] text-[15px] font-medium leading-[1.45] tracking-[-0.02em] text-[#787878] dark:text-white/60 min-[810px]:text-[16px]">
          Real budgets and verified global buyers — browse active UAE property
          requests straight from the Duseat app.
        </p>
      </SmoothReveal>

      {/* Filter Pills + Always-Visible Left/Right Controls & Live Counter */}
      <div className="mt-8 flex w-full max-w-[1160px] flex-col gap-3.5 min-[760px]:mt-9 min-[760px]:flex-row min-[760px]:items-center min-[760px]:justify-between">
        <div
          role="tablist"
          aria-label="Filter investor requests"
          className="flex flex-wrap items-center gap-1.5"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveFilter(filter);
                  setSlideIndex(0);
                }}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-[-0.01em] transition-all duration-200 min-[810px]:px-4 min-[810px]:py-2 min-[810px]:text-[13.5px] ${
                  isActive
                    ? "bg-[#131515] text-white shadow-[0_4px_14px_rgba(19,21,21,0.18)] dark:bg-white dark:text-[#0B0F1A]"
                    : "border border-black/[0.06] bg-white text-[#5C6060] hover:border-black/[0.14] hover:text-[#131515] dark:border-white/10 dark:bg-[#111624] dark:text-white/70 dark:hover:border-white/25 dark:hover:text-white"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Always-Visible Prev / Next Controls + Clear Left-Right Hint */}
        <div className="flex items-center justify-between gap-3 min-[760px]:justify-end">
          <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#787878] dark:text-white/60">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="text-[#00C2CB]">
              <path
                d="M5 4L1.5 8L5 12M11 4L14.5 8L11 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>
              {rangeStart === rangeEnd
                ? `${rangeStart} of ${filteredRequests.length}`
                : `${rangeStart}–${rangeEnd} of ${filteredRequests.length}`}{" "}
              requests
            </span>
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              disabled={!canPrev}
              aria-label="Previous requests"
              className={`flex h-[38px] w-[38px] items-center justify-center rounded-full border transition-all min-[810px]:h-[40px] min-[810px]:w-[40px] ${
                canPrev
                  ? "cursor-pointer border-black/[0.09] bg-white text-[#131515] shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:border-[#131515] hover:bg-[#131515] hover:text-white active:scale-[0.94] dark:border-white/15 dark:bg-[#111624] dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-[#0B0F1A]"
                  : "cursor-not-allowed border-black/[0.05] bg-black/[0.02] text-black/25 dark:border-white/[0.06] dark:bg-white/[0.03] dark:text-white/25"
              }`}
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={!canNext}
              aria-label="Next requests"
              className={`flex h-[38px] w-[38px] items-center justify-center rounded-full border transition-all min-[810px]:h-[40px] min-[810px]:w-[40px] ${
                canNext
                  ? "cursor-pointer border-black/[0.09] bg-white text-[#131515] shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:border-[#131515] hover:bg-[#131515] hover:text-white active:scale-[0.94] dark:border-white/15 dark:bg-[#111624] dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-[#0B0F1A]"
                  : "cursor-not-allowed border-black/[0.05] bg-black/[0.02] text-black/25 dark:border-white/[0.06] dark:bg-white/[0.03] dark:text-white/25"
              }`}
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M6 3.5L10.5 8L6 12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Zero-Scroll-Blocking GPU Carousel Stage (touch-pan-y + overflow-hidden -> vertical scroll NEVER snags) */}
      <div
        ref={stageRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheel}
        className="relative mt-5 w-full max-w-[1160px] touch-pan-y overflow-hidden py-1.5"
      >
        <motion.div
          animate={{ x: -targetOffset }}
          transition={{
            type: "spring",
            stiffness: 320,
            damping: 34,
            mass: 0.9,
          }}
          style={{ gap: `${cardGap}px` }}
          className="flex will-change-transform"
        >
          {filteredRequests.map((req, idx) => (
            <motion.article
              key={req.id}
              initial={{ opacity: 0.001, y: 20, scale: 0.985, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.75,
                delay: Math.min(idx, 3) * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ width: `${cardWidth}px` }}
              className="flex shrink-0 flex-col justify-between rounded-[24px] border border-black/[0.05] bg-[#F6F7F9] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.065)] dark:border-white/[0.08] dark:bg-[#0E1320] dark:hover:border-white/[0.15] min-[810px]:p-[18px]"
            >
              <div>
                {/* Header Row: Avatar + Country Flag + Name/Verified/Online + Timestamp */}
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="relative h-[44px] w-[44px] shrink-0">
                      <Image
                        src={req.avatarSrc}
                        alt={req.investorName}
                        width={96}
                        height={96}
                        sizes="44px"
                        className="h-[44px] w-[44px] rounded-full object-cover ring-2 ring-white shadow-sm dark:ring-[#1B2234]"
                      />
                      <span
                        title={req.countryLabel}
                        className="absolute -left-1 -top-0.5 block h-[13px] w-[19px] overflow-hidden rounded-[3px] ring-[1.5px] ring-white shadow-xs dark:ring-[#0E1320]"
                      >
                        <CountryFlagBadge code={req.country} />
                      </span>
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="truncate text-[15px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#111111] dark:text-white">
                          {req.investorName}
                        </h3>
                        <VerifiedSealIcon />
                      </div>
                      <p className="mt-1 flex items-center gap-1.5 text-[12.5px] font-medium leading-none text-[#8B919A] dark:text-white/50">
                        <span className="h-[6.5px] w-[6.5px] rounded-full bg-[#16A34A]" />
                        <span>{req.onlineLabel}</span>
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 pt-0.5 text-[12px] font-medium text-[#9CA3AF] dark:text-white/45">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.9" />
                      <path d="M12 7.5V12l3 1.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                    </svg>
                    <span>{req.postedAgo}</span>
                  </span>
                </div>

                {/* Main Request Description */}
                <p className="mt-3.5 line-clamp-3 min-h-[62px] text-[14.5px] font-semibold leading-[1.42] tracking-[-0.015em] text-[#111111] dark:text-white/95">
                  {req.summary}
                </p>

                {/* Note Line */}
                <div className="mt-2 flex min-h-[36px] items-start gap-1.5 text-[12.5px] leading-[1.4] text-[#6B7280] dark:text-white/55">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="mt-[2px] h-[13px] w-[13px] shrink-0 text-[#B0B7C0] dark:text-white/35"
                  >
                    <path
                      d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path d="M14 3v5h5" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                  <p className="line-clamp-2">
                    <span className="text-[#9CA3AF] dark:text-white/40">Note: </span>
                    {req.note}
                  </p>
                </div>

                {/* Proportional 3-Chip Specs Row */}
                <div className="mt-3.5 grid grid-cols-[1.32fr_0.92fr_0.76fr] gap-1.5">
                  <div className="rounded-[12px] bg-white px-2.5 py-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border dark:border-white/[0.06] dark:bg-[#161D2E]">
                    <div className="flex items-center gap-1 text-[11px] font-medium text-[#9CA3AF] dark:text-white/45">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d="M9 5h6l-1 3h-4L9 5zM6 15a6 6 0 1 1 12 0c0 3.2-2.2 5-6 5s-6-1.8-6-5z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>Budget</span>
                    </div>
                    <p className="mt-0.5 whitespace-nowrap text-[11.5px] font-semibold tracking-[-0.025em] text-[#111111] dark:text-white">
                      {req.budget}
                    </p>
                  </div>

                  <div className="rounded-[12px] bg-white px-2.5 py-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border dark:border-white/[0.06] dark:bg-[#161D2E]">
                    <div className="flex items-center gap-1 text-[11px] font-medium text-[#9CA3AF] dark:text-white/45">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>Type</span>
                    </div>
                    <p className="mt-0.5 whitespace-nowrap text-[11.5px] font-semibold tracking-[-0.02em] text-[#111111] dark:text-white">
                      {req.type}
                    </p>
                  </div>

                  <div className="rounded-[12px] bg-white px-2 py-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border dark:border-white/[0.06] dark:bg-[#161D2E]">
                    <div className="flex items-center gap-1 text-[11px] font-medium text-[#9CA3AF] dark:text-white/45">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="2.5" y="6" width="19" height="12" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
                        <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.8" />
                      </svg>
                      <span>Method</span>
                    </div>
                    <p className="mt-0.5 whitespace-nowrap text-[11.5px] font-semibold tracking-[-0.02em] text-[#111111] dark:text-white">
                      {req.method}
                    </p>
                  </div>
                </div>

                {/* Competing Offers Pill */}
                <div className="mt-3">
                  <span className="inline-flex items-center gap-1.5 rounded-[9px] bg-[#D9F5F7] px-2.5 py-1 text-[12px] font-semibold text-[#00A5B0] dark:bg-[#00C2CB]/15 dark:text-[#45E4EC]">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H11l-4.5 3.5V16H6.5A2.5 2.5 0 0 1 4 13.5v-7z"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{req.offersCount} offers</span>
                  </span>
                </div>
              </div>

              {/* Exact Duseat App 3-Button Action Bar */}
              <div className="mt-3.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedRequest(req)}
                  className="flex h-[39px] flex-1 cursor-pointer items-center justify-center rounded-[12px] border-[1.5px] border-[#00C2CB] bg-white text-[13.5px] font-semibold tracking-[-0.01em] text-[#00A5B0] transition-colors hover:bg-[#EEFCFD] active:scale-[0.98] dark:border-[#00C2CB]/65 dark:bg-transparent dark:text-[#45E4EC] dark:hover:bg-[#00C2CB]/15"
                >
                  View details
                </button>
                <Link
                  href="/QR"
                  className="flex h-[39px] flex-1 items-center justify-center rounded-[12px] bg-[#00C2CB] text-[13.5px] font-semibold tracking-[-0.01em] text-white transition-colors hover:bg-[#00B2BA] active:scale-[0.98]"
                >
                  Apply
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedRequest(req)}
                  aria-label={`More options for ${req.investorName}'s request`}
                  className="flex h-[39px] w-[39px] shrink-0 cursor-pointer items-center justify-center rounded-[12px] bg-[#00C2CB] text-white transition-colors hover:bg-[#00B2BA] active:scale-[0.96]"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <circle cx="6.5" cy="12" r="1.7" />
                    <circle cx="12" cy="12" r="1.7" />
                    <circle cx="17.5" cy="12" r="1.7" />
                  </svg>
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Soft Directional Edge Gradients Signalling More Cards Left / Right */}
        {canPrev && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-3 bg-gradient-to-r from-[#FCFCFC]/90 to-transparent dark:from-[#060911]/90 min-[810px]:w-5"
          />
        )}
        {canNext && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#FCFCFC] via-[#FCFCFC]/80 to-transparent dark:from-[#060911] dark:via-[#060911]/80 min-[810px]:w-20"
          />
        )}
      </div>

      {/* Bottom Interactive Indicator Bar: Clickable Pill Dots + Clear Slide Hint */}
      {maxIndex > 0 && (
        <div className="mt-5 flex w-full max-w-[1160px] flex-col items-center justify-between gap-3 min-[640px]:flex-row">
          <div
            role="tablist"
            aria-label="Request carousel pages"
            className="flex items-center gap-1.5"
          >
            {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => {
              const isCurrent = dotIdx === clampedIndex;
              return (
                <button
                  key={dotIdx}
                  type="button"
                  aria-label={`Go to request slide ${dotIdx + 1}`}
                  aria-current={isCurrent ? "true" : undefined}
                  onClick={() => setSlideIndex(dotIdx)}
                  className={`h-[7px] cursor-pointer rounded-full transition-all duration-300 ${
                    isCurrent
                      ? "w-7 bg-[#00C2CB]"
                      : "w-[7px] bg-black/[0.15] hover:bg-black/[0.32] dark:bg-white/20 dark:hover:bg-white/40"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={canNext ? goNext : () => setSlideIndex(0)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/[0.06] bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#5C6060] shadow-[0_2px_8px_rgba(0,0,0,0.03)] transition-colors hover:border-[#00C2CB]/40 hover:text-[#111111] dark:border-white/10 dark:bg-[#111624] dark:text-white/70 dark:hover:border-[#00C2CB]/50 dark:hover:text-white"
          >
            <span>
              {canNext
                ? "Swipe or use arrows to browse more"
                : "Back to first requests"}
            </span>
            <span aria-hidden="true" className="text-[#00C2CB]">
              {canNext ? "→" : "←"}
            </span>
          </button>
        </div>
      )}

      {/* Refined Request Details Modal (Portaled to document.body at z-[80] so it cleanly overlays Header & blur) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedRequest && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedRequest(null)}
                className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-4 backdrop-blur-md min-[600px]:p-6"
              >
                <motion.div
                  data-lenis-prevent
                  initial={{ opacity: 0, scale: 0.94, y: 16, filter: "blur(8px)" }}
                  animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.96, y: 10, filter: "blur(6px)" }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-[88vh] w-full max-w-[490px] overflow-y-auto rounded-[26px] border border-black/[0.06] bg-white p-5 shadow-[0_28px_72px_rgba(0,0,0,0.28)] dark:border-white/12 dark:bg-[#101624] dark:shadow-[0_28px_72px_rgba(0,0,0,0.65)] min-[600px]:p-6"
                >
                  {/* Modal Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-[48px] w-[48px] shrink-0">
                        <Image
                          src={selectedRequest.avatarSrc}
                          alt={selectedRequest.investorName}
                          width={100}
                          height={100}
                          sizes="48px"
                          className="h-[48px] w-[48px] rounded-full object-cover ring-2 ring-[#F2F4F7] dark:ring-white/10"
                        />
                        <span className="absolute -left-1 -top-0.5 block h-[14px] w-[20px] overflow-hidden rounded-[3px] ring-[1.5px] ring-white dark:ring-[#101624]">
                          <CountryFlagBadge code={selectedRequest.country} />
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-[16.5px] font-semibold tracking-[-0.02em] text-[#111111] dark:text-white">
                            {selectedRequest.investorName}
                          </h3>
                          <VerifiedSealIcon />
                        </div>
                        <p className="mt-0.5 text-[12.5px] font-medium text-[#787878] dark:text-white/55">
                          {selectedRequest.countryLabel} · {selectedRequest.postedAgo}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedRequest(null)}
                      aria-label="Close request details"
                      className="flex h-[34px] w-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F3F4F6] text-[#52525B] transition-colors hover:bg-[#131515] hover:text-white dark:bg-white/[0.08] dark:text-white/75 dark:hover:bg-white dark:hover:text-[#0B0F1A]"
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M4 4l8 8M12 4l-8 8"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Request Summary & Investor Note */}
                  <p className="mt-4 text-[15px] font-semibold leading-[1.46] tracking-[-0.015em] text-[#111111] dark:text-white min-[600px]:text-[15.5px]">
                    {selectedRequest.summary}
                  </p>

                  <p className="mt-2.5 rounded-[14px] bg-[#F7F8FA] px-3.5 py-2.5 text-[13px] leading-[1.48] text-[#5C6060] dark:bg-[#161E30] dark:text-white/70">
                    <span className="font-semibold text-[#111111] dark:text-white">Investor Note: </span>
                    {selectedRequest.note}
                  </p>

                  {/* Proportional 3-Column Core Specs (zero overflow on mobile) */}
                  <div className="mt-4 grid grid-cols-[1.32fr_0.92fr_0.76fr] gap-2">
                    <div className="rounded-[14px] border border-black/[0.05] bg-[#FAFAFA] px-2.5 py-2.5 dark:border-white/[0.07] dark:bg-[#161E30] min-[600px]:px-3">
                      <p className="text-[11px] text-[#8E939A] dark:text-white/45 min-[600px]:text-[11.5px]">Budget</p>
                      <p className="mt-0.5 whitespace-nowrap text-[12px] font-semibold tracking-[-0.02em] text-[#111111] dark:text-white min-[600px]:text-[13px]">
                        {selectedRequest.budget}
                      </p>
                    </div>
                    <div className="rounded-[14px] border border-black/[0.05] bg-[#FAFAFA] px-2.5 py-2.5 dark:border-white/[0.07] dark:bg-[#161E30] min-[600px]:px-3">
                      <p className="text-[11px] text-[#8E939A] dark:text-white/45 min-[600px]:text-[11.5px]">Purpose</p>
                      <p className="mt-0.5 whitespace-nowrap text-[12px] font-semibold text-[#111111] dark:text-white min-[600px]:text-[13px]">
                        {selectedRequest.type}
                      </p>
                    </div>
                    <div className="rounded-[14px] border border-black/[0.05] bg-[#FAFAFA] px-2.5 py-2.5 dark:border-white/[0.07] dark:bg-[#161E30] min-[600px]:px-3">
                      <p className="text-[11px] text-[#8E939A] dark:text-white/45 min-[600px]:text-[11.5px]">Handover</p>
                      <p className="mt-0.5 whitespace-nowrap text-[12px] font-semibold text-[#111111] dark:text-white min-[600px]:text-[13px]">
                        {selectedRequest.method}
                      </p>
                    </div>
                  </div>

                  {/* Full-Width Structured Rows */}
                  <div className="mt-2.5 space-y-2 text-[13px]">
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-black/[0.05] bg-[#FAFAFA] px-3.5 py-2.5 dark:border-white/[0.07] dark:bg-[#161E30]">
                      <span className="text-[12px] text-[#8E939A] dark:text-white/45">Target Areas</span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {selectedRequest.communities.map((area) => (
                          <span
                            key={area}
                            className="rounded-full bg-white px-2.5 py-0.5 text-[12px] font-semibold text-[#111111] ring-1 ring-black/[0.06] dark:bg-[#0D1322] dark:text-white dark:ring-white/10"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-black/[0.05] bg-[#FAFAFA] px-3.5 py-2.5 dark:border-white/[0.07] dark:bg-[#161E30]">
                      <span className="text-[12px] text-[#8E939A] dark:text-white/45">Payment Plan</span>
                      <span className="font-semibold text-[#111111] dark:text-white">
                        {selectedRequest.preferredPlan}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 rounded-[14px] border border-[#00C2CB]/20 bg-[#F0FDFE] px-3.5 py-2.5 dark:border-[#00C2CB]/30 dark:bg-[#00C2CB]/12">
                      <span className="text-[12px] font-medium text-[#008C94] dark:text-[#7CEEF3]">
                        Active Proposals
                      </span>
                      <span className="font-semibold text-[#00A5B0] dark:text-[#45E4EC]">
                        {selectedRequest.offersCount} verified agent offers
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons (proper 44px height on both mobile flex-col & desktop flex-row) */}
                  <div className="mt-5 flex flex-col gap-2.5 min-[440px]:flex-row">
                    <Link
                      href="/QR"
                      className="flex h-[44px] w-full shrink-0 items-center justify-center rounded-full bg-[#00C2CB] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#00B1B9] min-[440px]:w-auto min-[440px]:flex-1"
                    >
                      Send Offer in Duseat App
                    </Link>
                    <a
                      href={DUSEAT_LINKS.appStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-[44px] w-full shrink-0 items-center justify-center rounded-full border border-black/[0.1] bg-white px-5 text-[14px] font-medium text-[#131515] transition-colors hover:bg-[#F5F5F7] dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/[0.12] min-[440px]:w-auto"
                    >
                      Get App
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
