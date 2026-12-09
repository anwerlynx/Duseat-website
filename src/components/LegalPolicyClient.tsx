"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LEGAL_META,
  LEGAL_POLICIES,
  type LegalTabId,
} from "@/data/guides-and-company";
import { useTheme } from "@/components/ThemeProvider";

const TAB_ORDER: { id: LegalTabId; label: string }[] = [
  { id: "terms", label: "Terms & Conditions" },
  { id: "privacy", label: "Privacy Policy" },
  { id: "cookies", label: "Cookie Policy" },
];

function resolveHashTab(hash: string): LegalTabId | null {
  const cleaned = hash.replace(/^#/, "").trim().toLowerCase();
  if (cleaned === "terms" || cleaned === "privacy" || cleaned === "cookies") {
    return cleaned;
  }
  return null;
}

export function LegalPolicyClient() {
  const { isDarkTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<LegalTabId>("privacy");
  const [activeSectionId, setActiveSectionId] = useState<string>(
    LEGAL_POLICIES.privacy.sections[0]?.id ?? ""
  );
  const [mobileTocOpen, setMobileTocOpen] = useState<boolean>(false);

  // Sync active tab with URL hash on initial mount and hashchange events
  useEffect(() => {
    const syncFromHash = () => {
      const resolved = resolveHashTab(window.location.hash);
      if (resolved) {
        setActiveTab(resolved);
        setActiveSectionId(LEGAL_POLICIES[resolved].sections[0]?.id ?? "");
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const currentDoc = LEGAL_POLICIES[activeTab];

  // Auto-highlight active clause in TOC as the user scrolls through the document
  useEffect(() => {
    if (typeof window === "undefined" || !currentDoc.sections.length) return;

    const elements = currentDoc.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [activeTab, currentDoc.sections]);

  const handleTabChange = (tabId: LegalTabId) => {
    setActiveTab(tabId);
    setActiveSectionId(LEGAL_POLICIES[tabId].sections[0]?.id ?? "");
    setMobileTocOpen(false);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${tabId}`);
    }
  };

  const handleJumpToSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    setMobileTocOpen(false);
    if (typeof window !== "undefined") {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1080px] px-5 pb-20 pt-6 min-[810px]:px-10 min-[810px]:pb-28 min-[810px]:pt-10">
      {/* 1. Pure Editorial Legal Header (Directly on Canvas — Zero Nested Boxes) */}
      <header>
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[13px] font-medium text-[#71717A] dark:text-white/45"
        >
          <Link
            href="/"
            className="transition-colors hover:text-[#111111] dark:hover:text-white"
          >
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#111111] dark:text-white">Legal</span>
        </nav>

        <h1 className="mt-5 text-[34px] font-semibold leading-[1.08] tracking-[-0.04em] text-[#111111] dark:text-white min-[810px]:text-[46px]">
          {currentDoc.title}
        </h1>

        <p className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14px] text-[#71717A] dark:text-white/50">
          <span>Last updated {currentDoc.lastUpdated}</span>
          <span aria-hidden="true">·</span>
          <span>
            {LEGAL_META.operatorName} (UAE Trade License #
            {LEGAL_META.tradeLicenseNumber})
          </span>
          <span aria-hidden="true">·</span>
          <a
            href={`mailto:${LEGAL_META.contactEmail}`}
            className="text-[#00A8B0] hover:underline dark:text-[#01CCD2]"
          >
            {LEGAL_META.contactEmail}
          </a>
        </p>

        {/* Clean Stripe/Linear Underline Policy Switcher */}
        <div
          role="tablist"
          aria-label="Legal Policy Documents"
          className="mt-8 flex gap-5 overflow-x-auto border-b border-black/[0.08] [scrollbar-width:none] dark:border-white/[0.1] min-[640px]:gap-7 [&::-webkit-scrollbar]:hidden"
        >
          {TAB_ORDER.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`legal-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`legal-panel-${tab.id}`}
                onClick={() => handleTabChange(tab.id)}
                className={`relative shrink-0 cursor-pointer pb-3.5 text-[13.5px] font-medium tracking-[-0.015em] transition-colors min-[640px]:text-[14.5px] ${
                  isSelected
                    ? "text-[#111111] dark:text-white"
                    : "text-[#71717A] hover:text-[#111111] dark:text-white/50 dark:hover:text-white"
                }`}
              >
                {tab.label}
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] ${
                      isDarkTheme ? "bg-[#01CCD2]" : "bg-[#111111]"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* Mobile Minimal Collapsible Contents */}
      <div className="mt-6 border-b border-black/[0.07] pb-4 dark:border-white/[0.08] min-[960px]:hidden">
        <button
          type="button"
          onClick={() => setMobileTocOpen((prev) => !prev)}
          aria-expanded={mobileTocOpen}
          className="flex w-full cursor-pointer items-center justify-between py-1 text-left"
        >
          <span className="text-[13.5px] font-semibold text-[#111111] dark:text-white">
            On this page ({currentDoc.sections.length} sections)
          </span>
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className={`h-4 w-4 text-[#71717A] transition-transform dark:text-white/55 ${
              mobileTocOpen ? "rotate-180" : ""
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

        {mobileTocOpen && (
          <nav
            aria-label={`${currentDoc.title} table of contents`}
            className="mt-3 max-h-[300px] space-y-1 overflow-y-auto border-l border-black/[0.08] pl-3.5 dark:border-white/[0.1]"
          >
            {currentDoc.sections.map((sec) => {
              const isActive = activeSectionId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleJumpToSection(sec.id)}
                  className={`block w-full cursor-pointer py-1.5 text-left text-[13.5px] leading-[1.4] transition-colors ${
                    isActive
                      ? "font-medium text-[#00A8B0] dark:text-[#01CCD2]"
                      : "text-[#52525B] hover:text-[#111111] dark:text-white/55 dark:hover:text-white"
                  }`}
                >
                  <span className="mr-1.5 tabular-nums opacity-60">
                    {sec.number}.
                  </span>
                  {sec.title}
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {/* 2. Calm 2-Column Reading Workspace (Borderless Sticky TOC + 68ch Editorial Prose) */}
      <div className="mt-10 grid grid-cols-1 items-start gap-12 min-[960px]:mt-12 min-[960px]:grid-cols-[235px_1fr] min-[960px]:gap-16">
        {/* Desktop Borderless Sticky TOC Rail */}
        <aside className="hidden min-[960px]:sticky min-[960px]:top-28 min-[960px]:block">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#8E8E93] dark:text-white/40">
            On this page
          </p>

          <nav
            aria-label={`${currentDoc.title} table of contents`}
            className="mt-4 max-h-[calc(100vh-11rem)] overflow-y-auto border-l border-black/[0.08] [scrollbar-width:none] dark:border-white/[0.1] [&::-webkit-scrollbar]:hidden"
          >
            {currentDoc.sections.map((sec) => {
              const isActive = activeSectionId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleJumpToSection(sec.id)}
                  className={`-ml-px block w-full cursor-pointer border-l-2 py-1.5 pl-4 pr-2 text-left text-[13px] leading-[1.45] transition-colors ${
                    isActive
                      ? "border-[#00C2CB] font-medium text-[#111111] dark:text-white"
                      : "border-transparent text-[#71717A] hover:border-black/20 hover:text-[#111111] dark:text-white/45 dark:hover:border-white/25 dark:hover:text-white/85"
                  }`}
                >
                  <span className="mr-1.5 tabular-nums opacity-65">
                    {sec.number}.
                  </span>
                  {sec.title}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Pure Editorial Legal Prose (Optimal 68ch Measure — Zero Card Clutter) */}
        <article
          role="tabpanel"
          id={`legal-panel-${activeTab}`}
          aria-labelledby={`legal-tab-${activeTab}`}
          className="max-w-[68ch]"
        >
          {/* Lead Intro Paragraphs */}
          {currentDoc.introParagraphs.length > 0 && (
            <div className="space-y-4 pb-9 text-[15.5px] leading-[1.78] text-[#3F3F46] dark:text-white/75 min-[810px]:text-[16px]">
              {currentDoc.introParagraphs.map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
            </div>
          )}

          {/* Verbatim Clauses Directly on Canvas */}
          <div className="divide-y divide-black/[0.07] border-t border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08]">
            {currentDoc.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 py-9 first:pt-9"
              >
                <h2 className="text-[20px] font-semibold leading-[1.3] tracking-[-0.025em] text-[#111111] dark:text-white min-[810px]:text-[22px]">
                  <span className="mr-2 font-medium tabular-nums text-[#8E8E93] dark:text-white/40">
                    {section.number}.
                  </span>
                  {section.title}
                </h2>

                <div className="mt-4 space-y-4">
                  {section.blocks.map((block, bIdx) => {
                    if (block.type === "subheading" && block.text) {
                      return (
                        <h3
                          key={bIdx}
                          className="pt-2 text-[15.5px] font-semibold tracking-[-0.015em] text-[#111111] dark:text-white"
                        >
                          {block.text}
                        </h3>
                      );
                    }

                    if (block.type === "list" && block.items) {
                      return (
                        <ul
                          key={bIdx}
                          className="list-disc space-y-2 pl-5 text-[15px] leading-[1.72] text-[#52525B] marker:text-[#A1A1AA] dark:text-white/70 dark:marker:text-white/35"
                        >
                          {block.items.map((item, iIdx) => (
                            <li key={iIdx} className="pl-1">
                              {item}
                            </li>
                          ))}
                        </ul>
                      );
                    }

                    return (
                      <p
                        key={bIdx}
                        className="text-[15px] leading-[1.78] text-[#52525B] dark:text-white/70 min-[810px]:text-[15.5px]"
                      >
                        {block.text}
                      </p>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          {/* Quiet Editorial Legal Footer & Policy Switch Links */}
          <footer className="mt-4 flex flex-col justify-between gap-5 border-t border-black/[0.08] pt-8 dark:border-white/[0.1] min-[640px]:flex-row min-[640px]:items-center">
            <div className="text-[13.5px] leading-[1.6] text-[#71717A] dark:text-white/50">
              <p>
                {LEGAL_META.operatorName} · {LEGAL_META.registeredOffice}
              </p>
              <p>
                Questions?{" "}
                <a
                  href={`mailto:${LEGAL_META.contactEmail}`}
                  className="font-medium text-[#00A8B0] hover:underline dark:text-[#01CCD2]"
                >
                  {LEGAL_META.contactEmail}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-[13.5px] font-medium">
              {TAB_ORDER.filter((t) => t.id !== activeTab).map((other) => (
                <button
                  key={other.id}
                  type="button"
                  onClick={() => {
                    handleTabChange(other.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="cursor-pointer text-[#111111] transition-colors hover:text-[#00A8B0] dark:text-white dark:hover:text-[#01CCD2]"
                >
                  {other.label} &rarr;
                </button>
              ))}
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
}
