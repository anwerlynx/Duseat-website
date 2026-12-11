"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  type BlogArticle,
  type BlogFaq,
} from "@/data/blog";
import { SmoothReveal } from "./SmoothReveal";
import { useTheme } from "./ThemeProvider";

const ACCORDION_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 38,
  mass: 0.85,
};

/**
 * Kendi-faithful modern editorial article card adapted to Duseat's Light/Dark design system:
 * - Clean white (#FFFFFF) / carbon (#121215) surface with 10px radius & overflow clip
 * - 1.71 cover image with smooth 105% hover zoom
 * - Overlaid top-left category pill with Kendi vertical flip-text micro-interaction
 * - Circular Duseat Research avatar + dot separator + published date
 * - Crisp 18px 2-line title + 14.5px 2-line excerpt
 */
export function KendiArticleCard({
  article,
  priority = false,
}: {
  article: BlogArticle;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className="smooth-corner group flex h-full flex-col overflow-hidden rounded-[18px] border border-black/[0.06] bg-white transition-colors duration-200 hover:border-[#00C2CB]/45 dark:border-white/[0.08] dark:bg-[#121215] dark:hover:border-[#00C2CB]/40"
    >
      {/* 1.71 Aspect Cover with 105% Smooth Hover Zoom & Overlaid Category Pill */}
      <div className="relative aspect-[1.71/1] w-full overflow-hidden bg-[#ECECEE] dark:bg-[#1A1A20]">
        <Image
          src={article.coverSrc}
          alt={article.coverAlt}
          width={article.coverWidth}
          height={article.coverHeight}
          priority={priority}
          sizes="(min-width: 1080px) 390px, (min-width: 760px) 47vw, 94vw"
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />

        {/* Overlaid Top-Left Category Pill with Vertical Flip Text */}
        <span className="smooth-corner absolute left-3 top-3 inline-flex items-center overflow-hidden rounded-[10px] bg-white/95 px-2.5 py-1.5 text-[12.5px] font-medium leading-none tracking-[-0.02em] text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.08)] dark:bg-[#09090B]/90 dark:text-white">
          <span className="relative block h-[15px] overflow-hidden leading-[15px]">
            <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
              {article.category}
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-full block text-[#006B73] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full dark:text-[#01CCD2]"
            >
              {article.category}
            </span>
          </span>
        </span>
      </div>

      {/* Card Body (20px Padding, 10px Rhythm) */}
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        {/* Author Avatar + Name + Dot + Date */}
        <div className="flex items-center gap-2 text-[13px] font-medium tracking-[-0.015em] text-[#5E6470] dark:text-white/55">
          <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-black/[0.06] bg-[#F5F5F7] dark:border-white/[0.1] dark:bg-[#1A1A20]">
            <Image
              src="/svg/logo-duseat-mark.svg"
              alt=""
              width={15}
              height={15}
              unoptimized
              className="h-[15px] w-[15px] object-contain"
            />
          </span>
          <span className="truncate text-[#27272A] dark:text-white/80">
            Duseat Research
          </span>
          <span
            aria-hidden="true"
            className="h-[4px] w-[4px] shrink-0 rounded-full bg-black/25 dark:bg-white/30"
          />
          <time className="shrink-0">on {article.publishedAt}</time>
        </div>

        {/* 18px Tight-Tracked 2-Line Title */}
        <h2 className="line-clamp-2 text-[18px] font-semibold leading-[1.24] tracking-[-0.03em] text-[#111111] transition-colors group-hover:text-[#00A8B0] dark:text-white dark:group-hover:text-[#01CCD2]">
          {article.title}
        </h2>

        {/* 14.5px 2-Line Excerpt */}
        <p className="line-clamp-2 text-[14.5px] font-normal leading-[1.45] tracking-[-0.015em] text-[#52525B] dark:text-white/60">
          {article.summary}
        </p>
      </div>
    </Link>
  );
}

export function ArticleFaqAccordion({ faqs }: { faqs: BlogFaq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs.length) return null;

  return (
    <div className="divide-y divide-black/[0.07] border-y border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08]">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
            >
              <span className="text-[16px] font-semibold leading-[1.38] tracking-[-0.02em] text-[#111111] dark:text-white min-[810px]:text-[17px]">
                {faq.question}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={ACCORDION_SPRING}
                aria-hidden="true"
                className="flex h-[24px] w-[24px] shrink-0 items-center justify-center text-[#71717A] dark:text-white/55"
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 3.25V12.75M3.25 8H12.75"
                    stroke="currentColor"
                    strokeWidth="1.6"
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
                  transition={ACCORDION_SPRING}
                  className="overflow-hidden"
                >
                  <p className="pb-5 text-[15px] font-normal leading-[1.65] tracking-[-0.015em] text-[#52525B] dark:text-white/65">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function BlogIndexClient() {
  const { isDarkTheme } = useTheme();
  const [activeCategory, setActiveCategory] = useState<string>("All");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat && (BLOG_CATEGORIES as readonly string[]).includes(cat)) {
      setActiveCategory(cat);
    }
  }, []);

  const filteredArticles = useMemo(() => {
    if (activeCategory === "All") return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter((a) => a.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 pb-20 pt-6 min-[810px]:px-10 min-[810px]:pt-10">
      {/* Kendi-Exact Left-Aligned Breadcrumb + 42px Editorial Header + Inline Category Filter */}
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
          <span className="text-[#111111] dark:text-white">Articles</span>
        </nav>

        <div className="mt-5 flex flex-col justify-between gap-6 border-b border-black/[0.08] pb-7 dark:border-white/[0.08] min-[900px]:flex-row min-[900px]:items-end">
          <div>
            <h1 className="text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[42px]">
              Read our latest articles
            </h1>
            <p className="mt-2.5 max-w-[520px] text-[15.5px] font-normal leading-[1.5] tracking-[-0.015em] text-[#52525B] dark:text-white/60">
              UAE real estate market analysis, off-plan ROI breakdowns, and
              cross-border investor guides from Duseat Research.
            </p>
          </div>

          {/* Unified Smooth-Corner Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter articles by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {BLOG_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`smooth-corner relative cursor-pointer rounded-[12px] px-3.5 py-2 text-[13.5px] font-medium tracking-[-0.015em] transition-colors ${
                    isActive
                      ? isDarkTheme
                        ? "text-[#030A36]"
                        : "text-white"
                      : isDarkTheme
                        ? "text-white/60 hover:bg-[#1C1C22] hover:text-white"
                        : "text-[#52525B] hover:bg-black/[0.04] hover:text-[#030A36]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="kendiBlogTab"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 36,
                      }}
                      className={`smooth-corner absolute inset-0 rounded-[12px] ${
                        isDarkTheme ? "bg-[#00C2CB]" : "bg-[#030A36]"
                      }`}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>
      </SmoothReveal>

      {/* Kendi-Exact 3-Column Uniform Editorial Grid (tight 12px gap, crisp 12px cards) */}
      <motion.div
        layout
        className="mt-8 grid grid-cols-1 gap-[12px] min-[720px]:grid-cols-2 min-[1060px]:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredArticles.map((article, index) => (
            <motion.div
              key={article.slug}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{
                duration: 0.35,
                delay: Math.min(index * 0.03, 0.18),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="h-full"
            >
              <KendiArticleCard article={article} priority={index < 3} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
