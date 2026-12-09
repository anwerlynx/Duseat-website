"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  type BlogFaq,
} from "@/data/blog";
import { SmoothReveal } from "./SmoothReveal";

const CARD_SPRING = {
  type: "spring" as const,
  stiffness: 360,
  damping: 34,
  mass: 0.9,
};

const ACCORDION_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 38,
  mass: 0.85,
};

export function ArticleFaqAccordion({ faqs }: { faqs: BlogFaq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs.length) return null;

  return (
    <div className="divide-y divide-black/[0.07] border-y border-black/[0.07]">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="text-[16px] font-medium leading-[1.4] tracking-[-0.02em] text-[#1A1A1A] min-[810px]:text-[17px]">
                {faq.question}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={ACCORDION_SPRING}
                aria-hidden="true"
                className="flex h-[24px] w-[24px] shrink-0 items-center justify-center text-[#787878]"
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
                  <p className="pb-5 text-[15px] font-normal leading-[1.6] tracking-[-0.015em] text-[#605F5F]">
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
    <div className="mx-auto flex w-full max-w-[1220px] flex-col items-center px-5 pb-16 pt-12 min-[810px]:px-10 min-[810px]:pt-16">
      {/* Lunera Exact Blog Page Header (Floating Pill + 64px Centered H1 + Clean 2-Line Subtitle) */}
      <SmoothReveal className="flex flex-col items-center text-center">
        <span className="inline-flex items-center justify-center rounded-[40px] bg-white px-[12px] py-[6px] text-[13px] font-medium leading-[1.35] tracking-[-0.01em] text-[#595959] shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
          Blog
        </span>

        <h1 className="mt-5 max-w-[640px] text-[40px] font-medium leading-[1.1] tracking-[-0.04em] text-[#1A1A1A] min-[810px]:text-[56px] min-[1100px]:text-[64px]">
          Insights to help
          <br />
          you invest smarter.
        </h1>

        <p className="mt-5 max-w-[460px] text-[15px] font-normal leading-[1.5] tracking-[-0.02em] text-[#605F5F] min-[810px]:text-[16px]">
          Tips, guides, and UAE real estate breakdowns for global investors who
          want to invest with clarity.
        </p>
      </SmoothReveal>

      {/* Clean Veyora-Style Minimal Category Pills (Zero Counts, Zero Bar Clutter) */}
      <div
        role="tablist"
        aria-label="Filter articles by category"
        className="mt-10 flex flex-wrap items-center justify-center gap-2"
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
              className={`rounded-[10px] px-4 py-2 text-[14px] font-medium tracking-[-0.02em] transition-colors duration-150 ${
                isActive
                  ? "bg-[#1A1A1A] text-white"
                  : "bg-white text-[#605F5F] ring-1 ring-black/[0.06] hover:text-[#1A1A1A]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Lunera Exact 3-Column Clean Editorial Grid (1140px max, gap-x 16px, gap-y 40px, 369x398px cards) */}
      <div className="mt-12 grid w-full max-w-[1140px] grid-cols-1 gap-x-[16px] gap-y-[40px] min-[760px]:grid-cols-2 min-[1040px]:grid-cols-3">
        {filteredArticles.map((article, index) => (
          <motion.div
            key={article.slug}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: Math.min(index * 0.04, 0.24),
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -4, transition: CARD_SPRING }}
            className="h-full"
          >
            <Link
              href={`/blog/${article.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-black/[0.04] bg-[#FAFAFA] p-[8px] transition-shadow duration-300 hover:shadow-[0_14px_36px_rgba(0,0,0,0.06)]"
            >
              {/* Clean 230px Rounded-[20px] Unobstructed Photo */}
              <div className="relative h-[230px] w-full overflow-hidden rounded-[20px] bg-[#EFEFEF]">
                <Image
                  src={article.coverSrc}
                  alt={article.coverAlt}
                  width={article.coverWidth}
                  height={article.coverHeight}
                  priority={index < 3}
                  sizes="(min-width: 1040px) 353px, (min-width: 760px) 46vw, 94vw"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Clean 2-Line Title + 2-Line Excerpt Only */}
              <div className="flex flex-1 flex-col gap-2 px-[16px] pb-[20px] pt-[20px]">
                <h2 className="line-clamp-2 text-[20px] font-medium leading-[1.28] tracking-[-0.03em] text-[#1A1A1A] transition-colors group-hover:text-black">
                  {article.title}
                </h2>
                <p className="line-clamp-2 text-[16px] font-normal leading-[1.4] tracking-[-0.02em] text-[#605F5F]">
                  {article.summary}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
