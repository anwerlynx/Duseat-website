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
    onlineLabel: "Avg 8m reply",
    postedAgo: "4m ago",
    summary:
      "2 Bedroom Marina-view apartment in Emaar Beachfront or Dubai Marina for high-yield holiday rental.",
    note: "Targeting 8%+ net short-term ROI with private beach access.",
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
    onlineLabel: "Avg 10m reply",
    postedAgo: "11m ago",
    summary:
      "3 Bedroom waterfront off-plan residence in Dubai Creek Harbour with developer post-handover terms.",
    note: "Flexible 60/40 payment schedule and Golden Visa eligibility.",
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
    onlineLabel: "Avg 12m reply",
    postedAgo: "19m ago",
    summary:
      "Modern 4 Bedroom townhouse in Dubai Hills Estate or Tilal Al Ghaf for long-term family relocation.",
    note: "Quiet corner plot near international schools and central parks.",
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
    onlineLabel: "Avg 6m reply",
    postedAgo: "34m ago",
    summary:
      "High-floor 1 Bedroom investment apartment in Business Bay or Downtown Dubai close to Metro access.",
    note: "Minimum 7.5% net rental yield with competitive service charges.",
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
    onlineLabel: "Avg 10m reply",
    postedAgo: "48m ago",
    summary:
      "Spacious 5 Bedroom standalone villa in Arabian Ranches 3 or Damac Lagoons with private pool space.",
    note: "Open to handover within 12 months with direct cash purchase.",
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
    onlineLabel: "Avg 15m reply",
    postedAgo: "1h ago",
    summary:
      "Branded 3 Bedroom penthouse in Palm Jumeirah or Saadiyat Island with panoramic sea views.",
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
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-[15px] w-[15px] shrink-0 text-[#00C2CB]"
    >
      <path
        d="M12 2.2l2.3 1.7 2.8-.2 1.2 2.6 2.5 1.3-.3 2.8 1.6 2.3-1.6 2.3.3 2.8-2.5 1.3-1.2 2.6-2.8-.2L12 21.8l-2.3-1.7-2.8.2-1.2-2.6-2.5-1.3.3-2.8L1.9 12l1.6-2.3-.3-2.8 2.5-1.3 1.2-2.6 2.8.2L12 2.2z"
        fill="currentColor"
      />
      <path
        d="M8.7 12.2l2.2 2.2 4.6-4.6"
        stroke="#FFFFFF"
        strokeWidth="2.3"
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

  // Generous Framer proportions — leaves a natural peek of the next card on the right edge
  const isCompactViewport = stageWidth < 680;
  const cardGap = isCompactViewport ? 14 : 20;
  const cardWidth = isCompactViewport
    ? Math.max(296, Math.min(332, stageWidth - 28))
    : stageWidth >= 1040
      ? 384
      : 356;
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

  const goPrev = () =>
    setSlideIndex((prev) => Math.max(0, Math.min(prev, maxIndex) - 1));
  const goNext = () =>
    setSlideIndex((prev) => Math.min(maxIndex, Math.min(prev, maxIndex) + 1));

  // Strictly horizontal touch swipe — never interferes with vertical page scroll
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

  // Deliberate horizontal-only trackpad swipe (never intercepts vertical deltaY)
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

  return (
    <section
      id="live-requests"
      aria-label="Latest Investor Requests from the Duseat App"
      className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col items-center px-5 py-[88px] min-[810px]:px-10 min-[810px]:py-[112px]"
    >
      {/* Centered Editorial Header */}
      <SmoothReveal className="flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white px-3.5 py-1.5 text-[13px] font-medium leading-none tracking-[-0.01em] text-[#595959] shadow-[0_2px_10px_rgba(0,0,0,0.03)] dark:border-white/[0.08] dark:bg-[#16161A] dark:text-white/75 dark:shadow-none">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00C2CB] opacity-65" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00C2CB]" />
          </span>
          <span>Live from the App</span>
        </span>

        <h2 className="mt-5 text-[32px] font-semibold leading-[1.16] tracking-[-0.035em] min-[810px]:text-[42px]">
          <span className="text-black dark:text-white">Latest investor </span>
          <span className="text-[#787878] dark:text-white/45">requests</span>
        </h2>

        <p className="mt-3.5 max-w-[490px] text-[15px] font-medium leading-[1.5] tracking-[-0.015em] text-[#737373] dark:text-white/55 min-[810px]:text-[16px]">
          Real budgets and verified global buyers — browse active UAE property
          requests straight from the Duseat app.
        </p>
      </SmoothReveal>

      {/* Clean Filter Pills + Minimalist Prev / Next Controls */}
      <div className="mt-10 flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-4">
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
                className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium tracking-[-0.01em] transition-all duration-200 ${
                  isActive
                    ? "bg-[#111113] text-white shadow-[0_4px_14px_rgba(0,0,0,0.14)] dark:bg-white dark:text-[#09090B]"
                    : "border border-black/[0.06] bg-white text-[#636366] hover:border-black/[0.14] hover:text-[#111113] dark:border-white/[0.08] dark:bg-[#141418] dark:text-white/65 dark:hover:border-white/20 dark:hover:text-white"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={!canPrev}
            aria-label="Previous requests"
            className={`flex h-[40px] w-[40px] items-center justify-center rounded-full border transition-all ${
              canPrev
                ? "cursor-pointer border-black/[0.08] bg-white text-[#111113] shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:border-[#111113] hover:bg-[#111113] hover:text-white active:scale-[0.94] dark:border-white/[0.1] dark:bg-[#141418] dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-[#09090B]"
                : "cursor-not-allowed border-black/[0.05] bg-black/[0.02] text-black/20 dark:border-white/[0.06] dark:bg-white/[0.03] dark:text-white/20"
            }`}
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M10 3.5L5.5 8L10 12.5"
                stroke="currentColor"
                strokeWidth="1.75"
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
            className={`flex h-[40px] w-[40px] items-center justify-center rounded-full border transition-all ${
              canNext
                ? "cursor-pointer border-black/[0.08] bg-white text-[#111113] shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:border-[#111113] hover:bg-[#111113] hover:text-white active:scale-[0.94] dark:border-white/[0.1] dark:bg-[#141418] dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-[#09090B]"
                : "cursor-not-allowed border-black/[0.05] bg-black/[0.02] text-black/20 dark:border-white/[0.06] dark:bg-white/[0.03] dark:text-white/20"
            }`}
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M6 3.5L10.5 8L6 12.5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Zero-Scroll-Blocking GPU Carousel Stage */}
      <div
        ref={stageRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheel}
        className="relative mt-6 w-full max-w-[1160px] touch-pan-y overflow-hidden py-2"
      >
        <motion.div
          animate={{ x: -targetOffset }}
          transition={{
            type: "spring",
            stiffness: 310,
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
                duration: 0.72,
                delay: Math.min(idx, 3) * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ width: `${cardWidth}px` }}
              className="group flex shrink-0 flex-col justify-between rounded-[26px] border border-black/[0.06] bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.025)] transition-all duration-300 hover:border-black/[0.11] hover:shadow-[0_16px_38px_rgba(0,0,0,0.06)] dark:border-white/[0.08] dark:bg-[#121215] dark:shadow-none dark:hover:border-white/[0.16] min-[810px]:p-7"
            >
              <div>
                {/* Top Row: Investor Identity + Clean Competing Offers Badge */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative h-[44px] w-[44px] shrink-0">
                      <Image
                        src={req.avatarSrc}
                        alt={req.investorName}
                        width={96}
                        height={96}
                        sizes="44px"
                        className="h-[44px] w-[44px] rounded-full object-cover ring-1 ring-black/[0.08] dark:ring-white/15"
                      />
                      <span
                        title={req.countryLabel}
                        className="absolute -bottom-0.5 -right-0.5 block h-[13px] w-[18px] overflow-hidden rounded-[3px] ring-[1.5px] ring-white dark:ring-[#121215]"
                      >
                        <CountryFlagBadge code={req.country} />
                      </span>
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="truncate text-[15px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#111113] dark:text-white">
                          {req.investorName}
                        </h3>
                        <VerifiedSealIcon />
                      </div>
                      <p className="mt-1 flex items-center gap-1.5 whitespace-nowrap text-[12px] font-medium leading-none text-[#86868B] dark:text-white/45">
                        <span className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#10B981]" />
                        <span>{req.postedAgo}</span>
                        <span
                          aria-hidden="true"
                          className="hidden opacity-45 min-[420px]:inline"
                        >
                          ·
                        </span>
                        <span className="hidden truncate min-[420px]:inline">
                          {req.onlineLabel}
                        </span>
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#00C2CB]/[0.1] px-2.5 py-1 text-[11.5px] font-semibold tracking-[-0.01em] text-[#009DA6] dark:bg-[#00C2CB]/15 dark:text-[#4EE5EC]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00C2CB]" />
                    <span>{req.offersCount} offers</span>
                  </span>
                </div>

                {/* Editorial Request Headline */}
                <p className="mt-5 line-clamp-3 min-h-[68px] text-[15.5px] font-semibold leading-[1.46] tracking-[-0.02em] text-[#111113] dark:text-white/95">
                  {req.summary}
                </p>

                {/* Subtle Investor Preference Note */}
                <p className="mt-2.5 line-clamp-2 min-h-[40px] text-[13.5px] font-normal leading-[1.48] tracking-[-0.01em] text-[#6E6E73] dark:text-white/50">
                  {req.note}
                </p>

                {/* Unified Hairline-Divided Specs Strip */}
                <div className="mt-5 grid grid-cols-[1.35fr_0.9fr_0.75fr] divide-x divide-black/[0.06] rounded-[16px] bg-[#F7F7F8] py-3 dark:divide-white/[0.07] dark:bg-[#1A1A1F]">
                  <div className="px-3.5">
                    <span className="block text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#8E8E93] dark:text-white/40">
                      Budget
                    </span>
                    <span className="mt-1 block whitespace-nowrap text-[12.5px] font-semibold tracking-[-0.02em] text-[#111113] dark:text-white">
                      {req.budget}
                    </span>
                  </div>

                  <div className="px-3">
                    <span className="block text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#8E8E93] dark:text-white/40">
                      Purpose
                    </span>
                    <span className="mt-1 block whitespace-nowrap text-[12.5px] font-semibold tracking-[-0.015em] text-[#111113] dark:text-white">
                      {req.type}
                    </span>
                  </div>

                  <div className="px-3">
                    <span className="block text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#8E8E93] dark:text-white/40">
                      Status
                    </span>
                    <span className="mt-1 block whitespace-nowrap text-[12.5px] font-semibold tracking-[-0.015em] text-[#111113] dark:text-white">
                      {req.method}
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean 2-Button Editorial Footer Bar */}
              <div className="mt-6 flex items-center gap-2.5 border-t border-black/[0.05] pt-5 dark:border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => setSelectedRequest(req)}
                  className="flex h-[42px] flex-1 cursor-pointer items-center justify-center rounded-full border border-black/[0.09] bg-white text-[13.5px] font-medium tracking-[-0.01em] text-[#1D1D1F] transition-colors hover:border-black/[0.18] hover:bg-[#F5F5F7] active:scale-[0.98] dark:border-white/[0.1] dark:bg-[#1A1A1F] dark:text-white/90 dark:hover:border-white/20 dark:hover:bg-[#222228]"
                >
                  View details
                </button>
                <Link
                  href="/QR"
                  className="flex h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#00C2CB] text-[13.5px] font-semibold tracking-[-0.01em] text-white transition-colors hover:bg-[#00B0B8] active:scale-[0.98]"
                >
                  <span>Send offer</span>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.5 8h9m0 0L8.75 4.25M12.5 8l-3.75 3.75"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Soft Edge Fade Blending Next Peek Card Into Active Canvas */}
        {canPrev && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-4 bg-gradient-to-r from-[#FCFCFC]/90 to-transparent dark:from-[#09090B]/90 min-[810px]:w-6"
          />
        )}
        {canNext && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#FCFCFC] via-[#FCFCFC]/75 to-transparent dark:from-[#09090B] dark:via-[#09090B]/75 min-[810px]:w-20"
          />
        )}
      </div>

      {/* Centered Minimalist Pagination Dots (No Instructional Swipe Text) */}
      {maxIndex > 0 && (
        <div
          role="tablist"
          aria-label="Request carousel pages"
          className="mt-6 flex items-center justify-center gap-2"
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
                className={`h-[6px] cursor-pointer rounded-full transition-all duration-300 ${
                  isCurrent
                    ? "w-7 bg-[#00C2CB]"
                    : "w-[6px] bg-black/[0.15] hover:bg-black/[0.32] dark:bg-white/20 dark:hover:bg-white/40"
                }`}
              />
            );
          })}
        </div>
      )}

      {/* Refined Request Details Modal (Portaled to document.body at z-[80]) */}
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
                className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-md min-[600px]:p-6"
              >
                <motion.div
                  data-lenis-prevent
                  initial={{ opacity: 0, scale: 0.94, y: 16, filter: "blur(8px)" }}
                  animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.96, y: 10, filter: "blur(6px)" }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-[88vh] w-full max-w-[490px] overflow-y-auto rounded-[28px] border border-black/[0.06] bg-white p-6 shadow-[0_28px_72px_rgba(0,0,0,0.28)] dark:border-white/[0.1] dark:bg-[#121215] dark:shadow-[0_28px_72px_rgba(0,0,0,0.7)] min-[600px]:p-7"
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
                          className="h-[48px] w-[48px] rounded-full object-cover ring-1 ring-black/[0.08] dark:ring-white/15"
                        />
                        <span className="absolute -bottom-0.5 -right-0.5 block h-[14px] w-[20px] overflow-hidden rounded-[3px] ring-[1.5px] ring-white dark:ring-[#121215]">
                          <CountryFlagBadge code={selectedRequest.country} />
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-[16.5px] font-semibold tracking-[-0.02em] text-[#111113] dark:text-white">
                            {selectedRequest.investorName}
                          </h3>
                          <VerifiedSealIcon />
                        </div>
                        <p className="mt-0.5 text-[12.5px] font-medium text-[#787878] dark:text-white/50">
                          {selectedRequest.countryLabel} · {selectedRequest.postedAgo}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedRequest(null)}
                      aria-label="Close request details"
                      className="flex h-[34px] w-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F3F4F6] text-[#52525B] transition-colors hover:bg-[#111113] hover:text-white dark:bg-white/[0.08] dark:text-white/75 dark:hover:bg-white dark:hover:text-[#09090B]"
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
                  <p className="mt-5 text-[15.5px] font-semibold leading-[1.46] tracking-[-0.015em] text-[#111113] dark:text-white">
                    {selectedRequest.summary}
                  </p>

                  <p className="mt-3 rounded-[16px] bg-[#F7F7F8] px-4 py-3 text-[13.5px] leading-[1.5] text-[#5C6060] dark:bg-[#1A1A1F] dark:text-white/65">
                    <span className="font-semibold text-[#111113] dark:text-white">
                      Investor Note:{" "}
                    </span>
                    {selectedRequest.note}
                  </p>

                  {/* Unified Hairline Specs Bar */}
                  <div className="mt-4 grid grid-cols-[1.35fr_0.9fr_0.75fr] divide-x divide-black/[0.06] rounded-[16px] border border-black/[0.05] bg-[#FAFAFA] py-3 dark:divide-white/[0.07] dark:border-white/[0.07] dark:bg-[#1A1A1F]">
                    <div className="px-3.5">
                      <p className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#8E8E93] dark:text-white/40">
                        Budget
                      </p>
                      <p className="mt-1 whitespace-nowrap text-[12.5px] font-semibold tracking-[-0.02em] text-[#111113] dark:text-white">
                        {selectedRequest.budget}
                      </p>
                    </div>
                    <div className="px-3">
                      <p className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#8E8E93] dark:text-white/40">
                        Purpose
                      </p>
                      <p className="mt-1 whitespace-nowrap text-[12.5px] font-semibold text-[#111113] dark:text-white">
                        {selectedRequest.type}
                      </p>
                    </div>
                    <div className="px-3">
                      <p className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#8E8E93] dark:text-white/40">
                        Status
                      </p>
                      <p className="mt-1 whitespace-nowrap text-[12.5px] font-semibold text-[#111113] dark:text-white">
                        {selectedRequest.method}
                      </p>
                    </div>
                  </div>

                  {/* Structured Meta Rows */}
                  <div className="mt-3 space-y-2.5 text-[13px]">
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-black/[0.05] bg-[#FAFAFA] px-4 py-3 dark:border-white/[0.07] dark:bg-[#1A1A1F]">
                      <span className="text-[12px] text-[#8E8E93] dark:text-white/45">
                        Target Areas
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {selectedRequest.communities.map((area) => (
                          <span
                            key={area}
                            className="rounded-full bg-white px-2.5 py-0.5 text-[12px] font-semibold text-[#111113] ring-1 ring-black/[0.06] dark:bg-[#121215] dark:text-white dark:ring-white/10"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-black/[0.05] bg-[#FAFAFA] px-4 py-3 dark:border-white/[0.07] dark:bg-[#1A1A1F]">
                      <span className="text-[12px] text-[#8E8E93] dark:text-white/45">
                        Payment Plan
                      </span>
                      <span className="font-semibold text-[#111113] dark:text-white">
                        {selectedRequest.preferredPlan}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 rounded-[14px] border border-[#00C2CB]/20 bg-[#F0FDFE] px-4 py-3 dark:border-[#00C2CB]/25 dark:bg-[#00C2CB]/10">
                      <span className="text-[12px] font-medium text-[#008C94] dark:text-[#7CEEF3]">
                        Active Proposals
                      </span>
                      <span className="font-semibold text-[#00A5B0] dark:text-[#45E4EC]">
                        {selectedRequest.offersCount} verified agent offers
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-col gap-2.5 min-[440px]:flex-row">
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
                      className="flex h-[44px] w-full shrink-0 items-center justify-center rounded-full border border-black/[0.1] bg-white px-5 text-[14px] font-medium text-[#111113] transition-colors hover:bg-[#F5F5F7] dark:border-white/12 dark:bg-[#1A1A1F] dark:text-white dark:hover:bg-[#222228] min-[440px]:w-auto"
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
