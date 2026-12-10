"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SmoothReveal } from "./SmoothReveal";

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
  propertyType: string;
  bedrooms: string;
  offersCount: number;
  communities: string[];
  paymentMethod: "Cash" | "Mortgage";
  mortgageEligible: boolean;
  preferredPlan: string;
  developers: { name: string; monogram: string }[];
  languages: { label: string; flag: CountryCode }[];
}

const PITCHING_AGENT_AVATARS = [
  "/images/duseat/avatar-mohamed.webp",
  "/images/avatars/fatima.png",
  "/images/duseat/avatar-omar.webp",
];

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
      "I'm looking for a ready 2 Bedroom Marina-view apartment in Emaar Beachfront or Dubai Marina for high-yield holiday rental.",
    note: "Strong 8%+ short-term ROI and private beach access preferred.",
    budget: "2.5M–3.5M AED",
    type: "Investment",
    method: "Ready",
    propertyType: "Apartment",
    bedrooms: "2 Bedrooms",
    offersCount: 14,
    communities: ["Emaar Beachfront", "Dubai Marina", "Bluewaters Island"],
    paymentMethod: "Cash",
    mortgageEligible: false,
    preferredPlan: "Direct cash · Immediate transfer",
    developers: [
      { name: "Emaar", monogram: "EM" },
      { name: "Meraas", monogram: "MR" },
    ],
    languages: [
      { label: "Arabic", flag: "AE" },
      { label: "English", flag: "GB" },
    ],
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
      "Interested in a 3 Bedroom waterfront off-plan residence in Dubai Creek Harbour with flexible post-handover terms.",
    note: "Flexible 60/40 payment schedule and Golden Visa eligible.",
    budget: "3M–4.2M AED",
    type: "Investment",
    method: "Off-plan",
    propertyType: "Apartment",
    bedrooms: "3 Bedrooms",
    offersCount: 19,
    communities: ["Dubai Creek Harbour", "Creek Beach", "Sobha Hartland II"],
    paymentMethod: "Cash",
    mortgageEligible: true,
    preferredPlan: "60/40 post-handover developer plan",
    developers: [
      { name: "Emaar", monogram: "EM" },
      { name: "Sobha", monogram: "SB" },
    ],
    languages: [
      { label: "Arabic", flag: "AE" },
      { label: "English", flag: "GB" },
    ],
  },
  {
    id: "req-hills-family",
    investorName: "Daniel Weber",
    country: "DE",
    countryLabel: "Germany",
    avatarSrc: "/images/avatars/linus.png",
    onlineLabel: "Online (Avg 10m)",
    postedAgo: "19 min ago",
    summary:
      "I'm looking for a ready-to-move 4 Bedroom Villa for living in Dubai Hills Estate, Arabian Ranches, or Al Barsha.",
    note: "Family-friendly community with schools and parks nearby.",
    budget: "4.5M–5.5M AED",
    type: "Living",
    method: "Ready",
    propertyType: "Villa",
    bedrooms: "4 Bedrooms",
    offersCount: 12,
    communities: ["Dubai Hills Estate", "Arabian Ranches", "Al Barsha", "The Villa"],
    paymentMethod: "Mortgage",
    mortgageEligible: true,
    preferredPlan: "Long term payment · Pre-approved UAE mortgage",
    developers: [
      { name: "Emaar", monogram: "EM" },
      { name: "Damac", monogram: "DM" },
    ],
    languages: [
      { label: "English", flag: "GB" },
      { label: "German", flag: "DE" },
    ],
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
      "Looking for a high-floor 1 Bedroom investment unit in Business Bay or Downtown Dubai close to Metro access.",
    note: "Minimum 7.5% net rental yield with low service charges.",
    budget: "1.4M–1.9M AED",
    type: "Investment",
    method: "Ready",
    propertyType: "Apartment",
    bedrooms: "1 Bedroom",
    offersCount: 23,
    communities: ["Business Bay", "Downtown Dubai", "DIFC"],
    paymentMethod: "Cash",
    mortgageEligible: true,
    preferredPlan: "Cash buyer · Ready tenanted or vacant",
    developers: [
      { name: "Emaar", monogram: "EM" },
      { name: "Ellington", monogram: "EL" },
    ],
    languages: [{ label: "English", flag: "GB" }],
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
    propertyType: "Villa",
    bedrooms: "5 Bedrooms",
    offersCount: 11,
    communities: ["Arabian Ranches 3", "Damac Lagoons", "Tilal Al Ghaf"],
    paymentMethod: "Cash",
    mortgageEligible: false,
    preferredPlan: "Direct cash · Near handover",
    developers: [
      { name: "Emaar", monogram: "EM" },
      { name: "Damac", monogram: "DM" },
    ],
    languages: [
      { label: "Arabic", flag: "AE" },
      { label: "English", flag: "GB" },
    ],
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
    propertyType: "Penthouse",
    bedrooms: "3 Bedrooms",
    offersCount: 17,
    communities: ["Palm Jumeirah", "Saadiyat Island", "Dubai Harbour"],
    paymentMethod: "Cash",
    mortgageEligible: false,
    preferredPlan: "50/50 construction-linked milestones",
    developers: [
      { name: "Nakheel", monogram: "NK" },
      { name: "Aldar", monogram: "AL" },
    ],
    languages: [{ label: "English", flag: "GB" }],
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
      className="h-[17px] w-[17px] shrink-0 text-[#00C2CB]"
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

function DetailIconBox({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[11px] border border-black/[0.06] bg-white text-[#7A7E85] shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-white/[0.08] dark:bg-[#121215] dark:text-white/55">
      {children}
    </span>
  );
}

export function LatestRequestsSection() {
  const [activeFilter, setActiveFilter] = useState<RequestFilter>("All");
  const [selectedRequest, setSelectedRequest] =
    useState<LiveInvestorRequest | null>(null);
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [slideIndex, setSlideIndex] = useState(0);
  const [stageWidth, setStageWidth] = useState(1160);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef<number>(0);
  const didDragRef = useRef(false);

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

  // Balanced card widths leaving a clean next-card peek on the right
  const isCompactViewport = stageWidth < 680;
  const cardGap = isCompactViewport ? 14 : 20;
  const cardWidth = isCompactViewport
    ? Math.max(304, Math.min(340, stageWidth - 24))
    : stageWidth >= 1040
      ? 392
      : 364;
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

  // Keep latest carousel bounds in a ref so native touch/wheel listeners never go stale
  const navRef = useRef({ clampedIndex, maxIndex, stride });
  useEffect(() => {
    navRef.current = { clampedIndex, maxIndex, stride };
  }, [clampedIndex, maxIndex, stride]);

  // Native axis-locked mobile touch swipe + horizontal-only wheel/trackpad/Shift+wheel
  // Vertical gestures ALWAYS pass straight through to native page scroll with ZERO interference!
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    let touchStart: { x: number; y: number; time: number } | null = null;
    let lockedAxis: "x" | "y" | null = null;
    let lastDx = 0;

    const applyElastic = (dx: number) => {
      const { clampedIndex: idx, maxIndex: max } = navRef.current;
      const atStartEdge = idx === 0 && dx > 0;
      const atEndEdge = idx >= max && dx < 0;
      return atStartEdge || atEndEdge ? dx * 0.28 : dx;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      touchStart = { x: t.clientX, y: t.clientY, time: Date.now() };
      lockedAxis = null;
      lastDx = 0;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!touchStart || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - touchStart.x;
      const dy = t.clientY - touchStart.y;

      if (lockedAxis === null) {
        if (Math.hypot(dx, dy) < 7) return;
        // Strict horizontal dominance required before locking X; otherwise lock Y for native vertical scroll
        if (Math.abs(dx) > Math.abs(dy) * 1.18) {
          lockedAxis = "x";
          setIsDragging(true);
        } else {
          lockedAxis = "y";
          return;
        }
      }

      if (lockedAxis === "y") return;

      // Locked horizontal: prevent page jitter while tracking finger 1:1
      if (e.cancelable) e.preventDefault();
      lastDx = dx;
      setDragOffset(applyElastic(dx));
    };

    const finishTouch = () => {
      if (!touchStart) return;
      if (lockedAxis === "x") {
        const dt = Math.max(1, Date.now() - touchStart.time);
        const velocity = lastDx / dt;
        const { clampedIndex: idx, maxIndex: max } = navRef.current;

        if (lastDx < -34 || (lastDx < -14 && velocity < -0.32)) {
          setSlideIndex(Math.min(max, idx + 1));
        } else if (lastDx > 34 || (lastDx > 14 && velocity > 0.32)) {
          setSlideIndex(Math.max(0, idx - 1));
        }
        setDragOffset(0);
        setIsDragging(false);
      }
      touchStart = null;
      lockedAxis = null;
      lastDx = 0;
    };

    const onWheel = (e: WheelEvent) => {
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const isShiftHorizontal = e.shiftKey && absY > 6;
      const isPureHorizontal = absX > 10 && absX > absY * 1.35;

      // Never touch vertical wheel gestures
      if (!isShiftHorizontal && !isPureHorizontal) return;

      const delta = isShiftHorizontal ? e.deltaY : e.deltaX;
      const { clampedIndex: idx, maxIndex: max } = navRef.current;
      const goingNext = delta > 0;
      const canMove = goingNext ? idx < max : idx > 0;

      if (canMove && e.cancelable) {
        e.preventDefault();
      }

      const now = Date.now();
      if (now - wheelLockRef.current < 260) return;
      if (!canMove) return;

      wheelLockRef.current = now;
      setSlideIndex(goingNext ? Math.min(max, idx + 1) : Math.max(0, idx - 1));
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", finishTouch, { passive: true });
    el.addEventListener("touchcancel", finishTouch, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", finishTouch);
      el.removeEventListener("touchcancel", finishTouch);
      el.removeEventListener("wheel", onWheel);
    };
  }, []);

  // Desktop mouse click-and-drag horizontal scrubbing (ignores button/link clicks)
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement)?.closest("button, a")) return;

    const startX = e.clientX;
    let moved = false;
    let lastDx = 0;
    didDragRef.current = false;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - startX;
      if (!moved && Math.abs(dx) < 6) return;
      moved = true;
      didDragRef.current = true;
      setIsDragging(true);
      lastDx = dx;

      const { clampedIndex: idx, maxIndex: max } = navRef.current;
      const atEdge = (idx === 0 && dx > 0) || (idx >= max && dx < 0);
      setDragOffset(atEdge ? dx * 0.28 : dx);
    };

    const onMouseUp = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);

      if (moved) {
        const { clampedIndex: idx, maxIndex: max, stride: step } = navRef.current;
        if (Math.abs(lastDx) > 40) {
          const cardsDelta = Math.max(1, Math.round(Math.abs(lastDx) / step));
          if (lastDx < 0) setSlideIndex(Math.min(max, idx + cardsDelta));
          else setSlideIndex(Math.max(0, idx - cardsDelta));
        }
        setDragOffset(0);
        setIsDragging(false);
        setTimeout(() => {
          didDragRef.current = false;
        }, 80);
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="live-requests"
      aria-label="Latest Investor Requests from the Duseat App"
      className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col items-center px-5 py-[88px] min-[810px]:px-10 min-[810px]:py-[112px]"
    >
      {/* Centered Header */}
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

      {/* Filter Pills + Prev / Next Arrows */}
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

      {/* Zero-Scroll-Blocking GPU Carousel Stage (Live Axis-Locked Touch + Mouse Drag + Horizontal Wheel) */}
      <div
        ref={stageRef}
        onMouseDown={handleMouseDown}
        className={`relative mt-6 w-full max-w-[1160px] touch-pan-y select-none overflow-hidden py-2 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <motion.div
          animate={{ x: -targetOffset + dragOffset }}
          transition={
            isDragging
              ? { duration: 0 }
              : {
                  type: "spring",
                  stiffness: 320,
                  damping: 34,
                  mass: 0.9,
                }
          }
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
              className="group flex shrink-0 flex-col justify-between rounded-[26px] border border-black/[0.05] bg-[#F6F7F8] p-4 shadow-[0_2px_16px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-black/[0.1] hover:shadow-[0_14px_34px_rgba(0,0,0,0.06)] dark:border-white/[0.08] dark:bg-[#121215] dark:shadow-none dark:hover:border-white/[0.15] min-[810px]:p-6"
            >
              <div>
                {/* Exact Duseat App Card Header: Avatar + Top-Left Flag + Name/Verified/Online + Timestamp */}
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative h-[46px] w-[46px] shrink-0">
                      <Image
                        src={req.avatarSrc}
                        alt={req.investorName}
                        width={96}
                        height={96}
                        sizes="46px"
                        className="h-[46px] w-[46px] rounded-full object-cover ring-2 ring-white shadow-xs dark:ring-[#1E1E24]"
                      />
                      <span
                        title={req.countryLabel}
                        className="absolute -left-1 -top-0.5 block h-[13px] w-[19px] overflow-hidden rounded-[3px] ring-[1.5px] ring-white shadow-xs dark:ring-[#121215]"
                      >
                        <CountryFlagBadge code={req.country} />
                      </span>
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="truncate text-[15.5px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#111113] dark:text-white">
                          {req.investorName}
                        </h3>
                        <VerifiedSealIcon />
                      </div>
                      <p className="mt-1 flex items-center gap-1.5 whitespace-nowrap text-[12.5px] font-medium leading-none text-[#5E6470] dark:text-white/55">
                        <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#16A34A]" />
                        <span>{req.onlineLabel}</span>
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 pt-0.5 whitespace-nowrap text-[12px] font-medium text-[#5E6470] dark:text-white/55">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
                      <path d="M12 7.5V12l3 1.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                    <span>{req.postedAgo}</span>
                  </span>
                </div>

                {/* Request Headline Description */}
                <p className="mt-4 line-clamp-3 min-h-[66px] text-[15px] font-semibold leading-[1.46] tracking-[-0.015em] text-[#111113] dark:text-white/95">
                  {req.summary}
                </p>

                {/* Subtle Note Line */}
                <div className="mt-2.5 flex min-h-[38px] items-start gap-1.5 text-[13px] leading-[1.42] text-[#525866] dark:text-white/60">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="mt-[2px] h-[14px] w-[14px] shrink-0 text-[#5E6470] dark:text-white/40"
                  >
                    <path
                      d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path d="M14 3v5h5" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                  <p className="line-clamp-2">
                    <span className="font-medium text-[#5E6470] dark:text-white/50">Note: </span>
                    {req.note}
                  </p>
                </div>

                {/* Exact Duseat App 3 Clean White Spec Cards (Budget / Type / Method) */}
                <div className="mt-4 grid grid-cols-[1.34fr_0.9fr_0.76fr] gap-1.5 min-[810px]:gap-2">
                  <div className="min-w-0 rounded-[13px] bg-white px-2.5 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border dark:border-white/[0.06] dark:bg-[#1A1A1F] min-[810px]:rounded-[14px] min-[810px]:px-3">
                    <div className="flex items-center gap-1 text-[11px] font-medium text-[#5E6470] dark:text-white/55 min-[810px]:text-[11.5px]">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
                        <path
                          d="M9 5h6l-1 3h-4L9 5zM6 15a6 6 0 1 1 12 0c0 3.2-2.2 5-6 5s-6-1.8-6-5z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="truncate">Budget</span>
                    </div>
                    <p className="mt-1 whitespace-nowrap text-[11.5px] font-semibold tracking-[-0.025em] text-[#111113] dark:text-white min-[810px]:text-[12.5px]">
                      {req.budget}
                    </p>
                  </div>

                  <div className="min-w-0 rounded-[13px] bg-white px-2.5 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border dark:border-white/[0.06] dark:bg-[#1A1A1F] min-[810px]:rounded-[14px] min-[810px]:px-3">
                    <div className="flex items-center gap-1 text-[11px] font-medium text-[#5E6470] dark:text-white/55 min-[810px]:text-[11.5px]">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
                        <path
                          d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="truncate">Type</span>
                    </div>
                    <p className="mt-1 whitespace-nowrap text-[11.5px] font-semibold tracking-[-0.02em] text-[#111113] dark:text-white min-[810px]:text-[12.5px]">
                      {req.type}
                    </p>
                  </div>

                  <div className="min-w-0 rounded-[13px] bg-white px-2 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border dark:border-white/[0.06] dark:bg-[#1A1A1F] min-[810px]:rounded-[14px] min-[810px]:px-2.5">
                    <div className="flex items-center gap-1 text-[11px] font-medium text-[#5E6470] dark:text-white/55 min-[810px]:text-[11.5px]">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
                        <rect x="2.5" y="6" width="19" height="12" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
                        <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.8" />
                      </svg>
                      <span className="truncate">Method</span>
                    </div>
                    <p className="mt-1 whitespace-nowrap text-[11.5px] font-semibold tracking-[-0.02em] text-[#111113] dark:text-white min-[810px]:text-[12.5px]">
                      {req.method}
                    </p>
                  </div>
                </div>

                {/* Exact Duseat App Offers Pill */}
                <div className="mt-3.5">
                  <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#D9F7F8] px-3 py-1.5 text-[12.5px] font-semibold text-[#006B73] dark:bg-[#00C2CB]/15 dark:text-[#45E4EC]">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

              {/* Clean 2-Button Action Bar */}
              <div className="mt-4 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedRequest(req)}
                  className="flex h-[43px] flex-1 cursor-pointer items-center justify-center rounded-[13px] border-[1.5px] border-[#00A8B0] bg-white text-[14px] font-semibold tracking-[-0.01em] text-[#006B73] transition-colors hover:bg-[#EEFCFD] active:scale-[0.98] dark:border-[#00C2CB]/65 dark:bg-transparent dark:text-[#45E4EC] dark:hover:bg-[#00C2CB]/15"
                >
                  View details
                </button>
                <Link
                  href="/QR"
                  className="flex h-[43px] flex-1 items-center justify-center rounded-[13px] bg-[#00C2CB] text-[14px] font-semibold tracking-[-0.01em] text-[#041214] transition-colors hover:bg-[#01CCD2] active:scale-[0.98]"
                >
                  Apply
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

      {/* Centered Minimalist Pagination Dots (28x28px Accessible Touch Targets) */}
      {maxIndex > 0 && (
        <div
          role="group"
          aria-label="Request carousel pages"
          className="mt-5 flex items-center justify-center gap-1"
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
                className="flex h-[28px] min-w-[28px] cursor-pointer items-center justify-center px-1"
              >
                <span
                  aria-hidden="true"
                  className={`block h-[6px] rounded-full transition-all duration-300 ${
                    isCurrent
                      ? "w-7 bg-[#00C2CB]"
                      : "w-[6px] bg-black/[0.2] hover:bg-black/[0.38] dark:bg-white/25 dark:hover:bg-white/45"
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Exact Duseat App "Request details" Modal (Portaled to document.body at z-[80]) */}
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
                className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-3 backdrop-blur-md min-[600px]:p-5"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 18, filter: "blur(8px)" }}
                  animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.96, y: 12, filter: "blur(6px)" }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex max-h-[90vh] w-full max-w-[500px] flex-col overflow-hidden rounded-[28px] border border-black/[0.08] bg-white shadow-[0_28px_80px_rgba(0,0,0,0.32)] dark:border-white/[0.1] dark:bg-[#0E0E11] dark:shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
                >
                  {/* Sticky App Top Bar */}
                  <div className="flex shrink-0 items-center justify-between border-b border-black/[0.06] bg-white px-4 py-3.5 dark:border-white/[0.07] dark:bg-[#0E0E11] min-[600px]:px-5">
                    <button
                      type="button"
                      onClick={() => setSelectedRequest(null)}
                      aria-label="Back to requests"
                      className="flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full border border-[#00C2CB]/35 bg-[#EEFCFD] text-[#111113] transition-colors hover:bg-[#00C2CB] hover:text-white dark:border-[#00C2CB]/35 dark:bg-[#00C2CB]/12 dark:text-white dark:hover:bg-[#00C2CB]"
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M10 3.5L5.5 8L10 12.5"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[#111113] dark:text-white">
                      Request details
                    </h3>

                    <button
                      type="button"
                      onClick={() => setSelectedRequest(null)}
                      aria-label="Close request details"
                      className="flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full bg-[#F3F4F6] text-[#52525B] transition-colors hover:bg-[#111113] hover:text-white dark:bg-white/[0.08] dark:text-white/75 dark:hover:bg-white dark:hover:text-[#09090B]"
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

                  {/* Scrollable Structured Duseat App Body */}
                  <div
                    data-lenis-prevent
                    className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4 min-[600px]:px-5"
                  >
                    {/* Section 1: Investor Header + Request Copy */}
                    <div className="rounded-[20px] bg-[#F4F5F6] p-3.5 dark:bg-[#16161B]">
                      <div className="flex items-center justify-between gap-2.5 rounded-[15px] bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:bg-[#121215]">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <div className="relative h-[44px] w-[44px] shrink-0">
                            <Image
                              src={selectedRequest.avatarSrc}
                              alt={selectedRequest.investorName}
                              width={96}
                              height={96}
                              sizes="44px"
                              className="h-[44px] w-[44px] rounded-full object-cover ring-1 ring-black/[0.08] dark:ring-white/15"
                            />
                            <span className="absolute -left-1 -top-0.5 block h-[13px] w-[18px] overflow-hidden rounded-[3px] ring-[1.5px] ring-white dark:ring-[#121215]">
                              <CountryFlagBadge code={selectedRequest.country} />
                            </span>
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-[14px] font-semibold tracking-[-0.02em] text-[#111113] dark:text-white">
                              {selectedRequest.investorName}{" "}
                              <span className="font-normal text-[#9CA3AF] dark:text-white/40">
                                · Investor
                              </span>
                            </p>
                            <p className="mt-0.5 flex items-center gap-1.5 text-[11.5px] font-medium text-[#868C96] dark:text-white/50">
                              <span className="h-[6px] w-[6px] rounded-full bg-[#16A34A]" />
                              <span>{selectedRequest.onlineLabel}</span>
                            </p>
                            <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#9CA3AF] dark:text-white/40">
                              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.9" />
                                <path d="M12 7.5V12l3 1.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                              </svg>
                              <span>{selectedRequest.postedAgo}</span>
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1 rounded-[9px] bg-[#D9F7F8] px-2.5 py-1 text-[11.5px] font-semibold text-[#00A5B0] dark:bg-[#00C2CB]/15 dark:text-[#45E4EC]">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path
                              d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H11l-4.5 3.5V16H6.5A2.5 2.5 0 0 1 4 13.5v-7z"
                              stroke="currentColor"
                              strokeWidth="1.9"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span>{selectedRequest.offersCount} offers</span>
                        </span>
                      </div>

                      <p className="mt-3.5 text-[14.5px] font-semibold leading-[1.46] tracking-[-0.015em] text-[#111113] dark:text-white">
                        {selectedRequest.summary}
                      </p>

                      <div className="mt-2 flex items-start gap-1.5 text-[12.5px] leading-[1.42] text-[#5C6068] dark:text-white/60">
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          className="mt-[2px] h-[13px] w-[13px] shrink-0 text-[#9CA3AF] dark:text-white/35"
                        >
                          <path
                            d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          />
                          <path d="M14 3v5h5" stroke="currentColor" strokeWidth="1.8" />
                        </svg>
                        <p>
                          <span className="text-[#8E939A] dark:text-white/40">Note: </span>
                          <span className="font-medium text-[#111113] dark:text-white/90">
                            {selectedRequest.note}
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Section 2: What they want */}
                    <div className="rounded-[20px] bg-[#F4F5F6] p-4 dark:bg-[#16161B]">
                      <h4 className="border-b border-black/[0.06] pb-2.5 text-[13.5px] font-semibold text-[#6B7280] dark:border-white/[0.07] dark:text-white/65">
                        What they want
                      </h4>

                      <div className="mt-3.5 grid grid-cols-2 gap-3.5">
                        <div className="flex items-center gap-2.5">
                          <DetailIconBox>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <path
                                d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </DetailIconBox>
                          <div>
                            <p className="text-[11px] font-medium text-[#8E939A] dark:text-white/45">
                              Purpose
                            </p>
                            <span className="mt-0.5 inline-flex rounded-full bg-[#00C2CB] px-2.5 py-0.5 text-[11.5px] font-semibold text-white">
                              {selectedRequest.type}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <DetailIconBox>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
                              <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
                              <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
                              <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
                            </svg>
                          </DetailIconBox>
                          <div>
                            <p className="text-[11px] font-medium text-[#8E939A] dark:text-white/45">
                              Property type
                            </p>
                            <p className="mt-0.5 text-[13px] font-semibold text-[#111113] dark:text-white">
                              {selectedRequest.propertyType}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <DetailIconBox>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <path
                                d="M3 18v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5M3 15h18M6 11V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </DetailIconBox>
                          <div>
                            <p className="text-[11px] font-medium text-[#8E939A] dark:text-white/45">
                              Bedrooms
                            </p>
                            <p className="mt-0.5 text-[13px] font-semibold text-[#111113] dark:text-white">
                              {selectedRequest.bedrooms}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <DetailIconBox>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <path
                                d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"
                                stroke="currentColor"
                                strokeWidth="1.7"
                              />
                              <path d="M9.5 13.5l1.7 1.7 3.3-3.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </DetailIconBox>
                          <div>
                            <p className="text-[11px] font-medium text-[#8E939A] dark:text-white/45">
                              Unit status
                            </p>
                            <span className="mt-0.5 inline-flex rounded-full border border-black/[0.08] bg-white px-2.5 py-0.5 text-[11.5px] font-semibold text-[#111113] dark:border-white/[0.12] dark:bg-[#121215] dark:text-white">
                              {selectedRequest.method}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Section 3: Location & Budget */}
                    <div className="rounded-[20px] bg-[#F4F5F6] p-4 dark:bg-[#16161B]">
                      <h4 className="border-b border-black/[0.06] pb-2.5 text-[13.5px] font-semibold text-[#6B7280] dark:border-white/[0.07] dark:text-white/65">
                        Location &amp; Budget
                      </h4>

                      <div className="mt-3.5 space-y-3.5">
                        <div className="flex items-center gap-3">
                          <DetailIconBox>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <path
                                d="M9 5h6l-1 3h-4L9 5zM6 15a6 6 0 1 1 12 0c0 3.2-2.2 5-6 5s-6-1.8-6-5z"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </DetailIconBox>
                          <div>
                            <p className="text-[11px] font-medium text-[#8E939A] dark:text-white/45">
                              Budget
                            </p>
                            <p className="text-[18px] font-bold tracking-[-0.02em] text-[#00C2CB]">
                              {selectedRequest.budget}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <DetailIconBox>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <path
                                d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11z"
                                stroke="currentColor"
                                strokeWidth="1.7"
                              />
                              <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7" />
                            </svg>
                          </DetailIconBox>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <p className="text-[11.5px] font-medium text-[#8E939A] dark:text-white/45">
                                Preferred areas
                              </p>
                              <span className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#D9F7F8] px-1 text-[10.5px] font-bold text-[#00A5B0] dark:bg-[#00C2CB]/20 dark:text-[#45E4EC]">
                                {selectedRequest.communities.length}
                              </span>
                            </div>
                            <div className="mt-1.5 flex items-start gap-1.5 rounded-[12px] border border-black/[0.06] bg-white px-3 py-2 text-[12.5px] font-medium leading-[1.4] text-[#111113] dark:border-white/[0.08] dark:bg-[#121215] dark:text-white/90">
                              <svg
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                aria-hidden="true"
                                className="mt-[2px] shrink-0 text-[#8E939A]"
                              >
                                <path
                                  d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11z"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                />
                                <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.8" />
                              </svg>
                              <span>{selectedRequest.communities.join(", ")}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Section 4: Payment plan & developers */}
                    <div className="rounded-[20px] bg-[#F4F5F6] p-4 dark:bg-[#16161B]">
                      <h4 className="border-b border-black/[0.06] pb-2.5 text-[13.5px] font-semibold text-[#6B7280] dark:border-white/[0.07] dark:text-white/65">
                        Payment plan &amp; developers
                      </h4>

                      <p className="mt-3 text-[11.5px] font-medium text-[#9CA3AF] dark:text-white/40">
                        Payment
                      </p>

                      <div className="mt-2.5 grid grid-cols-2 gap-3">
                        <div className="flex items-center gap-2.5">
                          <DetailIconBox>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <rect x="2.5" y="6" width="19" height="12" rx="2.2" stroke="currentColor" strokeWidth="1.7" />
                              <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.7" />
                            </svg>
                          </DetailIconBox>
                          <div>
                            <p className="text-[11px] font-medium text-[#8E939A] dark:text-white/45">
                              Payment method
                            </p>
                            <span className="mt-0.5 inline-flex rounded-full border border-black/[0.08] bg-white px-2.5 py-0.5 text-[11.5px] font-semibold text-[#111113] dark:border-white/[0.12] dark:bg-[#121215] dark:text-white">
                              {selectedRequest.paymentMethod}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <DetailIconBox>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <path d="M4 10h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9zM7 10V7l5-3 5 3v3" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                            </svg>
                          </DetailIconBox>
                          <div>
                            <p className="text-[11px] font-medium text-[#8E939A] dark:text-white/45">
                              Mortgage eligible
                            </p>
                            <span
                              className={`mt-0.5 inline-flex rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${
                                selectedRequest.mortgageEligible
                                  ? "border border-[#10B981]/30 bg-[#ECFDF5] text-[#059669] dark:bg-[#10B981]/15 dark:text-[#34D399]"
                                  : "border border-black/[0.08] bg-white text-[#52525B] dark:border-white/[0.12] dark:bg-[#121215] dark:text-white/75"
                              }`}
                            >
                              {selectedRequest.mortgageEligible ? "Yes" : "Cash Ready"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3.5 flex items-center gap-2.5">
                        <DetailIconBox>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <rect x="3" y="5" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
                            <path d="M8 3v4M16 3v4M3 10h18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                          </svg>
                        </DetailIconBox>
                        <div>
                          <p className="text-[11px] font-medium text-[#8E939A] dark:text-white/45">
                            Payment plan
                          </p>
                          <p className="text-[13px] font-semibold text-[#111113] dark:text-white">
                            {selectedRequest.preferredPlan}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3.5 border-t border-black/[0.05] pt-3 dark:border-white/[0.06]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[12px] font-medium text-[#787878] dark:text-white/55">
                            Specific developer preference?
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/30 bg-[#ECFDF5] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#059669] dark:bg-[#10B981]/15 dark:text-[#34D399]">
                            <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                              <path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span>Yes</span>
                          </span>
                        </div>

                        <p className="mt-2 text-[11px] font-medium text-[#9CA3AF] dark:text-white/40">
                          {selectedRequest.developers.length} developers selected
                        </p>

                        <div className="mt-1.5 flex flex-wrap items-center gap-2">
                          {selectedRequest.developers.map((dev) => (
                            <span
                              key={dev.name}
                              className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.06] bg-white px-2.5 py-1 text-[12px] font-semibold text-[#111113] dark:border-white/[0.09] dark:bg-[#121215] dark:text-white"
                            >
                              <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#111113] text-[8.5px] font-bold text-white dark:bg-[#00C2CB] dark:text-[#09090B]">
                                {dev.monogram}
                              </span>
                              <span>{dev.name}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Section 5: Communication */}
                    <div className="rounded-[20px] bg-[#F4F5F6] p-4 dark:bg-[#16161B]">
                      <h4 className="border-b border-black/[0.06] pb-2.5 text-[13.5px] font-semibold text-[#6B7280] dark:border-white/[0.07] dark:text-white/65">
                        Communication
                      </h4>

                      <p className="mt-3 text-[11.5px] font-medium text-[#8E939A] dark:text-white/45">
                        Preferred Language:
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        {selectedRequest.languages.map((lang) => (
                          <span
                            key={lang.label}
                            className="inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white px-3 py-1 text-[12.5px] font-semibold text-[#111113] dark:border-white/[0.09] dark:bg-[#121215] dark:text-white"
                          >
                            <span className="block h-[11px] w-[16px] overflow-hidden rounded-[2px]">
                              <CountryFlagBadge code={lang.flag} />
                            </span>
                            <span>{lang.label}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Section 6: Current Interest */}
                    <div className="rounded-[20px] border border-black/[0.06] bg-[#FAFAFA] p-4 dark:border-white/[0.08] dark:bg-[#16161B]">
                      <h4 className="text-[13px] font-semibold text-[#6B7280] dark:text-white/65">
                        Current Interest
                      </h4>

                      <div className="mt-2.5 flex items-center justify-between gap-3 rounded-[14px] border border-black/[0.06] bg-white px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-[#121215]">
                        <span className="text-[13.5px] font-semibold text-[#111113] dark:text-white">
                          {selectedRequest.offersCount} Agents pitching
                        </span>
                        <div className="flex items-center -space-x-2">
                          {PITCHING_AGENT_AVATARS.map((src, i) => (
                            <Image
                              key={src}
                              src={src}
                              alt={`Verified UAE agent ${i + 1}`}
                              width={56}
                              height={56}
                              sizes="28px"
                              className="h-[28px] w-[28px] rounded-full object-cover ring-2 ring-white dark:ring-[#121215]"
                            />
                          ))}
                          <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#EFEFF2] text-[10.5px] font-bold text-[#111113] ring-2 ring-white dark:bg-[#23232A] dark:text-white dark:ring-[#121215]">
                            +{Math.max(1, selectedRequest.offersCount - 3)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Section 7: Privacy-Blurred Offers Preview (Matches Duseat App) */}
                    <div>
                      <div className="mb-2 flex items-center justify-between px-1">
                        <span className="text-[14px] font-bold text-[#111113] dark:text-white">
                          {selectedRequest.offersCount} offers
                        </span>
                        <Link
                          href="/QR"
                          className="text-[13px] font-semibold text-[#00C2CB] underline underline-offset-2 hover:text-[#00A5B0]"
                        >
                          See all
                        </Link>
                      </div>

                      <div className="relative overflow-hidden rounded-[20px] border border-black/[0.06] bg-[#F4F5F6] p-3.5 dark:border-white/[0.08] dark:bg-[#16161B]">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none select-none blur-[4px] opacity-80"
                        >
                          <div className="flex items-center gap-2.5">
                            <Image
                              src="/images/duseat/avatar-mohamed.webp"
                              alt=""
                              width={64}
                              height={64}
                              className="h-[36px] w-[36px] rounded-full object-cover"
                            />
                            <div>
                              <p className="text-[13px] font-semibold text-[#111113] dark:text-white">
                                Verified RERA Agent
                              </p>
                              <p className="text-[11px] font-medium text-[#00C2CB]">
                                RERA verified · Pro agent · 4.9 ★
                              </p>
                            </div>
                          </div>
                          <p className="mt-2.5 text-[12px] leading-[1.4] text-[#5C6068] dark:text-white/60">
                            Exclusive unit matching your target community, ROI goal, and payment plan with full developer brochure attached.
                          </p>
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center bg-white/30 dark:bg-black/25">
                          <Link
                            href="/QR"
                            className="rounded-full bg-[#111113]/90 px-4 py-1.5 text-[12px] font-semibold text-white shadow-sm backdrop-blur-sm transition-transform hover:scale-[1.03] dark:bg-white dark:text-[#09090B]"
                          >
                            Open in Duseat App to view offers
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sticky Bottom App Action Bar */}
                  <div className="flex shrink-0 items-center gap-2.5 border-t border-black/[0.06] bg-white px-4 py-3.5 dark:border-white/[0.07] dark:bg-[#0E0E11] min-[600px]:px-5">
                    <Link
                      href="/QR"
                      className="flex h-[46px] flex-1 items-center justify-center gap-2 rounded-[14px] bg-[#00C2CB] px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#00B0B8] active:scale-[0.98]"
                    >
                      <span>Send offer to investor</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>

                    <button
                      type="button"
                      onClick={() => toggleSave(selectedRequest.id)}
                      aria-label={
                        savedIds[selectedRequest.id]
                          ? "Remove bookmark"
                          : "Bookmark request"
                      }
                      className={`flex h-[46px] w-[46px] shrink-0 cursor-pointer items-center justify-center rounded-[14px] border-[1.5px] transition-colors active:scale-[0.96] ${
                        savedIds[selectedRequest.id]
                          ? "border-[#00C2CB] bg-[#00C2CB] text-white"
                          : "border-[#00C2CB]/55 bg-white text-[#00A5B0] hover:bg-[#EEFCFD] dark:bg-transparent dark:text-[#45E4EC] dark:hover:bg-[#00C2CB]/15"
                      }`}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill={savedIds[selectedRequest.id] ? "currentColor" : "none"}
                        aria-hidden="true"
                      >
                        <path
                          d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5v16l-6-3.8-6 3.8v-16z"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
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
