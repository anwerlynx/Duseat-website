"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SmoothReveal } from "@/components/SmoothReveal";
import type {
  KbHubMeta,
  KbSectionGroup,
  KbTabItem,
} from "@/data/guides-and-company";
import { DUSEAT_LINKS } from "@/data/content";
import { useTheme } from "@/components/ThemeProvider";

interface KnowledgeBaseClientProps {
  meta: KbHubMeta;
  sections?: KbSectionGroup[];
  flatTabs?: KbTabItem[];
}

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
    if (
      block.bullets &&
      block.bullets.some((b) => b.toLowerCase().includes(q))
    ) {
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
  const { isDarkTheme } = useTheme();
  const isInvestor = meta.mode === "investor";

  const allTabs: KbTabItem[] = useMemo(() => {
    if (sections && sections.length > 0) {
      return sections.flatMap((s) => s.tabs);
    }
    return flatTabs ?? [];
  }, [sections, flatTabs]);

  const [selectedTabId, setSelectedTabId] = useState<string>(
    allTabs[0]?.id ?? ""
  );
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);

  const normalizedQuery = searchQuery.trim();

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

  const activeTab: KbTabItem | undefined = useMemo(() => {
    const found = filteredTabs.find((t) => t.id === selectedTabId);
    return found ?? filteredTabs[0];
  }, [filteredTabs, selectedTabId]);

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
      if (canvas) {
        const top = canvas.getBoundingClientRect().top + window.scrollY - 104;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      }
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 pb-20 pt-6 min-[810px]:px-10 min-[810px]:pb-28 min-[810px]:pt-10">
      {/* 1. Unified Kendi + Duseat Editorial Docs Header */}
      <SmoothReveal y={14}>
        <header className="border-b border-black/[0.08] pb-8 dark:border-white/[0.08]">
          <div className="flex flex-wrap items-center justify-between gap-4">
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
              <Link
                href={
                  isInvestor
                    ? DUSEAT_LINKS.globalInvestor
                    : DUSEAT_LINKS.globalAgents
                }
                className="transition-colors hover:text-[#111111] dark:hover:text-white"
              >
                {isInvestor ? "Global Investors" : "Global Agents"}
              </Link>
              <span aria-hidden="true">&rsaquo;</span>
              <span className="text-[#111111] dark:text-white">
                {isInvestor ? "Investor Guide" : "Agent Guide"}
              </span>
            </nav>

            {/* Clean Unified Guide Switcher */}
            <div className="flex items-center gap-1.5">
              <Link
                href={DUSEAT_LINKS.kbInvestor}
                className={`rounded-[8px] px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  isInvestor
                    ? isDarkTheme
                      ? "bg-[#00C2CB] text-[#041214]"
                      : "bg-[#111111] text-white"
                    : isDarkTheme
                      ? "text-white/60 hover:bg-[#1C1C22] hover:text-white"
                      : "text-[#52525B] hover:bg-black/[0.04] hover:text-[#111111]"
                }`}
              >
                Investor Guide
              </Link>
              <Link
                href={DUSEAT_LINKS.kbAgent}
                className={`rounded-[8px] px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  !isInvestor
                    ? isDarkTheme
                      ? "bg-[#00C2CB] text-[#041214]"
                      : "bg-[#111111] text-white"
                    : isDarkTheme
                      ? "text-white/60 hover:bg-[#1C1C22] hover:text-white"
                      : "text-[#52525B] hover:bg-black/[0.04] hover:text-[#111111]"
                }`}
              >
                Agent Guide
              </Link>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-6 min-[900px]:flex-row min-[900px]:items-end">
            <div className="max-w-[640px]">
              <h1 className="text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[42px]">
                {meta.heroTitle}
              </h1>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[#52525B] dark:text-white/60">
                {meta.heroDescription}
              </p>
            </div>

            {/* Quiet Rounded-[8px] Search Input */}
            <div className="relative w-full min-[900px]:w-[300px]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A] dark:text-white/40"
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
                    ? "Search freehold, escrow, ROI..."
                    : "Search RERA, offers, Club..."
                }
                aria-label={`Search ${meta.heroTitle}`}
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
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[12px] font-medium text-[#71717A] hover:text-[#111111] dark:text-white/50 dark:hover:text-white"
                >
                  &times;
                </button>
              )}
            </div>
          </div>
        </header>
      </SmoothReveal>

      {/* Mobile Minimal Topic Switcher */}
      <div className="mt-5 border-b border-black/[0.07] pb-4 dark:border-white/[0.08] min-[960px]:hidden">
        <button
          type="button"
          onClick={() => setMobileNavOpen((prev) => !prev)}
          aria-expanded={mobileNavOpen}
          className="flex w-full cursor-pointer items-center justify-between py-1 text-left"
        >
          <span className="truncate pr-3 text-[14px] font-semibold text-[#111111] dark:text-white">
            {activeTab ? activeTab.title : "Browse topics"}
          </span>
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className={`h-4 w-4 shrink-0 text-[#71717A] transition-transform dark:text-white/55 ${
              mobileNavOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          >
            <path
              d="M5 7.5l5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {mobileNavOpen && (
          <div className="mt-3 max-h-[340px] space-y-4 overflow-y-auto border-l border-black/[0.08] pl-3.5 dark:border-white/[0.1]">
            {isInvestor && sections
              ? filteredSections.map((sec) => (
                  <div key={sec.id}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#8E8E93] dark:text-white/40">
                      {sec.title}
                    </p>
                    <div className="mt-1 space-y-1">
                      {sec.tabs.map((tab) => {
                        const selected = activeTab?.id === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => handleSelectTab(tab.id)}
                            className={`block w-full cursor-pointer py-1.5 text-left text-[13.5px] transition-colors ${
                              selected
                                ? "font-medium text-[#00A8B0] dark:text-[#01CCD2]"
                                : "text-[#52525B] dark:text-white/60"
                            }`}
                          >
                            {tab.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              : filteredTabs.map((tab) => {
                  const selected = activeTab?.id === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleSelectTab(tab.id)}
                      className={`block w-full cursor-pointer py-1.5 text-left text-[13.5px] transition-colors ${
                        selected
                          ? "font-medium text-[#00A8B0] dark:text-[#01CCD2]"
                          : "text-[#52525B] dark:text-white/60"
                      }`}
                    >
                      {tab.title}
                    </button>
                  );
                })}
          </div>
        )}
      </div>

      {/* 2. Calm 2-Column Docs Workspace (Borderless Rail + Pure 68ch Reading Canvas) */}
      <div className="mt-10 grid grid-cols-1 items-start gap-12 min-[960px]:mt-12 min-[960px]:grid-cols-[260px_1fr] min-[960px]:gap-16">
        {/* Desktop Sticky Borderless Navigation Rail */}
        <aside className="hidden min-[960px]:sticky min-[960px]:top-28 min-[960px]:block">
          <div className="max-h-[calc(100vh-9.5rem)] overflow-y-auto pr-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {filteredTabs.length === 0 ? (
              <p className="text-[13.5px] text-[#71717A] dark:text-white/45">
                No topics match &ldquo;{normalizedQuery}&rdquo;.
              </p>
            ) : isInvestor && sections ? (
              <nav
                aria-label="Investor Knowledge Base Sections"
                className="space-y-6"
              >
                {filteredSections.map((sec) => (
                  <div key={sec.id}>
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#8E8E93] dark:text-white/40">
                      {sec.title}
                    </p>
                    <ul className="mt-2.5 border-l border-black/[0.08] dark:border-white/[0.1]">
                      {sec.tabs.map((tab) => {
                        const isSelected = activeTab?.id === tab.id;
                        return (
                          <li key={tab.id}>
                            <button
                              type="button"
                              onClick={() => handleSelectTab(tab.id)}
                              className={`-ml-px block w-full cursor-pointer border-l-2 py-1.5 pl-4 text-left text-[13.5px] leading-[1.45] transition-colors ${
                                isSelected
                                  ? "border-[#00C2CB] font-medium text-[#111111] dark:text-white"
                                  : "border-transparent text-[#71717A] hover:border-black/20 hover:text-[#111111] dark:text-white/50 dark:hover:border-white/25 dark:hover:text-white/85"
                              }`}
                            >
                              {tab.title}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </nav>
            ) : (
              <nav aria-label="Agent Knowledge Base Modules">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#8E8E93] dark:text-white/40">
                  Agent Modules
                </p>
                <ul className="mt-3 border-l border-black/[0.08] dark:border-white/[0.1]">
                  {filteredTabs.map((tab) => {
                    const isSelected = activeTab?.id === tab.id;
                    return (
                      <li key={tab.id}>
                        <button
                          type="button"
                          onClick={() => handleSelectTab(tab.id)}
                          className={`-ml-px block w-full cursor-pointer border-l-2 py-2 pl-4 text-left text-[13.5px] leading-[1.45] transition-colors ${
                            isSelected
                              ? "border-[#00C2CB] font-medium text-[#111111] dark:text-white"
                              : "border-transparent text-[#71717A] hover:border-black/20 hover:text-[#111111] dark:text-white/50 dark:hover:border-white/25 dark:hover:text-white/85"
                          }`}
                        >
                          {tab.title}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}
          </div>
        </aside>

        {/* Pure Editorial Reading Canvas (68ch Optimal Measure — Zero Card Clutter) */}
        <article id="kb-reading-canvas" className="max-w-[68ch]">
          <AnimatePresence mode="wait">
            {activeTab ? (
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="border-b border-black/[0.07] pb-6 dark:border-white/[0.08]">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#00A8B0] dark:text-[#01CCD2]">
                    {isInvestor ? activeTab.sectionTitle : "Agent Guide"} &middot; Updated{" "}
                    {meta.updatedDate}
                  </p>
                  <h2 className="mt-2.5 text-[28px] font-semibold leading-[1.15] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[34px]">
                    {activeTab.title}
                  </h2>
                </div>

                <div className="divide-y divide-black/[0.07] dark:divide-white/[0.08]">
                  {activeTab.blocks.map((block, bIdx) => {
                    if (!block.heading) {
                      return (
                        <div
                          key={bIdx}
                          className="space-y-4 py-7 text-[16px] leading-[1.75] text-[#3F3F46] dark:text-white/75"
                        >
                          {block.paragraphs.map((p, pIdx) => (
                            <p key={pIdx}>{p}</p>
                          ))}
                        </div>
                      );
                    }

                    return (
                      <section key={bIdx} className="py-8">
                        <h3 className="text-[19px] font-semibold leading-[1.35] tracking-[-0.02em] text-[#111111] dark:text-white min-[810px]:text-[21px]">
                          {block.heading}
                        </h3>

                        <div className="mt-3.5 space-y-3.5">
                          {block.paragraphs.map((para, pIdx) => (
                            <p
                              key={pIdx}
                              className="text-[15.5px] leading-[1.78] text-[#52525B] dark:text-white/70"
                            >
                              {para}
                            </p>
                          ))}
                        </div>

                        {block.bullets && block.bullets.length > 0 && (
                          <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-[1.72] text-[#52525B] marker:text-[#00C2CB] dark:text-white/70">
                            {block.bullets.map((bullet, idx) => (
                              <li key={idx} className="pl-1">
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        )}
                      </section>
                    );
                  })}
                </div>

                {/* Clean Minimal Prev / Next Footer */}
                <nav
                  aria-label="Guide pagination"
                  className="mt-4 flex flex-col justify-between gap-4 border-t border-black/[0.08] pt-8 dark:border-white/[0.1] min-[560px]:flex-row min-[560px]:items-center"
                >
                  {prevTab ? (
                    <button
                      type="button"
                      onClick={() => handleSelectTab(prevTab.id)}
                      className="group cursor-pointer text-left"
                    >
                      <span className="block text-[12px] font-medium text-[#8E8E93] dark:text-white/40">
                        &larr; Previous
                      </span>
                      <span className="mt-1 block text-[14.5px] font-semibold text-[#111111] transition-colors group-hover:text-[#00A8B0] dark:text-white dark:group-hover:text-[#01CCD2]">
                        {prevTab.title}
                      </span>
                    </button>
                  ) : (
                    <span />
                  )}

                  {nextTab && (
                    <button
                      type="button"
                      onClick={() => handleSelectTab(nextTab.id)}
                      className="group cursor-pointer text-left min-[560px]:text-right"
                    >
                      <span className="block text-[12px] font-medium text-[#8E8E93] dark:text-white/40">
                        Next &rarr;
                      </span>
                      <span className="mt-1 block text-[14.5px] font-semibold text-[#111111] transition-colors group-hover:text-[#00A8B0] dark:text-white dark:group-hover:text-[#01CCD2]">
                        {nextTab.title}
                      </span>
                    </button>
                  )}
                </nav>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-12"
              >
                <p className="text-[17px] font-semibold text-[#111111] dark:text-white">
                  No matching guides found
                </p>
                <p className="mt-2 text-[14.5px] text-[#71717A] dark:text-white/55">
                  Clear your search to browse all {allTabs.length} guides.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mt-4 cursor-pointer text-[14px] font-semibold text-[#00A8B0] hover:underline dark:text-[#01CCD2]"
                >
                  Reset search
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </article>
      </div>
    </div>
  );
}
