"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BLOG_ARTICLES } from "@/data/blog";
import { SmoothReveal } from "./SmoothReveal";

const CARD_SPRING = {
  type: "spring" as const,
  stiffness: 360,
  damping: 34,
  mass: 0.9,
};

export function LatestInsightsSection() {
  const featured = BLOG_ARTICLES.slice(0, 3);

  return (
    <section
      id="insights"
      aria-label="Latest Duseat Real Estate Insights"
      className="relative z-10 mx-auto flex w-full max-w-[1220px] flex-col items-center px-5 py-[84px] min-[810px]:px-10 min-[810px]:py-[100px]"
    >
      {/* Lunera Exact Centered Header (Floating Pill + Crisp 48px H2, Zero Subtitle Clutter) */}
      <SmoothReveal className="flex flex-col items-center text-center">
        <span className="inline-flex items-center justify-center rounded-[40px] bg-white px-[12px] py-[6px] text-[13px] font-medium leading-[1.35] tracking-[-0.01em] text-[#595959] shadow-[0_4px_12px_rgba(0,0,0,0.08)] dark:border dark:border-white/10 dark:bg-[#16161A] dark:text-white/75 dark:shadow-none">
          Blog
        </span>

        <h2 className="mt-4 text-[34px] font-medium leading-[1.2] tracking-[-0.05em] text-[#1A1A1A] dark:text-white min-[810px]:text-[44px] min-[1200px]:text-[48px]">
          Insights to invest smarter.
        </h2>
      </SmoothReveal>

      {/* Lunera Exact 3-Column Clean Editorial Cards (1140px max, 16px gap, zero pills/dates/badges over photos) */}
      <div className="mt-14 grid w-full max-w-[1140px] grid-cols-1 gap-[16px] min-[760px]:grid-cols-3 min-[810px]:mt-16">
        {featured.map((article, index) => (
          <motion.div
            key={article.slug}
            initial={{ opacity: 0.001, y: 24, scale: 0.985, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{
              duration: 0.85,
              delay: index * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{ y: -4, transition: CARD_SPRING }}
            className="h-full"
          >
            <Link
              href={`/blog/${article.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-black/[0.04] bg-[#FAFAFA] p-[8px] transition-all duration-300 hover:shadow-[0_14px_36px_rgba(0,0,0,0.06)] dark:border-white/[0.07] dark:bg-[#121215] dark:hover:border-white/[0.14]"
            >
              {/* Clean 230px Rounded-[20px] Cover Image — Zero Overlaid Tags */}
              <div className="relative h-[230px] w-full overflow-hidden rounded-[20px] bg-[#EFEFEF] dark:bg-[#1A1A1F]">
                <Image
                  src={article.coverSrc}
                  alt={article.coverAlt}
                  width={article.coverWidth}
                  height={article.coverHeight}
                  sizes="(min-width: 1140px) 353px, (min-width: 760px) 31vw, 94vw"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Clean Title + 2-Line Excerpt Only (Matching Lunera Exact Typography) */}
              <div className="flex flex-1 flex-col gap-2 px-[16px] pb-[20px] pt-[20px]">
                <h3 className="line-clamp-2 text-[20px] font-medium leading-[1.28] tracking-[-0.03em] text-[#1A1A1A] transition-colors group-hover:text-black dark:text-white/95 dark:group-hover:text-white">
                  {article.title}
                </h3>
                <p className="line-clamp-2 text-[16px] font-normal leading-[1.4] tracking-[-0.02em] text-[#605F5F] dark:text-white/60">
                  {article.summary}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Lunera Exact Centered Pill CTA */}
      <div className="mt-12">
        <Link
          href="/blog"
          className="inline-flex h-[42px] items-center justify-center rounded-[40px] bg-black px-[22px] text-[14px] font-medium tracking-[-0.01em] text-white shadow-[0_4px_8px_rgba(0,0,0,0.15)] transition-all duration-150 hover:bg-[#1E1E1E] active:scale-[0.98] dark:bg-white dark:text-[#09090B] dark:hover:bg-white/90"
        >
          Read More
        </Link>
      </div>
    </section>
  );
}
