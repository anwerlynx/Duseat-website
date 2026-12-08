"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BLOG_ARTICLES } from "@/data/blog";
import { SmoothReveal } from "./SmoothReveal";

const CARD_SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 30,
};

export function LatestInsightsSection() {
  const featuredThree = BLOG_ARTICLES.slice(0, 3);

  return (
    <section
      id="insights"
      aria-label="Duseat Blog and Real Estate Insights"
      className="relative z-10 mx-auto w-full max-w-[1160px] px-5 py-20 min-[810px]:px-10 min-[1200px]:py-28"
    >
      {/* Editorial Section Header */}
      <SmoothReveal className="flex flex-col items-start justify-between gap-6 min-[810px]:flex-row min-[810px]:items-end">
        <div className="max-w-[580px]">
          <p className="text-[12px] font-semibold tracking-[0.08em] text-[#0888FF] uppercase">
            Duseat Insights
          </p>
          <h2 className="mt-3 text-[34px] font-semibold leading-[1.12] tracking-[-0.045em] text-[#111111] min-[810px]:text-[44px] min-[1200px]:text-[48px]">
            <span className="text-gradient-dark-fade">Insights to invest</span>{" "}
            <span className="text-[#111111]">smarter</span>
          </h2>
          <p className="mt-3.5 text-[15px] font-medium leading-[1.58] tracking-[-0.02em] text-[#6E6E73] min-[810px]:text-[16px]">
            Actionable UAE real estate guides, Golden Visa breakdowns, and
            Dubai ROI benchmarks written for modern global investors.
          </p>
        </div>

        <Link
          href="/blog"
          className="group inline-flex h-[46px] shrink-0 items-center gap-2 rounded-full border border-black/[0.08] bg-white px-5 text-[14px] font-semibold tracking-[-0.02em] text-[#111111] shadow-[0_4px_16px_rgba(0,0,0,0.03)] transition-all hover:border-[#0888FF]/30 hover:text-[#0888FF] active:scale-[0.98]"
        >
          <span>Explore all articles</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          >
            &rarr;
          </span>
        </Link>
      </SmoothReveal>

      {/* 3-Column Veyora-Inspired Editorial Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 min-[860px]:mt-12 min-[860px]:grid-cols-3">
        {featuredThree.map((article, index) => (
          <SmoothReveal key={article.slug} delay={index * 0.08} className="h-full">
            <motion.article
              whileHover={{ y: -6 }}
              transition={CARD_SPRING}
              className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-black/[0.05] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.035)] transition-shadow duration-300 hover:shadow-[0_18px_44px_rgba(6,17,60,0.08)]"
            >
              <Link
                href={`/blog/${article.slug}`}
                className="flex h-full flex-col"
              >
                {/* Cover Photography with Frosted Category Pill */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2F4F7]">
                  <Image
                    src={article.coverSrc}
                    alt={article.coverAlt}
                    width={article.coverWidth}
                    height={article.coverHeight}
                    sizes="(min-width: 860px) 360px, 100vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-white/50 bg-white/88 px-3 py-1 text-[12px] font-semibold tracking-[-0.01em] text-[#111111] backdrop-blur-md">
                    {article.category}
                  </span>
                </div>

                {/* Editorial Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-[12px] font-medium tracking-[-0.01em] text-[#6E6E73]">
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
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[-0.01em] text-[#0888FF]">
                      <span>Read guide</span>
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
          </SmoothReveal>
        ))}
      </div>
    </section>
  );
}
