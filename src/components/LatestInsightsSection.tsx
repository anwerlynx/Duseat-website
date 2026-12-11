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
        <span className="duseat-eyebrow">Blog</span>

        <h2 className="mt-4 text-[34px] font-medium leading-[1.2] tracking-[-0.05em] text-[#1A1A1A] dark:text-white min-[810px]:text-[44px] min-[1200px]:text-[48px]">
          Insights to invest smarter.
        </h2>
      </SmoothReveal>

      {/* Kendi-Unified 3-Column Editorial Cards (tight 12px gap) */}
      <div className="mt-12 grid w-full grid-cols-1 gap-[14px] min-[760px]:grid-cols-3 min-[810px]:mt-14">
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

      {/* Centered Unified Duseat CTA */}
      <div className="mt-11">
        <Link
          href="/blog"
          className="duseat-btn-secondary h-[46px] gap-2 px-6 text-[14.5px]"
        >
          <span>Read All Articles</span>
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </section>
  );
}
