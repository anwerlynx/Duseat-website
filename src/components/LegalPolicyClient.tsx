"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  LEGAL_META,
  LEGAL_POLICIES,
  type LegalTabId,
} from "@/data/guides-and-company";

const TAB_ORDER: { id: LegalTabId; label: string; countLabel: string }[] = [
  {
    id: "terms",
    label: "Terms & Conditions",
    countLabel: `${LEGAL_POLICIES.terms.sections.length} Clauses`,
  },
  {
    id: "privacy",
    label: "Privacy Policy",
    countLabel: `${LEGAL_POLICIES.privacy.sections.length} Clauses`,
  },
  {
    id: "cookies",
    label: "Cookie Policy",
    countLabel: `${LEGAL_POLICIES.cookies.sections.length} Clauses`,
  },
];

function resolveHashTab(hash: string): LegalTabId | null {
  const cleaned = hash.replace(/^#/, "").trim().toLowerCase();
  if (cleaned === "terms" || cleaned === "privacy" || cleaned === "cookies") {
    return cleaned;
  }
  return null;
}

export function LegalPolicyClient() {
  const [activeTab, setActiveTab] = useState<LegalTabId>("privacy");
  const [activeSectionId, setActiveSectionId] = useState<string>(
    LEGAL_POLICIES.privacy.sections[0]?.id ?? "",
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
    <div className="pb-16 min-[810px]:pb-24">
      {/* Legal Center Header */}
      <section className="relative overflow-hidden pb-10 pt-5 min-[810px]:pb-14 min-[810px]:pt-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 h-[360px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(8,136,255,0.12)_0%,rgba(10,183,249,0.05)_48%,rgba(252,252,252,0)_76%)] blur-2xl"
        />

        <div className="relative mx-auto w-full max-w-[1220px] px-5 min-[810px]:px-10">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#6E6E73]">
            <Link href="/" className="transition-colors hover:text-[#111111]">
              Home
            </Link>
            <span className="text-black/25">/</span>
            <span className="text-[#111111]">Legal Center</span>
          </div>

          {/* Header Card with Triplex Portal License 1411520 Metadata */}
          <div className="mt-6 rounded-[28px] border border-black/[0.06] bg-white/95 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.04)] backdrop-blur-xl min-[810px]:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0888FF]/[0.08] px-3.5 py-1 text-[12px] font-semibold text-[#0888FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0888FF]" />
                {LEGAL_META.operatorName} &middot; UAE Trade License #
                {LEGAL_META.tradeLicenseNumber}
              </span>
              <span className="rounded-full border border-black/[0.06] bg-[#FCFCFC] px-3 py-1 text-[12px] font-medium text-[#6E6E73]">
                Last Updated: {LEGAL_META.lastUpdated}
              </span>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-6 min-[960px]:flex-row min-[960px]:items-end">
              <div className="max-w-[680px]">
                <h1 className="text-[34px] font-semibold leading-[1.08] tracking-[-0.04em] text-[#111111] min-[810px]:text-[50px]">
                  {LEGAL_META.heroTitle}
                </h1>
                <p className="mt-3.5 text-[15px] leading-[1.65] text-[#6E6E73] min-[810px]:text-[17px]">
                  {LEGAL_META.heroSubtitle}
                </p>
              </div>

              <div className="rounded-[20px] border border-black/[0.05] bg-[#FCFCFC] px-5 py-4 text-[13px] min-[960px]:min-w-[300px]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8E8E93]">
                  Registered Operator
                </p>
                <p className="mt-1 font-semibold text-[#111111]">
                  {LEGAL_META.operatorName} (License {LEGAL_META.tradeLicenseNumber})
                </p>
                <p className="mt-0.5 text-[#6E6E73]">
                  {LEGAL_META.registeredOffice}
                </p>
                <a
                  href={`mailto:${LEGAL_META.contactEmail}`}
                  className="mt-1.5 inline-block font-semibold text-[#0888FF] hover:underline"
                >
                  {LEGAL_META.contactEmail}
                </a>
              </div>
            </div>

            {/* Interactive 3-Tab Policy Switcher */}
            <div
              role="tablist"
              aria-label="Legal Policy Documents"
              className="mt-8 grid grid-cols-1 gap-2.5 rounded-[20px] border border-black/[0.05] bg-[#F7F8FA] p-1.5 min-[640px]:grid-cols-3"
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
                    className={`flex items-center justify-between rounded-[15px] px-4 py-3 text-left transition-all ${
                      isSelected
                        ? "bg-[#0888FF] text-white shadow-[0_8px_22px_rgba(8,136,255,0.28)]"
                        : "bg-transparent text-[#3A3A40] hover:bg-white/80 hover:text-[#111111]"
                    }`}
                  >
                    <span className="text-[14px] font-semibold tracking-[-0.01em] min-[810px]:text-[15px]">
                      {tab.label}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        isSelected
                          ? "bg-white/20 text-white"
                          : "bg-black/[0.05] text-[#6E6E73]"
                      }`}
                    >
                      {tab.countLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Legal Reading Workspace (Sticky Jump Sidebar + Structured Clauses) */}
      <section className="mx-auto w-full max-w-[1220px] px-5 min-[810px]:px-10">
        {/* Mobile Collapsible Clause Jump Menu */}
        <div className="mb-5 min-[960px]:hidden">
          <button
            type="button"
            onClick={() => setMobileTocOpen((prev) => !prev)}
            className="flex w-full items-center justify-between rounded-[18px] border border-black/[0.07] bg-white px-4 py-3.5 text-left shadow-[0_4px_16px_rgba(0,0,0,0.03)]"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0888FF]">
                Jump to Section ({currentDoc.sections.length})
              </p>
              <p className="mt-0.5 text-[14px] font-semibold text-[#111111]">
                {currentDoc.title} Contents
              </p>
            </div>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className={`h-5 w-5 text-[#6E6E73] transition-transform ${
                mobileTocOpen ? "rotate-180" : ""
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

          {mobileTocOpen && (
            <div className="mt-2.5 max-h-[340px] overflow-y-auto rounded-[20px] border border-black/[0.07] bg-white p-3 shadow-[0_12px_30px_rgba(0,0,0,0.06)]">
              <div className="flex flex-col gap-1">
                {currentDoc.sections.map((sec) => {
                  const isActive = activeSectionId === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handleJumpToSection(sec.id)}
                      className={`flex items-start gap-2.5 rounded-[12px] px-3 py-2 text-left text-[13px] font-medium transition-colors ${
                        isActive
                          ? "bg-[#0888FF]/[0.1] text-[#0888FF]"
                          : "text-[#44444A] hover:bg-[#F5F7FA]"
                      }`}
                    >
                      <span className="shrink-0 font-semibold tabular-nums text-[#0888FF]">
                        {sec.number}.
                      </span>
                      <span>{sec.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 items-start gap-8 min-[960px]:grid-cols-12">
          {/* Desktop Sticky Section Jump Sidebar */}
          <aside className="hidden min-[960px]:sticky min-[960px]:top-24 min-[960px]:col-span-4 min-[960px]:block">
            <div className="max-h-[calc(100vh-7.5rem)] overflow-y-auto rounded-[24px] border border-black/[0.05] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.035)]">
              <div className="flex items-center justify-between border-b border-black/[0.05] px-2 pb-3">
                <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  On This Policy
                </span>
                <span className="rounded-full bg-[#F5F7FA] px-2.5 py-0.5 text-[11px] font-semibold text-[#55555A]">
                  {currentDoc.sections.length} sections
                </span>
              </div>

              <nav aria-label={`${currentDoc.title} table of contents`} className="mt-3 flex flex-col gap-1">
                {currentDoc.sections.map((sec) => {
                  const isActive = activeSectionId === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handleJumpToSection(sec.id)}
                      className={`flex w-full items-start gap-2.5 rounded-[12px] px-3 py-2 text-left text-[13px] leading-[1.4] transition-all ${
                        isActive
                          ? "bg-[#0888FF]/[0.09] font-semibold text-[#0888FF]"
                          : "font-medium text-[#4A4A50] hover:bg-[#F6F8FB] hover:text-[#111111]"
                      }`}
                    >
                      <span className="shrink-0 tabular-nums text-[12px] font-semibold text-[#0888FF]">
                        {sec.number}.
                      </span>
                      <span>{sec.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Main Policy Clauses Document */}
          <div
            role="tabpanel"
            id={`legal-panel-${activeTab}`}
            aria-labelledby={`legal-tab-${activeTab}`}
            className="min-[960px]:col-span-8"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[28px] border border-black/[0.05] bg-white p-6 shadow-[0_10px_36px_rgba(0,0,0,0.035)] min-[810px]:p-10"
              >
                {/* Document Title & Intro */}
                <div className="border-b border-black/[0.06] pb-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-[#0888FF]/[0.09] px-3 py-1 text-[12px] font-semibold text-[#0888FF]">
                      {currentDoc.documentLabel}
                    </span>
                    <span className="text-[12px] font-medium text-[#8E8E93]">
                      Last Updated: {currentDoc.lastUpdated}
                    </span>
                  </div>

                  <h2 className="mt-4 text-[28px] font-semibold leading-[1.15] tracking-[-0.04em] text-[#111111] min-[810px]:text-[36px]">
                    {currentDoc.title}
                  </h2>

                  {currentDoc.introParagraphs.length > 0 && (
                    <div className="mt-5 flex flex-col gap-3 rounded-[20px] border border-[#0888FF]/15 bg-[#F6FAFF] p-5">
                      {currentDoc.introParagraphs.map((para, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-[14px] leading-[1.7] text-[#3A3A40] min-[810px]:text-[15px]"
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                {/* All Verbatim Structured Clauses */}
                <div className="mt-8 flex flex-col gap-7">
                  {currentDoc.sections.map((section) => (
                    <section
                      key={section.id}
                      id={section.id}
                      className="scroll-mt-28 rounded-[22px] border border-black/[0.05] bg-[#FCFCFC] p-5 min-[810px]:p-7"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex min-w-[34px] shrink-0 items-center justify-center rounded-full bg-[#0888FF]/[0.1] px-2.5 py-1 text-[12px] font-semibold tabular-nums text-[#0888FF]">
                          {section.number}
                        </span>
                        <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#111111] min-[810px]:text-[21px]">
                          {section.title}
                        </h3>
                      </div>

                      <div className="mt-4 flex flex-col gap-3.5 pl-0 min-[640px]:pl-[46px]">
                        {section.blocks.map((block, bIdx) => {
                          if (block.type === "subheading" && block.text) {
                            return (
                              <h4
                                key={bIdx}
                                className="mt-2 text-[15px] font-semibold tracking-[-0.01em] text-[#111111]"
                              >
                                {block.text}
                              </h4>
                            );
                          }

                          if (block.type === "list" && block.items) {
                            return (
                              <ul
                                key={bIdx}
                                className="flex flex-col gap-2 rounded-[16px] border border-black/[0.04] bg-white p-4"
                              >
                                {block.items.map((item, iIdx) => (
                                  <li
                                    key={iIdx}
                                    className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[#45454B]"
                                  >
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0888FF]" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            );
                          }

                          return (
                            <p
                              key={bIdx}
                              className="text-[14px] leading-[1.75] text-[#525258] min-[810px]:text-[15px]"
                            >
                              {block.text}
                            </p>
                          );
                        })}
                      </div>
                    </section>
                  ))}
                </div>

                {/* Bottom Quick Switch Between Policies */}
                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06] pt-7">
                  <p className="text-[13px] text-[#6E6E73]">
                    Questions regarding these clauses? Contact{" "}
                    <a
                      href={`mailto:${LEGAL_META.contactEmail}`}
                      className="font-semibold text-[#0888FF] hover:underline"
                    >
                      {LEGAL_META.contactEmail}
                    </a>
                    .
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {TAB_ORDER.filter((t) => t.id !== activeTab).map((other) => (
                      <button
                        key={other.id}
                        type="button"
                        onClick={() => {
                          handleTabChange(other.id);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="rounded-full border border-black/[0.08] bg-[#FCFCFC] px-4 py-2 text-[13px] font-semibold text-[#111111] transition-colors hover:border-[#0888FF]/30 hover:bg-[#F5FAFF] hover:text-[#0888FF]"
                      >
                        Read {other.label} &rarr;
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
