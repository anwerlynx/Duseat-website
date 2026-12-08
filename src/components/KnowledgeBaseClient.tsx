"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type {
  KbHubMeta,
  KbSectionGroup,
  KbTabItem,
} from "@/data/guides-and-company";
import { DUSEAT_LINKS } from "@/data/content";

interface KnowledgeBaseClientProps {
  meta: KbHubMeta;
  sections?: KbSectionGroup[];
  flatTabs?: KbTabItem[];
}

const QUICK_FILTERS: Record<"investor" | "agent", string[]> = {
  investor: ["Freehold", "Escrow", "DLD", "Golden Visa", "ROI", "Banking"],
  agent: ["RERA", "Offers", "DuSeat Club", "Ranking", "Chat", "Commissions"],
};

function matchesQuery(tab: KbTabItem, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  if (
    tab.title.toLowerCase().includes(q) ||
    tab.sectionTitle.toLowerCase().includes(q)
  ) {
    return true;
  }
  return tab.blocks.some((block) => {
    if (block.heading && block.heading.toLowerCase().includes(q)) return true;
    if (block.paragraphs.some((p) => p.toLowerCase().includes(q))) return true;
    if (block.bullets && block.bullets.some((b) => b.toLowerCase().includes(q))) {
      return true;
    }
    return false;
  });
}

export function KnowledgeBaseClient({
  meta,
  sections,
  flatTabs,
}: KnowledgeBaseClientProps) {
  const isInvestor = meta.mode === "investor";

  // Build normalized ordered list of all tabs for prev/next & search
  const allTabs: KbTabItem[] = useMemo(() => {
    if (sections && sections.length > 0) {
      return sections.flatMap((s) => s.tabs);
    }
    return flatTabs ?? [];
  }, [sections, flatTabs]);

  const [selectedTabId, setSelectedTabId] = useState<string>(
    allTabs[0]?.id ?? "",
  );
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);

  const normalizedQuery = searchQuery.trim();

  // Filtered sections (for Investor mode) and filtered flat tabs
  const filteredSections: KbSectionGroup[] = useMemo(() => {
    if (!sections) return [];
    if (!normalizedQuery) return sections;
    return sections
      .map((sec) => ({
        ...sec,
        tabs: sec.tabs.filter((t) => matchesQuery(t, normalizedQuery)),
      }))
      .filter((sec) => sec.tabs.length > 0);
  }, [sections, normalizedQuery]);

  const filteredTabs: KbTabItem[] = useMemo(() => {
    if (!normalizedQuery) return allTabs;
    return allTabs.filter((t) => matchesQuery(t, normalizedQuery));
  }, [allTabs, normalizedQuery]);

  // Resolve active tab (if current selection is filtered out, gracefully show first match)
  const activeTab: KbTabItem | undefined = useMemo(() => {
    const found = filteredTabs.find((t) => t.id === selectedTabId);
    return found ?? filteredTabs[0];
  }, [filteredTabs, selectedTabId]);

  // Prev / Next navigation within currently visible list
  const activeIndex = activeTab
    ? filteredTabs.findIndex((t) => t.id === activeTab.id)
    : -1;
  const prevTab = activeIndex > 0 ? filteredTabs[activeIndex - 1] : null;
  const nextTab =
    activeIndex >= 0 && activeIndex < filteredTabs.length - 1
      ? filteredTabs[activeIndex + 1]
      : null;

  const handleSelectTab = (tabId: string) => {
    setSelectedTabId(tabId);
    setMobileNavOpen(false);
    if (typeof window !== "undefined") {
      const canvas = document.getElementById("kb-reading-canvas");
      if (canvas && window.innerWidth < 960) {
        canvas.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const quickChips = QUICK_FILTERS[meta.mode];

  return (
    <div className="pb-16 min-[810px]:pb-24">
      {/* Frosted Airglow-Inspired Help Center Header */}
      <section className="relative overflow-hidden pb-10 pt-5 min-[810px]:pb-14 min-[810px]:pt-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[360px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(8,136,255,0.13)_0%,rgba(10,183,249,0.06)_48%,rgba(252,252,252,0)_76%)] blur-2xl"
        />

        <div className="relative mx-auto w-full max-w-[1220px] px-5 min-[810px]:px-10">
          {/* Breadcrumb + Mode Switcher Row */}
          <div className="flex flex-col justify-between gap-4 min-[760px]:flex-row min-[760px]:items-center">
            <div className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#6E6E73]">
              <Link href="/" className="transition-colors hover:text-[#111111]">
                Home
              </Link>
              <span className="text-black/25">/</span>
              <span>Knowledge Base</span>
              <span className="text-black/25">/</span>
              <span className="text-[#111111]">
                {isInvestor ? "Investor Hub" : "Agent Hub"}
              </span>
            </div>

            {/* Investor Hub <-> Agent Hub Switcher Pill */}
            <div
              role="navigation"
              aria-label="Knowledge Base Hub Switcher"
              className="inline-flex w-fit items-center rounded-full border border-black/[0.06] bg-white/85 p-1 shadow-[0_4px_18px_rgba(0,0,0,0.04)] backdrop-blur-md"
            >
              <Link
                href={DUSEAT_LINKS.kbInvestor}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold tracking-[-0.01em] transition-all ${
                  isInvestor
                    ? "bg-[#0888FF] text-white shadow-[0_4px_14px_rgba(8,136,255,0.3)]"
                    : "text-[#6E6E73] hover:text-[#111111]"
                }`}
              >
                <span>Investor Hub</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                    isInvestor
                      ? "bg-white/20 text-white"
                      : "bg-black/[0.05] text-[#6E6E73]"
                  }`}
                >
                  17
                </span>
              </Link>
              <Link
                href={DUSEAT_LINKS.kbAgent}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold tracking-[-0.01em] transition-all ${
                  !isInvestor
                    ? "bg-[#0888FF] text-white shadow-[0_4px_14px_rgba(8,136,255,0.3)]"
                    : "text-[#6E6E73] hover:text-[#111111]"
                }`}
              >
                <span>Agent Hub</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                    !isInvestor
                      ? "bg-white/20 text-white"
                      : "bg-black/[0.05] text-[#6E6E73]"
                  }`}
                >
                  7
                </span>
              </Link>
            </div>
          </div>

          {/* Frosted Search & Title Card */}
          <div className="mt-7 rounded-[28px] border border-black/[0.06] bg-white/90 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.04)] backdrop-blur-xl min-[810px]:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0888FF]/[0.08] px-3 py-1 text-[12px] font-semibold text-[#0888FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0888FF]" />
                {isInvestor
                  ? `${meta.totalSections} Sections · ${meta.totalTabs} Topic Guides`
                  : `${meta.totalTabs} Essential Agent Guides`}
              </span>
              <span className="rounded-full border border-black/[0.06] bg-[#FCFCFC] px-3 py-1 text-[12px] font-medium text-[#6E6E73]">
                Updated {meta.updatedDate}
              </span>
            </div>

            <h1 className="mt-4 max-w-[760px] text-[32px] font-semibold leading-[1.08] tracking-[-0.04em] text-[#111111] min-[810px]:text-[48px]">
              {meta.heroTitle}
            </h1>
            <p className="mt-3.5 max-w-[700px] text-[15px] leading-[1.65] text-[#6E6E73] min-[810px]:text-[17px]">
              {meta.heroDescription}
            </p>

            {/* Instant Search Bar */}
            <div className="mt-7 max-w-[680px]">
              <div className="relative flex items-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="pointer-events-none absolute left-4 h-5 w-5 text-[#6E6E73]"
                  aria-hidden="true"
                >
                  <circle
                    cx="11"
                    cy="11"
                    r="7"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M20 20l-3.5-3.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isInvestor
                      ? "Search freehold ownership, DLD escrow, Golden Visa, ROI..."
                      : "Search RERA verification, offer quality, DuSeat Club, commissions..."
                  }
                  aria-label={`Search ${meta.heroTitle}`}
                  className="h-[52px] w-full rounded-[16px] border border-black/[0.08] bg-[#FCFCFC] pl-12 pr-24 text-[15px] text-[#111111] placeholder:text-[#8E8E93] transition-all focus:border-[#0888FF] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0888FF]/10"
                />

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 rounded-full border border-black/[0.08] bg-white px-3 py-1 text-[12px] font-semibold text-[#6E6E73] transition-colors hover:text-[#111111]"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Quick Filter Chips */}
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <span className="text-[12px] font-medium text-[#8E8E93]">
                  Popular topics:
                </span>
                {quickChips.map((chip) => {
                  const isActive =
                    normalizedQuery.toLowerCase() === chip.toLowerCase();
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setSearchQuery(isActive ? "" : chip)}
                      className={`rounded-full px-3 py-1 text-[12px] font-medium transition-all ${
                        isActive
                          ? "bg-[#0888FF] text-white"
                          : "border border-black/[0.06] bg-[#FCFCFC] text-[#55555A] hover:border-[#0888FF]/30 hover:bg-[#F5FAFF] hover:text-[#0888FF]"
                      }`}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2-Column Help Center Workspace */}
      <section className="mx-auto w-full max-w-[1220px] px-5 min-[810px]:px-10">
        {/* Mobile Collapsible Topic Picker */}
        <div className="mb-5 min-[960px]:hidden">
          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            className="flex w-full items-center justify-between rounded-[18px] border border-black/[0.07] bg-white px-4 py-3.5 text-left shadow-[0_4px_16px_rgba(0,0,0,0.03)]"
          >
            <div className="min-w-0 pr-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0888FF]">
                Browse Topics ({filteredTabs.length})
              </p>
              <p className="mt-0.5 truncate text-[15px] font-semibold text-[#111111]">
                {activeTab ? activeTab.title : "No matching topics"}
              </p>
            </div>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className={`h-5 w-5 shrink-0 text-[#6E6E73] transition-transform ${
                mobileNavOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            >
              <path
                d="M5 7.5l5 5 5-5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {mobileNavOpen && (
            <div className="mt-2.5 max-h-[380px] overflow-y-auto rounded-[20px] border border-black/[0.07] bg-white p-3.5 shadow-[0_12px_30px_rgba(0,0,0,0.06)]">
              {isInvestor && sections ? (
                <div className="flex flex-col gap-4">
                  {filteredSections.map((sec) => (
                    <div key={sec.id}>
                      <p className="px-2.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8E8E93]">
                        {String(sec.index).padStart(2, "0")}. {sec.title}
                      </p>
                      <div className="mt-1.5 flex flex-col gap-1">
                        {sec.tabs.map((tab) => {
                          const selected = activeTab?.id === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => handleSelectTab(tab.id)}
                              className={`rounded-[12px] px-3 py-2 text-left text-[14px] font-medium transition-colors ${
                                selected
                                  ? "bg-[#0888FF] text-white"
                                  : "text-[#3A3A40] hover:bg-[#F5F7FA]"
                              }`}
                            >
                              {tab.title}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-1">
                  {filteredTabs.map((tab, idx) => {
                    const selected = activeTab?.id === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => handleSelectTab(tab.id)}
                        className={`flex items-center justify-between rounded-[12px] px-3 py-2.5 text-left text-[14px] font-medium transition-colors ${
                          selected
                            ? "bg-[#0888FF] text-white"
                            : "text-[#3A3A40] hover:bg-[#F5F7FA]"
                        }`}
                      >
                        <span className="truncate">
                          {String(idx + 1).padStart(2, "0")}. {tab.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 items-start gap-8 min-[960px]:grid-cols-12">
          {/* Desktop Sticky Left Sidebar */}
          <aside className="hidden min-[960px]:sticky min-[960px]:top-24 min-[960px]:col-span-4 min-[960px]:block">
            <div className="max-h-[calc(100vh-7.5rem)] overflow-y-auto rounded-[24px] border border-black/[0.05] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.035)]">
              <div className="flex items-center justify-between border-b border-black/[0.05] px-2 pb-3">
                <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  {isInvestor ? "All 10 Sections" : "All 7 Agent Modules"}
                </span>
                <span className="rounded-full bg-[#F5F7FA] px-2.5 py-0.5 text-[11px] font-semibold text-[#55555A]">
                  {filteredTabs.length} {filteredTabs.length === 1 ? "guide" : "guides"}
                </span>
              </div>

              {filteredTabs.length === 0 ? (
                <div className="px-3 py-8 text-center">
                  <p className="text-[14px] font-medium text-[#111111]">
                    No matching topics
                  </p>
                  <p className="mt-1 text-[13px] text-[#6E6E73]">
                    Try another search keyword or clear your filter.
                  </p>
                </div>
              ) : isInvestor && sections ? (
                <nav aria-label="Investor Knowledge Base Sections" className="mt-3 flex flex-col gap-4">
                  {filteredSections.map((sec) => (
                    <div key={sec.id}>
                      <div className="flex items-center gap-2 px-2.5 pb-1.5">
                        <span className="text-[11px] font-semibold tabular-nums text-[#0888FF]">
                          {String(sec.index).padStart(2, "0")}
                        </span>
                        <p className="text-[12px] font-semibold tracking-[-0.01em] text-[#6E6E73]">
                          {sec.title}
                        </p>
                      </div>
                      <ul className="flex flex-col gap-1">
                        {sec.tabs.map((tab) => {
                          const isSelected = activeTab?.id === tab.id;
                          return (
                            <li key={tab.id}>
                              <button
                                type="button"
                                onClick={() => handleSelectTab(tab.id)}
                                className={`flex w-full items-center justify-between gap-2 rounded-[14px] px-3 py-2.5 text-left text-[14px] font-medium transition-all ${
                                  isSelected
                                    ? "bg-[#0888FF] text-white shadow-[0_6px_18px_rgba(8,136,255,0.24)]"
                                    : "text-[#2C2C30] hover:bg-[#F5F8FC] hover:text-[#111111]"
                                }`}
                              >
                                <span className="leading-[1.35]">{tab.title}</span>
                                <span
                                  className={`shrink-0 text-[11px] font-semibold ${
                                    isSelected ? "text-white/80" : "text-black/30"
                                  }`}
                                >
                                  {tab.blocks.length}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </nav>
              ) : (
                <nav aria-label="Agent Knowledge Base Modules" className="mt-3 flex flex-col gap-1.5">
                  {filteredTabs.map((tab) => {
                    const isSelected = activeTab?.id === tab.id;
                    const qaCount = tab.blocks.filter((b) => Boolean(b.heading)).length;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => handleSelectTab(tab.id)}
                        className={`flex w-full items-center justify-between gap-3 rounded-[14px] px-3.5 py-3 text-left transition-all ${
                          isSelected
                            ? "bg-[#0888FF] text-white shadow-[0_6px_18px_rgba(8,136,255,0.24)]"
                            : "text-[#2C2C30] hover:bg-[#F5F8FC] hover:text-[#111111]"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                              isSelected
                                ? "bg-white/20 text-white"
                                : "bg-[#0888FF]/[0.08] text-[#0888FF]"
                            }`}
                          >
                            {tab.sectionIndex}
                          </span>
                          <span className="truncate text-[14px] font-medium">
                            {tab.title}
                          </span>
                        </div>
                        <span
                          className={`shrink-0 text-[11px] font-semibold ${
                            isSelected ? "text-white/80" : "text-black/30"
                          }`}
                        >
                          {qaCount} Q&amp;A
                        </span>
                      </button>
                    );
                  })}
                </nav>
              )}
            </div>
          </aside>

          {/* Right Animated Reading Canvas */}
          <div id="kb-reading-canvas" className="min-[960px]:col-span-8">
            {normalizedQuery && (
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-[#0888FF]/20 bg-[#F4FAFF] px-4 py-3 text-[13px]">
                <p className="text-[#111111]">
                  Showing{" "}
                  <strong className="font-semibold text-[#0888FF]">
                    {filteredTabs.length}
                  </strong>{" "}
                  matching {filteredTabs.length === 1 ? "guide" : "guides"} for{" "}
                  <span className="font-semibold">&ldquo;{normalizedQuery}&rdquo;</span>
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="font-semibold text-[#0888FF] hover:underline"
                >
                  Reset search
                </button>
              </div>
            )}

            <AnimatePresence mode="wait">
              {activeTab ? (
                <motion.article
                  key={activeTab.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-[28px] border border-black/[0.05] bg-white p-6 shadow-[0_10px_36px_rgba(0,0,0,0.035)] min-[810px]:p-10"
                >
                  {/* Article Header */}
                  <div className="border-b border-black/[0.06] pb-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full bg-[#0888FF]/[0.09] px-3 py-1 text-[12px] font-semibold text-[#0888FF]">
                        {isInvestor
                          ? `Section ${String(activeTab.sectionIndex).padStart(2, "0")} · ${activeTab.sectionTitle}`
                          : `Module ${String(activeTab.sectionIndex).padStart(2, "0")} · Agent Hub`}
                      </span>
                      <span className="text-[12px] font-medium text-[#8E8E93]">
                        {activeTab.blocks.filter((b) => Boolean(b.heading)).length} key topics
                      </span>
                    </div>

                    <h2 className="mt-4 text-[26px] font-semibold leading-[1.15] tracking-[-0.04em] text-[#111111] min-[810px]:text-[34px]">
                      {activeTab.title}
                    </h2>
                  </div>

                  {/* Structured Content Blocks */}
                  <div className="mt-7 flex flex-col gap-6">
                    {activeTab.blocks.map((block, bIdx) => {
                      // Intro callout block (no heading)
                      if (!block.heading) {
                        return (
                          <div
                            key={bIdx}
                            className="rounded-[20px] border border-[#0888FF]/15 bg-gradient-to-br from-[#F4FAFF] to-white p-5 min-[810px]:p-6"
                          >
                            {block.paragraphs.map((p, pIdx) => (
                              <p
                                key={pIdx}
                                className="text-[15px] font-medium leading-[1.7] text-[#222226]"
                              >
                                {p}
                              </p>
                            ))}
                          </div>
                        );
                      }

                      return (
                        <div
                          key={bIdx}
                          className="rounded-[22px] border border-black/[0.05] bg-[#FCFCFC] p-5 transition-colors hover:border-[#0888FF]/20 hover:bg-white min-[810px]:p-6"
                        >
                          <div className="flex items-start gap-3">
                            <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0888FF]/[0.1] text-[11px] font-semibold text-[#0888FF]">
                              Q
                            </span>
                            <div className="min-w-0 flex-1">
                              <h3 className="text-[18px] font-semibold leading-[1.35] tracking-[-0.02em] text-[#111111] min-[810px]:text-[20px]">
                                {block.heading}
                              </h3>

                              <div className="mt-3 flex flex-col gap-3">
                                {block.paragraphs.map((para, pIdx) => (
                                  <p
                                    key={pIdx}
                                    className="text-[15px] leading-[1.75] text-[#525258]"
                                  >
                                    {para}
                                  </p>
                                ))}
                              </div>

                              {block.bullets && block.bullets.length > 0 && (
                                <ul className="mt-4 flex flex-col gap-2 rounded-[16px] border border-black/[0.04] bg-white p-4">
                                  {block.bullets.map((bullet, idx) => (
                                    <li
                                      key={idx}
                                      className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#45454B]"
                                    >
                                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0888FF]" />
                                      <span>{bullet}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Prev / Next Topic Navigation */}
                  {(prevTab || nextTab) && (
                    <div className="mt-10 grid grid-cols-1 gap-3.5 border-t border-black/[0.06] pt-7 min-[640px]:grid-cols-2">
                      {prevTab ? (
                        <button
                          type="button"
                          onClick={() => handleSelectTab(prevTab.id)}
                          className="group flex flex-col items-start rounded-[20px] border border-black/[0.06] bg-[#FCFCFC] p-4 text-left transition-all hover:border-[#0888FF]/30 hover:bg-[#F6FAFF]"
                        >
                          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73] group-hover:text-[#0888FF]">
                            &larr; Previous Topic
                          </span>
                          <span className="mt-1 text-[15px] font-semibold tracking-[-0.01em] text-[#111111]">
                            {prevTab.title}
                          </span>
                        </button>
                      ) : (
                        <div className="hidden min-[640px]:block" />
                      )}

                      {nextTab && (
                        <button
                          type="button"
                          onClick={() => handleSelectTab(nextTab.id)}
                          className="group flex flex-col items-end rounded-[20px] border border-black/[0.06] bg-[#FCFCFC] p-4 text-right transition-all hover:border-[#0888FF]/30 hover:bg-[#F6FAFF]"
                        >
                          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73] group-hover:text-[#0888FF]">
                            Next Topic &rarr;
                          </span>
                          <span className="mt-1 text-[15px] font-semibold tracking-[-0.01em] text-[#111111]">
                            {nextTab.title}
                          </span>
                        </button>
                      )}
                    </div>
                  )}
                </motion.article>
              ) : (
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-[28px] border border-black/[0.05] bg-white p-10 text-center shadow-[0_8px_30px_rgba(0,0,0,0.035)]"
                >
                  <p className="text-[18px] font-semibold tracking-[-0.02em] text-[#111111]">
                    No guides matched &ldquo;{normalizedQuery}&rdquo;
                  </p>
                  <p className="mt-2 text-[14px] text-[#6E6E73]">
                    Try searching a broader term or switch between the Investor Hub and Agent Hub.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="mt-5 inline-flex h-[42px] items-center justify-center rounded-full bg-[#0888FF] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0075E3]"
                  >
                    Show All Guides
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Cross-Hub & Support Banner */}
            <div className="mt-6 flex flex-col justify-between gap-4 rounded-[24px] border border-black/[0.05] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.03)] min-[640px]:flex-row min-[640px]:items-center">
              <div>
                <p className="text-[15px] font-semibold tracking-[-0.02em] text-[#111111]">
                  {isInvestor
                    ? "Are you a RERA-licensed UAE real estate agent?"
                    : "Looking for UAE property investor rules & DLD guides?"}
                </p>
                <p className="mt-1 text-[13px] text-[#6E6E73]">
                  {isInvestor
                    ? "Read our 7-module Agent Hub covering offers, rankings, DuSeat Club, and compliance."
                    : "Explore all 10 sections and 17 Investor Knowledge Base guides."}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <Link
                  href={isInvestor ? DUSEAT_LINKS.kbAgent : DUSEAT_LINKS.kbInvestor}
                  className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#111111] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2A2A2E]"
                >
                  {isInvestor ? "Open Agent Hub" : "Open Investor Hub"}
                </Link>
                <Link
                  href={DUSEAT_LINKS.terms}
                  className="inline-flex h-[42px] items-center justify-center rounded-full border border-black/[0.08] bg-[#FCFCFC] px-4 text-[13px] font-semibold text-[#111111] transition-colors hover:bg-[#F3F5F8]"
                >
                  Legal Center
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
