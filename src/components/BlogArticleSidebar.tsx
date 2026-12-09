"use client";

import Image from "next/image";
import Link from "next/link";
import type { BlogArticle, BlogCategory } from "@/data/blog";
import { DUSEAT_LINKS } from "@/data/content";
import { useTheme } from "./ThemeProvider";

interface TopicCount {
  category: BlogCategory;
  count: number;
}

interface BlogArticleSidebarProps {
  currentCategory: BlogCategory;
  topicCounts: TopicCount[];
  spotlightArticles: BlogArticle[];
}

export function BlogArticleSidebar({
  currentCategory,
  topicCounts,
  spotlightArticles,
}: BlogArticleSidebarProps) {
  const { isDarkTheme } = useTheme();

  const cardClass = isDarkTheme
    ? "rounded-[12px] border border-white/[0.08] bg-[#121215] p-6"
    : "rounded-[12px] border border-black/[0.06] bg-white p-6";

  return (
    <div className="flex flex-col gap-4">
      {/* 1. About Duseat Card (Kendi Sidebar Slot 1) */}
      <div className={cardClass}>
        <Link href="/" className="inline-flex items-center">
          <Image
            src={
              isDarkTheme
                ? "/svg/logo-duseat-dark.svg"
                : "/svg/logo-duseat-light.svg"
            }
            alt="Duseat"
            width={112}
            height={30}
            unoptimized
            className="h-[26px] w-auto object-contain"
          />
        </Link>

        <p
          className={`mt-3.5 text-[14px] leading-[1.6] tracking-[-0.01em] ${
            isDarkTheme ? "text-white/65" : "text-[#52525B]"
          }`}
        >
          Duseat connects global property investors with RERA-verified UAE
          agents across Dubai, Abu Dhabi, Sharjah, Ajman, and RAK — structured
          proposals with zero cold calls.
        </p>

        <div className="mt-4 flex items-center gap-4 border-t border-black/[0.06] pt-4 text-[13px] font-medium dark:border-white/[0.08]">
          <Link
            href="/about"
            className="text-[#00A8B0] transition-colors hover:underline dark:text-[#01CCD2]"
          >
            About Duseat
          </Link>
          <span
            aria-hidden="true"
            className={isDarkTheme ? "text-white/20" : "text-black/20"}
          >
            &middot;
          </span>
          <Link
            href={DUSEAT_LINKS.kbInvestor}
            className={`transition-colors ${
              isDarkTheme
                ? "text-white/70 hover:text-white"
                : "text-[#52525B] hover:text-[#111111]"
            }`}
          >
            Investor Guide
          </Link>
        </div>
      </div>

      {/* 2. Explore Topics Card (Kendi Sidebar Slot 2) */}
      <div className={cardClass}>
        <h2
          className={`text-[15.5px] font-semibold tracking-[-0.025em] ${
            isDarkTheme ? "text-white" : "text-[#111111]"
          }`}
        >
          Explore Topics
        </h2>

        <div className="mt-3.5 flex flex-col gap-1.5">
          {topicCounts.map(({ category, count }) => {
            const isCurrent = category === currentCategory;
            return (
              <Link
                key={category}
                href={`/blog?category=${encodeURIComponent(category)}`}
                className={`group flex items-center justify-between rounded-[8px] px-3 py-2.5 text-[13.5px] font-medium tracking-[-0.015em] transition-colors ${
                  isCurrent
                    ? isDarkTheme
                      ? "bg-[#00C2CB]/15 text-[#01CCD2]"
                      : "bg-[#00C2CB]/12 text-[#008C94]"
                    : isDarkTheme
                      ? "bg-[#18181D] text-white/75 hover:bg-[#1F2027] hover:text-white"
                      : "bg-[#F6F6F7] text-[#27272A] hover:bg-[#ECECEF] hover:text-[#111111]"
                }`}
              >
                <span>{category}</span>
                <span className="flex items-center gap-1.5 text-[12px] tabular-nums opacity-70">
                  <span>{count}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    &rarr;
                  </span>
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-1.5 border-t border-black/[0.06] pt-3 dark:border-white/[0.08]">
          <Link
            href={DUSEAT_LINKS.developerList}
            className={`rounded-[8px] border px-3 py-2 text-center text-[12.5px] font-medium transition-colors ${
              isDarkTheme
                ? "border-white/[0.08] text-white/70 hover:border-white/20 hover:text-white"
                : "border-black/[0.07] text-[#3F3F46] hover:border-black/20 hover:text-[#111111]"
            }`}
          >
            UAE Developers
          </Link>
          <Link
            href={DUSEAT_LINKS.globalInvestor}
            className={`rounded-[8px] border px-3 py-2 text-center text-[12.5px] font-medium transition-colors ${
              isDarkTheme
                ? "border-white/[0.08] text-white/70 hover:border-white/20 hover:text-white"
                : "border-black/[0.07] text-[#3F3F46] hover:border-black/20 hover:text-[#111111]"
            }`}
          >
            Global Hub
          </Link>
        </div>
      </div>

      {/* 3. Spotlight Card (Kendi Sidebar Slot 3 — 4 Compact Thumbnail Articles) */}
      {spotlightArticles.length > 0 && (
        <div className={cardClass}>
          <h2
            className={`text-[15.5px] font-semibold tracking-[-0.025em] ${
              isDarkTheme ? "text-white" : "text-[#111111]"
            }`}
          >
            Spotlight
          </h2>

          <div className="mt-4 flex flex-col gap-3.5">
            {spotlightArticles.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group flex items-start gap-3"
              >
                <div className="relative h-[58px] w-[58px] shrink-0 overflow-hidden rounded-[8px] bg-[#ECECEE] dark:bg-[#1A1A20]">
                  <Image
                    src={item.coverSrc}
                    alt={item.coverAlt}
                    width={item.coverWidth}
                    height={item.coverHeight}
                    sizes="58px"
                    className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3
                    className={`line-clamp-2 text-[13.5px] font-semibold leading-[1.3] tracking-[-0.02em] transition-colors group-hover:text-[#00A8B0] dark:group-hover:text-[#01CCD2] ${
                      isDarkTheme ? "text-white/90" : "text-[#111111]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <time
                    className={`mt-1 block text-[12px] font-normal ${
                      isDarkTheme ? "text-white/45" : "text-[#71717A]"
                    }`}
                  >
                    {item.publishedAt}
                  </time>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 4. High-Contrast Duseat App CTA Card (Kendi Sidebar Slot 4) */}
      <div
        className={`rounded-[12px] border p-6 ${
          isDarkTheme
            ? "border-white/[0.1] bg-[#16171C] text-white"
            : "border-black/[0.08] bg-[#111114] text-white"
        }`}
      >
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#01CCD2]">
          100% Free for Investors
        </p>
        <h2 className="mt-2 text-[20px] font-semibold leading-[1.2] tracking-[-0.03em] text-white">
          Receive verified UAE offers in 1&ndash;3 hours.
        </h2>
        <p className="mt-2.5 text-[13.5px] leading-[1.55] text-white/65">
          Share your budget, target community, and ROI goals once. RERA-verified
          agents compete with structured proposals — zero cold calls.
        </p>
        <Link
          href="/QR"
          className="mt-5 inline-flex h-[42px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#00C2CB] px-4 text-[14px] font-semibold tracking-[-0.015em] text-[#041214] transition-colors hover:bg-[#01CCD2] active:scale-[0.98]"
        >
          <span>Download Duseat</span>
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </div>
  );
}
