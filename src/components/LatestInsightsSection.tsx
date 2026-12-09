"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BLOG_ARTICLES } from "@/data/blog";
import { SmoothReveal } from "./SmoothReveal";
import { KendiArticleCard } from "./BlogIndexClient";

export function LatestInsightsSection() {
  const featured = BLOG_ARTICLES.slice(0, 3);

  return (
    <section
      id="insights"
      aria-label="Latest Duseat Real Estate Insights"
      className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center px-5 py-[84px] min-[810px]:px-10 min-[810px]:py-[100px]"
    >
      {/* Centered Header Matching Duseat Section Cadence */}
      <SmoothReveal className="flex flex-col items-center text-center">
        <span className="inline-flex items-center justify-center rounded-[40px] bg-white px-[12px] py-[6px] text-[13px] font-medium leading-[1.35] tracking-[-0.01em] text-[#595959] shadow-[0_4px_12px_rgba(0,0,0,0.08)] dark:border dark:border-white/10 dark:bg-[#16161A] dark:text-white/75 dark:shadow-none">
          Blog
        </span>

        <h2 className="mt-4 text-[34px] font-medium leading-[1.2] tracking-[-0.05em] text-[#1A1A1A] dark:text-white min-[810px]:text-[44px] min-[1200px]:text-[48px]">
          Insights to invest smarter.
        </h2>
      </SmoothReveal>

      {/* Kendi-Unified 3-Column Editorial Cards (tight 12px gap) */}
      <div className="mt-12 grid w-full grid-cols-1 gap-[12px] min-[760px]:grid-cols-3 min-[810px]:mt-14">
        {featured.map((article, index) => (
          <motion.div
            key={article.slug}
            initial={{ opacity: 0.001, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{
              duration: 0.55,
              delay: index * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="h-full"
          >
            <KendiArticleCard article={article} />
          </motion.div>
        ))}
      </div>

      {/* Centered Pill CTA */}
      <div className="mt-11">
        <Link
          href="/blog"
          className="inline-flex h-[42px] items-center justify-center gap-1.5 rounded-[40px] bg-black px-[22px] text-[14px] font-medium tracking-[-0.01em] text-white shadow-[0_4px_8px_rgba(0,0,0,0.15)] transition-all duration-150 hover:bg-[#1E1E1E] active:scale-[0.98] dark:bg-white dark:text-[#09090B] dark:hover:bg-white/90"
        >
          <span>Read All Articles</span>
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </section>
  );
}
