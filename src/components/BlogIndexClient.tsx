"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  BLOG_HEADER,
  MORE_BLOG_CATALOG,
  PEOPLE_ALSO_ASK_TABS,
  type BlogFaq,
  type BlogFilterCategory,
} from "@/data/blog";
import { SmoothReveal } from "./SmoothReveal";

const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 420,
  damping: 36,
  mass: 0.85,
};

const CARD_SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 30,
};

function isValidFilterCategory(value: string | null): value is BlogFilterCategory {
  if (!value) return false;
  return (BLOG_CATEGORIES as readonly string[]).includes(value);
}

interface ArticleFaqAccordionProps {
  faqs: BlogFaq[];
  heading?: string;
}

export function ArticleFaqAccordion({
  faqs,
  heading = "Frequently Asked Questions",
}: ArticleFaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (faqs.length === 0) return null;

  return (
    <section
      aria-label={heading}
      className="mt-14 border-t border-black/[0.06] pt-12"
    >
      <div className="mb-7 flex flex-col gap-2">
        <p className="text-[12px] font-semibold tracking-[0.08em] text-[#0888FF] uppercase">
          Quick Answers
        </p>
        <h2 className="text-[26px] font-semibold leading-[1.18] tracking-[-0.035em] text-[#111111] min-[810px]:text-[30px]">
          {heading}
        </h2>
      </div>

      <div className="flex flex-col gap-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={faq.question}
              className={`overflow-hidden rounded-[20px] border transition-colors duration-200 ${
                isOpen
                  ? "border-black/[0.06] bg-white shadow-[0_8px_28px_rgba(0,0,0,0.04)]"
                  : "border-black/[0.04] bg-white/70 hover:bg-white"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="text-[16px] font-semibold leading-[1.35] tracking-[-0.025em] text-[#111111]">
                  {faq.question}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={SPRING_SNAPPY}
                  aria-hidden="true"
                  className={`flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full transition-colors ${
                    isOpen
                      ? "bg-[#0888FF] text-white"
                      : "bg-black/[0.05] text-[#111111]"
                  }`}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8 3.25V12.75M3.25 8H12.75"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={SPRING_SNAPPY}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 pt-0 text-[15px] font-normal leading-[1.68] tracking-[-0.01em] text-[#6E6E73]">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function BlogIndexClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<BlogFilterCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllArchive, setShowAllArchive] = useState(false);

  // INKVORA-inspired 6-tab People Also Ask state
  const [activePaaTabId, setActivePaaTabId] = useState<string>(
    PEOPLE_ALSO_ASK_TABS[0].id
  );
  const [openPaaId, setOpenPaaId] = useState<string | null>(
    PEOPLE_ALSO_ASK_TABS[0].items[0]?.id ?? null
  );

  // Sync optional ?category= query parameter cleanly on the client without useSearchParams
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get("category");
      if (isValidFilterCategory(cat)) {
        setSelectedCategory(cat);
      }
    };
    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const handleSelectCategory = (category: BlogFilterCategory) => {
    setSelectedCategory(category);
    setShowAllArchive(false);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (category === "All") {
        url.searchParams.delete("category");
      } else {
        url.searchParams.set("category", category);
      }
      window.history.replaceState({}, "", url.toString());
    }
  };

  const featuredArticle = BLOG_ARTICLES[0];
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isDefaultAllView = selectedCategory === "All" && normalizedQuery === "";

  // Category counts across all 10 full guides
  const categoryCounts = useMemo(() => {
    const counts: Record<BlogFilterCategory, number> = {
      All: BLOG_ARTICLES.length,
      "Trending Now": 0,
      "Market Insights": 0,
      "Investment Guides": 0,
    };
    for (const article of BLOG_ARTICLES) {
      counts[article.category] += 1;
    }
    return counts;
  }, []);

  // Filtered full guides
  const filteredArticles = useMemo(() => {
    return BLOG_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      const haystack = `${article.title} ${article.summary} ${article.category} ${article.sections
        .map((s) => s.heading)
        .join(" ")}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [selectedCategory, normalizedQuery]);

  // Avoid duplicating featured hero card in default "All" view (1 Featured + 9 Grid = balanced 3x3)
  const gridArticles = useMemo(() => {
    if (isDefaultAllView) {
      return filteredArticles.filter(
        (article) => article.slug !== featuredArticle.slug
      );
    }
    return filteredArticles;
  }, [filteredArticles, isDefaultAllView, featuredArticle.slug]);

  // Filtered archive catalog (remaining 26 real titles)
  const filteredArchive = useMemo(() => {
    return MORE_BLOG_CATALOG.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      const haystack =
        `${item.title} ${item.summary} ${item.category}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [selectedCategory, normalizedQuery]);

  const visibleArchive =
    showAllArchive || normalizedQuery !== ""
      ? filteredArchive
      : filteredArchive.slice(0, 6);

  const activePaaTab =
    PEOPLE_ALSO_ASK_TABS.find((tab) => tab.id === activePaaTabId) ??
    PEOPLE_ALSO_ASK_TABS[0];

  const handlePaaTabChange = (tabId: string) => {
    setActivePaaTabId(tabId);
    const nextTab = PEOPLE_ALSO_ASK_TABS.find((tab) => tab.id === tabId);
    setOpenPaaId(nextTab?.items[0]?.id ?? null);
  };

  const resetFilters = () => {
    handleSelectCategory("All");
    setSearchQuery("");
  };

  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 pb-12 pt-6 min-[810px]:px-10 min-[810px]:pt-10">
      {/* Editorial Header */}
      <SmoothReveal className="mx-auto max-w-[820px] text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#0888FF]/15 bg-[#F5FAFF] px-4 py-1.5 text-[12px] font-semibold tracking-[0.06em] text-[#0888FF] uppercase">
          <span
            aria-hidden="true"
            className="h-[6px] w-[6px] rounded-full bg-[#0888FF]"
          />
          {BLOG_HEADER.badge}
        </span>

        <h1 className="mt-5 text-[36px] font-semibold leading-[1.08] tracking-[-0.045em] text-[#111111] min-[810px]:text-[52px]">
          UAE Real Estate Investment Insights &amp; Market Trends
        </h1>

        <p className="mx-auto mt-5 max-w-[680px] text-[16px] font-normal leading-[1.65] tracking-[-0.015em] text-[#6E6E73] min-[810px]:text-[17px]">
          {BLOG_HEADER.description[0]}
        </p>
      </SmoothReveal>

      {/* Reflect-Inspired Split Featured Story Hero Card */}
      <SmoothReveal delay={0.06} className="mt-12">
        <article className="group overflow-hidden rounded-[28px] border border-black/[0.05] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.035)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(6,17,60,0.075)]">
          <div className="grid grid-cols-1 min-[960px]:grid-cols-[1.12fr_0.88fr]">
            {/* Left: Large Rounded Photography */}
            <Link
              href={`/blog/${featuredArticle.slug}`}
              className="relative block min-h-[260px] overflow-hidden bg-[#F2F4F7] min-[960px]:min-h-[430px]"
            >
              <Image
                src={featuredArticle.coverSrc}
                alt={featuredArticle.coverAlt}
                width={featuredArticle.coverWidth}
                height={featuredArticle.coverHeight}
                priority
                sizes="(min-width: 960px) 620px, 100vw"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
              />
              <div className="absolute left-5 top-5 flex items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-white/40 bg-white/90 px-3.5 py-1 text-[12px] font-semibold tracking-[-0.01em] text-[#111111] backdrop-blur-md">
                  Featured Story
                </span>
                <span className="inline-flex items-center rounded-full border border-white/25 bg-black/45 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-md">
                  {featuredArticle.readTime}
                </span>
              </div>
              <p className="absolute bottom-5 left-5 right-5 hidden text-[13px] font-medium leading-[1.45] text-white/90 min-[640px]:block">
                {BLOG_HEADER.imageDescription}
              </p>
            </Link>

            {/* Right: Editorial Featured Content */}
            <div className="flex flex-col justify-between p-7 min-[810px]:p-10">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center rounded-full bg-[#F5FAFF] px-3 py-1 text-[12px] font-semibold tracking-[-0.01em] text-[#0888FF]">
                    {featuredArticle.category}
                  </span>
                  <span className="text-[13px] font-medium text-[#6E6E73]">
                    <time dateTime={featuredArticle.publishedIso}>
                      {featuredArticle.publishedAt}
                    </time>
                  </span>
                </div>

                <Link href={`/blog/${featuredArticle.slug}`}>
                  <h2 className="mt-4 text-[25px] font-semibold leading-[1.18] tracking-[-0.04em] text-[#111111] transition-colors duration-200 group-hover:text-[#0888FF] min-[810px]:text-[30px]">
                    {featuredArticle.title}
                  </h2>
                </Link>

                <p className="mt-4 text-[15px] font-normal leading-[1.68] tracking-[-0.01em] text-[#6E6E73]">
                  {featuredArticle.summary}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06] pt-6">
                <div className="flex items-center gap-3 text-[13px] font-medium text-[#6E6E73]">
                  <span>{featuredArticle.readTime}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{featuredArticle.faqs.length} FAQs answered</span>
                </div>

                <Link
                  href={`/blog/${featuredArticle.slug}`}
                  className="inline-flex h-[44px] items-center gap-2 rounded-full bg-[#0888FF] px-6 text-[14px] font-semibold tracking-[-0.02em] text-white transition-all hover:bg-[#0075E3] active:scale-[0.98]"
                >
                  <span>Read Article</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </article>
      </SmoothReveal>

      {/* Veyora-Inspired Category Filter Pills + Live Search Toolbar */}
      <div className="mt-12 flex flex-col gap-4 rounded-[24px] border border-black/[0.05] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.03)] min-[960px]:flex-row min-[960px]:items-center min-[960px]:justify-between min-[960px]:px-5 min-[960px]:py-4">
        {/* Category Pills */}
        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {BLOG_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(category)}
                className={`relative rounded-full px-4 py-2 text-[13px] font-semibold tracking-[-0.015em] transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-[#48484A] hover:bg-black/[0.04] hover:text-[#111111]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="blog-category-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-[#111111]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{category}</span>
                  <span
                    className={`text-[11px] ${
                      isActive ? "text-white/75" : "text-[#8E8E93]"
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Search Input */}
        <div className="relative w-full min-[960px]:w-[320px]">
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="none"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8E8E93]"
          >
            <path
              d="M9.16667 15.8333C12.8486 15.8333 15.8333 12.8486 15.8333 9.16667C15.8333 5.48477 12.8486 2.5 9.16667 2.5C5.48477 2.5 2.5 5.48477 2.5 9.16667C2.5 12.8486 5.48477 15.8333 9.16667 15.8333Z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M17.5 17.5L13.875 13.875"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search ROI, Golden Visa, escrow, agents..."
            aria-label="Search Duseat blog articles"
            className="h-[42px] w-full rounded-full border border-black/[0.08] bg-[#FCFCFC] pl-10 pr-9 text-[14px] font-medium text-[#111111] placeholder:text-[#8E8E93] focus:border-[#0888FF] focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 flex h-[22px] w-[22px] -translate-y-1/2 items-center justify-center rounded-full bg-black/[0.06] text-[12px] text-[#48484A] hover:bg-black/[0.12]"
            >
              &times;
            </button>
          )}
        </div>
      </div>

      {/* Section Status Row */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[22px] font-semibold tracking-[-0.035em] text-[#111111]">
          {isDefaultAllView
            ? "Latest Editorial Guides"
            : selectedCategory === "All"
              ? `Search Results (${filteredArticles.length})`
              : `${selectedCategory} (${filteredArticles.length})`}
        </h2>
        <p className="text-[13px] font-medium text-[#6E6E73]">
          {isDefaultAllView
            ? `Showing all ${BLOG_ARTICLES.length} full guides & ${MORE_BLOG_CATALOG.length} archive topics`
            : `${filteredArticles.length} full guide${filteredArticles.length === 1 ? "" : "s"} & ${filteredArchive.length} archive topic${filteredArchive.length === 1 ? "" : "s"}`}
        </p>
      </div>

      {/* 3-Column Smooth Animated Editorial Grid */}
      {gridArticles.length > 0 ? (
        <motion.div
          layout
          className="mt-6 grid grid-cols-1 gap-6 min-[760px]:grid-cols-2 min-[1060px]:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {gridArticles.map((article) => (
              <motion.article
                key={article.slug}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -5 }}
                transition={CARD_SPRING}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-black/[0.05] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.035)] transition-shadow duration-300 hover:shadow-[0_18px_44px_rgba(6,17,60,0.08)]"
              >
                <Link
                  href={`/blog/${article.slug}`}
                  className="flex h-full flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2F4F7]">
                    <Image
                      src={article.coverSrc}
                      alt={article.coverAlt}
                      width={article.coverWidth}
                      height={article.coverHeight}
                      sizes="(min-width: 1060px) 360px, (min-width: 760px) 48vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-white/50 bg-white/88 px-3 py-1 text-[12px] font-semibold tracking-[-0.01em] text-[#111111] backdrop-blur-md">
                      {article.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-[12px] font-medium text-[#6E6E73]">
                      <time dateTime={article.publishedIso}>
                        {article.publishedAt}
                      </time>
                      <span aria-hidden="true">&middot;</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="mt-3 line-clamp-2 text-[19px] font-semibold leading-[1.28] tracking-[-0.03em] text-[#111111] transition-colors duration-200 group-hover:text-[#0888FF]">
                      {article.title}
                    </h3>

                    <p className="mt-2.5 line-clamp-3 text-[14px] font-normal leading-[1.6] tracking-[-0.01em] text-[#6E6E73]">
                      {article.summary}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-5">
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0888FF]">
                        <span>Read Article</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        >
                          &rarr;
                        </span>
                      </span>
                      {article.faqs.length > 0 && (
                        <span className="rounded-full bg-[#F5FAFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0888FF]">
                          {article.faqs.length} FAQs
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="mt-6 rounded-[24px] border border-black/[0.05] bg-white px-6 py-12 text-center shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
          <p className="text-[17px] font-semibold tracking-[-0.02em] text-[#111111]">
            No full guides matched &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="mt-2 text-[14px] text-[#6E6E73]">
            Try searching for Dubai ROI, Golden Visa, RERA agents, Egypt, or
            escrow accounts.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex h-[40px] items-center justify-center rounded-full bg-[#111111] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#0888FF]"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Compact "More from the Duseat Archive" Topic Index (26 Additional Real Titles) */}
      {filteredArchive.length > 0 && (
        <section
          aria-label="More from the Duseat Archive"
          className="mt-20 border-t border-black/[0.06] pt-14"
        >
          <div className="flex flex-col items-start justify-between gap-4 min-[810px]:flex-row min-[810px]:items-end">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.08em] text-[#0888FF] uppercase">
                Complete Topic Index
              </p>
              <h2 className="mt-2 text-[28px] font-semibold leading-[1.15] tracking-[-0.04em] text-[#111111] min-[810px]:text-[34px]">
                More from the Duseat Archive
              </h2>
              <p className="mt-2 max-w-[600px] text-[15px] leading-[1.6] text-[#6E6E73]">
                Browse all {filteredArchive.length} regional investor briefs
                covering Pakistan, the UK, Europe, North America, Africa, China,
                and UAE agent strategies.
              </p>
            </div>

            {filteredArchive.length > 6 && normalizedQuery === "" && (
              <button
                type="button"
                onClick={() => setShowAllArchive((prev) => !prev)}
                className="inline-flex h-[42px] shrink-0 items-center gap-2 rounded-full border border-black/[0.08] bg-white px-5 text-[13px] font-semibold text-[#111111] transition-colors hover:border-[#0888FF]/30 hover:text-[#0888FF]"
              >
                {showAllArchive
                  ? "Show compact view"
                  : `Browse all ${filteredArchive.length} archive topics`}
              </button>
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 min-[810px]:grid-cols-2 min-[1100px]:grid-cols-3">
            {visibleArchive.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="group flex flex-col justify-between rounded-[20px] border border-black/[0.05] bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.025)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0888FF]/25 hover:shadow-[0_12px_30px_rgba(6,17,60,0.06)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-[#F5FAFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0888FF]">
                      {item.category}
                    </span>
                    <span className="text-[12px] font-medium text-[#8E8E93]">
                      {item.publishedAt} &middot; {item.readTime}
                    </span>
                  </div>

                  <h3 className="mt-3 line-clamp-2 text-[16px] font-semibold leading-[1.32] tracking-[-0.025em] text-[#111111] transition-colors group-hover:text-[#0888FF]">
                    {item.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-[13px] leading-[1.58] text-[#6E6E73]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-[12px] font-semibold text-[#0888FF]">
                  <span>{item.ctaLabel}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {!showAllArchive &&
            filteredArchive.length > 6 &&
            normalizedQuery === "" && (
              <div className="mt-7 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllArchive(true)}
                  className="inline-flex h-[44px] items-center gap-2 rounded-full border border-black/[0.08] bg-white px-6 text-[14px] font-semibold text-[#111111] shadow-[0_4px_16px_rgba(0,0,0,0.03)] transition-all hover:border-[#0888FF]/30 hover:text-[#0888FF]"
                >
                  <span>
                    View remaining {filteredArchive.length - 6} archive topics
                  </span>
                  <span aria-hidden="true">&darr;</span>
                </button>
              </div>
            )}
        </section>
      )}

      {/* INKVORA-Inspired Interactive 6-Tab "People Also Ask" Q&A Panel */}
      <section
        id="people-also-ask"
        aria-label="People Also Ask"
        className="mt-20 rounded-[28px] border border-black/[0.05] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.035)] min-[810px]:p-10"
      >
        <div className="flex flex-col justify-between gap-4 min-[900px]:flex-row min-[900px]:items-end">
          <div className="max-w-[580px]">
            <p className="text-[12px] font-semibold tracking-[0.08em] text-[#0888FF] uppercase">
              People Also Ask
            </p>
            <h2 className="mt-2 text-[28px] font-semibold leading-[1.15] tracking-[-0.04em] text-[#111111] min-[810px]:text-[36px]">
              Clear answers on Duseat &amp; Dubai property investing
            </h2>
          </div>
          <p className="max-w-[340px] text-[14px] leading-[1.6] text-[#6E6E73]">
            Explore 16 real investor and agent questions across 6 topics — from
            calm in-app offers to RERA verification.
          </p>
        </div>

        {/* 6 Interactive Topic Tabs */}
        <div
          role="tablist"
          aria-label="People Also Ask Topics"
          className="mt-8 flex flex-wrap gap-2 border-b border-black/[0.06] pb-6"
        >
          {PEOPLE_ALSO_ASK_TABS.map((tab) => {
            const isActive = tab.id === activePaaTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handlePaaTabChange(tab.id)}
                className={`relative rounded-full px-4 py-2 text-[13px] font-semibold tracking-[-0.015em] transition-colors ${
                  isActive
                    ? "text-white"
                    : "bg-[#FCFCFC] text-[#48484A] ring-1 ring-black/[0.06] hover:bg-[#F5FAFF] hover:text-[#0888FF]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="paa-active-tab"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-[#0888FF]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11px] ${
                      isActive ? "text-white/80" : "text-[#8E8E93]"
                    }`}
                  >
                    {tab.items.length}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Q&A Accordion */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePaaTab.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-col gap-3"
          >
            {activePaaTab.items.map((qa) => {
              const isOpen = openPaaId === qa.id;
              return (
                <div
                  key={qa.id}
                  className={`overflow-hidden rounded-[20px] border transition-colors duration-200 ${
                    isOpen
                      ? "border-[#0888FF]/20 bg-[#F5FAFF]/55"
                      : "border-black/[0.05] bg-[#FCFCFC] hover:bg-black/[0.02]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenPaaId(isOpen ? null : qa.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-[16px] font-semibold leading-[1.35] tracking-[-0.025em] text-[#111111]">
                      {qa.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                      className={`flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? "bg-[#0888FF] text-white"
                          : "bg-black/[0.06] text-[#111111]"
                      }`}
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M8 3.25V12.75M3.25 8H12.75"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </svg>
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={SPRING_SNAPPY}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 pt-0 text-[15px] font-normal leading-[1.68] tracking-[-0.01em] text-[#48484A]">
                          {qa.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
