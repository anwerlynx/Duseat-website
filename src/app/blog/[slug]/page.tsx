import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SubpageShell } from "@/components/SubpageShell";
import { SmoothReveal } from "@/components/SmoothReveal";
import {
  ArticleFaqAccordion,
  KendiArticleCard,
} from "@/components/BlogIndexClient";
import { BlogArticleSidebar } from "@/components/BlogArticleSidebar";
import {
  BLOG_ARTICLES,
  type BlogCategory,
  getBlogArticleBySlug,
  getRelatedBlogArticles,
} from "@/data/blog";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

const TOPIC_CATEGORIES: BlogCategory[] = [
  "Trending Now",
  "Market Insights",
  "Investment Guides",
];

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) {
    return { title: "Article Not Found | Duseat Blog" };
  }
  return {
    title: `${article.title} | Duseat Blog`,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      images: [
        {
          url: article.coverSrc,
          width: article.coverWidth,
          height: article.coverHeight,
          alt: article.coverAlt,
        },
      ],
    },
  };
}

export default async function BlogArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const spotlightArticles = BLOG_ARTICLES.filter(
    (item) => item.slug !== article.slug
  ).slice(0, 4);

  const relatedArticles = getRelatedBlogArticles(
    article.slug,
    article.category,
    6
  );

  const topicCounts = TOPIC_CATEGORIES.map((category) => ({
    category,
    count: BLOG_ARTICLES.filter((a) => a.category === category).length,
  }));

  return (
    <SubpageShell>
      {/* Kendi-Exact 1200px Editorial Container */}
      <article className="mx-auto w-full max-w-[1200px] px-5 pb-14 pt-6 min-[810px]:px-10 min-[810px]:pt-10">
        {/* Left-Aligned Header Column (max 760px) */}
        <SmoothReveal y={14} className="max-w-[780px]">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-nowrap items-center gap-2 text-[13.5px] font-medium tracking-[-0.015em] text-[#71717A] dark:text-white/45"
          >
            <Link
              href="/"
              className="shrink-0 transition-colors hover:text-[#111111] dark:hover:text-white"
            >
              Home
            </Link>
            <span aria-hidden="true" className="shrink-0">
              &rsaquo;
            </span>
            <Link
              href={`/blog?category=${encodeURIComponent(article.category)}`}
              className="shrink-0 transition-colors hover:text-[#111111] dark:hover:text-white"
            >
              {article.category}
            </Link>
            <span aria-hidden="true" className="shrink-0">
              &rsaquo;
            </span>
            <span className="min-w-0 truncate text-[#111111] dark:text-white">
              {article.title}
            </span>
          </nav>

          <h1 className="mt-5 text-[30px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#111111] dark:text-white min-[640px]:text-[36px] min-[900px]:text-[42px]">
            {article.title}
          </h1>

          <p className="mt-4 text-[16px] font-normal leading-[1.6] tracking-[-0.015em] text-[#52525B] dark:text-white/65">
            {article.summary}
          </p>

          {/* Kendi Author Chip */}
          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-black/[0.06] bg-[#F5F5F7] dark:border-white/[0.1] dark:bg-[#1A1A20]">
              <Image
                src="/svg/logo-duseat-mark.svg"
                alt="Duseat Research"
                width={20}
                height={20}
                unoptimized
                className="h-[20px] w-[20px] object-contain"
              />
            </div>
            <div className="leading-tight">
              <p className="text-[14px] font-semibold tracking-[-0.015em] text-[#111111] dark:text-white">
                Duseat Research
              </p>
              <p className="mt-0.5 text-[12.5px] font-normal text-[#71717A] dark:text-white/50">
                UAE Real Estate Editorial
              </p>
            </div>
          </div>
        </SmoothReveal>

        {/* Full-Width Rounded-[12px] Hero Cover */}
        <div className="relative mt-8 aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-[12px] bg-[#ECECEE] dark:bg-[#1A1A20]">
          <Image
            src={article.coverSrc}
            alt={article.coverAlt}
            width={article.coverWidth}
            height={article.coverHeight}
            priority
            sizes="(min-width: 1200px) 1120px, 94vw"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Kendi-Exact 2-Column Article Body + Sticky 340px Sidebar */}
        <div className="mt-8 grid grid-cols-1 gap-8 min-[1040px]:grid-cols-[minmax(0,1fr)_340px] min-[1040px]:items-start min-[1040px]:gap-10">
          {/* Left Main Prose Card */}
          <div className="rounded-[12px] border border-black/[0.06] bg-white p-6 dark:border-white/[0.08] dark:bg-[#121215] min-[810px]:p-9">
            {/* Top Category Pill + Date + Read Time Row */}
            <div className="flex flex-wrap items-center gap-3 border-b border-black/[0.07] pb-6 dark:border-white/[0.08]">
              <Link
                href={`/blog?category=${encodeURIComponent(article.category)}`}
                className="inline-flex items-center rounded-[6px] bg-[#00C2CB] px-3 py-1.5 text-[12.5px] font-semibold leading-none tracking-[-0.015em] text-[#041214] transition-colors hover:bg-[#01CCD2]"
              >
                {article.category}
              </Link>

              <div className="flex items-center gap-2 text-[13.5px] font-medium text-[#71717A] dark:text-white/55">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0 opacity-75"
                >
                  <rect
                    x="2.25"
                    y="3.25"
                    width="11.5"
                    height="10.5"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M5.25 1.75V4M10.75 1.75V4M2.25 6.5H13.75"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
                <time dateTime={article.publishedIso}>{article.publishedAt}</time>
                <span aria-hidden="true">&middot;</span>
                <span>{article.readTime}</span>
              </div>
            </div>

            {/* Article Editorial Prose */}
            <div className="mt-7 space-y-9">
              {article.introParagraphs.length > 0 && (
                <div className="space-y-4">
                  {article.introParagraphs.map((para, i) => (
                    <p
                      key={`intro-${i}`}
                      className="text-[16px] font-normal leading-[1.7] tracking-[-0.012em] text-[#52525B] dark:text-white/70"
                    >
                      {para}
                    </p>
                  ))}
                  {article.introBullets && article.introBullets.length > 0 && (
                    <ul className="list-disc space-y-2 pl-5 pt-1 marker:text-[#00C2CB]">
                      {article.introBullets.map((b, bIdx) => (
                        <li
                          key={`intro-b-${bIdx}`}
                          className="text-[16px] font-normal leading-[1.65] tracking-[-0.012em] text-[#52525B] dark:text-white/70"
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {article.sections.map((section, idx) => (
                <section
                  key={`${section.heading}-${idx}`}
                  className="space-y-3.5"
                >
                  {section.level === "h3" ? (
                    <h3 className="text-[20px] font-semibold leading-[1.28] tracking-[-0.025em] text-[#111111] dark:text-white">
                      {section.heading}
                    </h3>
                  ) : (
                    <h2 className="text-[24px] font-semibold leading-[1.22] tracking-[-0.03em] text-[#111111] dark:text-white min-[810px]:text-[28px]">
                      {section.heading}
                    </h2>
                  )}

                  {section.paragraphs.map((p, pIdx) => (
                    <p
                      key={`p-${idx}-${pIdx}`}
                      className="text-[16px] font-normal leading-[1.7] tracking-[-0.012em] text-[#52525B] dark:text-white/70"
                    >
                      {p}
                    </p>
                  ))}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="list-disc space-y-2 pl-5 pt-1 marker:text-[#00C2CB]">
                      {section.bullets.map((b, bIdx) => (
                        <li
                          key={`b-${idx}-${bIdx}`}
                          className="text-[16px] font-normal leading-[1.65] tracking-[-0.012em] text-[#52525B] dark:text-white/70"
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {article.conclusion &&
                article.conclusion.paragraphs.length > 0 && (
                  <section className="space-y-3.5 border-t border-black/[0.07] pt-8 dark:border-white/[0.08]">
                    <h2 className="text-[24px] font-semibold leading-[1.22] tracking-[-0.03em] text-[#111111] dark:text-white min-[810px]:text-[28px]">
                      {article.conclusion.heading}
                    </h2>
                    {article.conclusion.paragraphs.map((p, i) => (
                      <p
                        key={`conc-${i}`}
                        className="text-[16px] font-normal leading-[1.7] tracking-[-0.012em] text-[#52525B] dark:text-white/70"
                      >
                        {p}
                      </p>
                    ))}
                  </section>
                )}

              {article.faqs.length > 0 && (
                <section className="border-t border-black/[0.07] pt-8 dark:border-white/[0.08]">
                  <h2 className="mb-4 text-[24px] font-semibold leading-[1.22] tracking-[-0.03em] text-[#111111] dark:text-white min-[810px]:text-[26px]">
                    Frequently Asked Questions
                  </h2>
                  <ArticleFaqAccordion faqs={article.faqs} />
                </section>
              )}
            </div>
          </div>

          {/* Right Sticky Sidebar */}
          <aside
            aria-label="Article sidebar"
            className="min-[1040px]:sticky min-[1040px]:top-24"
          >
            <BlogArticleSidebar
              currentCategory={article.category}
              topicCounts={topicCounts}
              spotlightArticles={spotlightArticles}
            />
          </aside>
        </div>
      </article>

      {/* Bottom 3-Column Related Articles Grid (Kendi Editorial Grid) */}
      {relatedArticles.length > 0 && (
        <section
          aria-label="Related articles"
          className="mx-auto mt-10 w-full max-w-[1200px] border-t border-black/[0.08] px-5 pt-14 dark:border-white/[0.08] min-[810px]:px-10"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[36px]">
              Related Articles
            </h2>
            <Link
              href="/blog"
              className="inline-flex h-[40px] items-center gap-1.5 rounded-[8px] border border-black/[0.1] px-4 text-[13.5px] font-medium text-[#111111] transition-colors hover:border-black/25 dark:border-white/[0.12] dark:text-white dark:hover:border-white/25"
            >
              <span>All Articles</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-[12px] min-[720px]:grid-cols-2 min-[1060px]:grid-cols-3">
            {relatedArticles.map((rel) => (
              <KendiArticleCard key={rel.slug} article={rel} />
            ))}
          </div>
        </section>
      )}
    </SubpageShell>
  );
}
