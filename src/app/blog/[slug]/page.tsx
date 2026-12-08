import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SubpageShell } from "@/components/SubpageShell";
import { ArticleFaqAccordion } from "@/components/BlogIndexClient";
import {
  BLOG_ARTICLES,
  getBlogArticleBySlug,
  getRelatedBlogArticles,
} from "@/data/blog";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

function toSectionAnchor(heading: string, index: number): string {
  const base = heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return base ? `${base}-${index}` : `section-${index}`;
}

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found | Duseat Blog",
    };
  }

  return {
    title: `${article.title} | Duseat Blog`,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: "article",
      publishedTime: article.publishedIso,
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

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedBlogArticles(
    article.slug,
    article.category,
    3
  );

  const tocItems = article.sections
    .map((section, idx) => ({
      heading: section.heading,
      level: section.level ?? "h2",
      anchor: toSectionAnchor(section.heading, idx),
    }))
    .filter((item) => item.level === "h2" && item.heading.length > 0);

  return (
    <SubpageShell>
      <article className="mx-auto w-full max-w-[1120px] px-5 pb-12 pt-5 min-[810px]:px-10 min-[810px]:pt-8">
        {/* Top Breadcrumb Bar */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-between gap-3 text-[13px] font-medium text-[#6E6E73]"
        >
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.06] bg-white px-3.5 py-1.5 font-semibold text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.025)] transition-colors hover:border-[#0888FF]/30 hover:text-[#0888FF]"
            >
              <span aria-hidden="true">&larr;</span>
              <span>All Articles</span>
            </Link>
            <span aria-hidden="true" className="text-black/25">
              /
            </span>
            <Link
              href={`/blog?category=${encodeURIComponent(article.category)}`}
              className="transition-colors hover:text-[#0888FF]"
            >
              {article.category}
            </Link>
          </div>

          <span className="text-[12px] font-medium text-[#8E8E93]">
            Duseat Editorial &middot; UAE Real Estate
          </span>
        </nav>

        {/* Veyora-Inspired Full-Width Rounded Hero Image with Frosted-Glass Metadata Pills */}
        <div className="relative mt-6 overflow-hidden rounded-[28px] border border-black/[0.05] bg-[#F2F4F7] shadow-[0_14px_44px_rgba(6,17,60,0.07)]">
          <div className="relative aspect-[16/9] max-h-[490px] w-full overflow-hidden">
            <Image
              src={article.coverSrc}
              alt={article.coverAlt}
              width={article.coverWidth}
              height={article.coverHeight}
              priority
              sizes="(min-width: 1120px) 1040px, 100vw"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"
            />

            {/* Frosted-Glass Metadata Pills */}
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-2.5 min-[810px]:bottom-7 min-[810px]:left-7">
              <Link
                href={`/blog?category=${encodeURIComponent(article.category)}`}
                className="inline-flex items-center rounded-full border border-white/40 bg-white/88 px-3.5 py-1.5 text-[12px] font-semibold tracking-[-0.01em] text-[#111111] backdrop-blur-md transition-colors hover:bg-white"
              >
                {article.category}
              </Link>
              <span className="inline-flex items-center rounded-full border border-white/25 bg-black/45 px-3.5 py-1.5 text-[12px] font-medium text-white backdrop-blur-md">
                {article.readTime}
              </span>
              <time
                dateTime={article.publishedIso}
                className="inline-flex items-center rounded-full border border-white/25 bg-black/45 px-3.5 py-1.5 text-[12px] font-medium text-white backdrop-blur-md"
              >
                {article.publishedAt}
              </time>
            </div>
          </div>
        </div>

        {/* Centered Long-Form Editorial Column */}
        <div className="mx-auto mt-10 max-w-[740px] min-[810px]:mt-12">
          {/* Editorial Title & Summary Deck */}
          <header className="border-b border-black/[0.06] pb-8">
            <h1 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.04em] text-[#111111] min-[810px]:text-[44px]">
              {article.title}
            </h1>
            <p className="mt-5 text-[17px] font-normal leading-[1.68] tracking-[-0.015em] text-[#6E6E73] min-[810px]:text-[19px]">
              {article.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#F5FAFF] text-[13px] font-bold text-[#0888FF] ring-1 ring-[#0888FF]/15">
                  DS
                </div>
                <div className="text-[13px] leading-[1.35]">
                  <p className="font-semibold text-[#111111]">
                    Duseat Research &amp; Editorial
                  </p>
                  <p className="text-[#6E6E73]">
                    Verified UAE Property Market Insights
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-[12px] font-medium text-[#6E6E73]">
                {article.wordCount > 0 && (
                  <span>{article.wordCount.toLocaleString()} words</span>
                )}
                {article.faqs.length > 0 && (
                  <>
                    <span aria-hidden="true">&middot;</span>
                    <span>{article.faqs.length} FAQs included</span>
                  </>
                )}
              </div>
            </div>
          </header>

          {/* Compact Jump-To Section Outline for Longer Guides */}
          {tocItems.length >= 4 && (
            <aside
              aria-label="In this article"
              className="mt-8 rounded-[22px] border border-black/[0.05] bg-white p-6 shadow-[0_6px_24px_rgba(0,0,0,0.025)]"
            >
              <p className="text-[12px] font-semibold tracking-[0.08em] text-[#0888FF] uppercase">
                In This Guide
              </p>
              <ol className="mt-3.5 grid grid-cols-1 gap-x-6 gap-y-2 min-[640px]:grid-cols-2">
                {tocItems.map((item, idx) => (
                  <li key={item.anchor}>
                    <a
                      href={`#${item.anchor}`}
                      className="group flex items-baseline gap-2 text-[14px] font-medium leading-[1.45] text-[#48484A] transition-colors hover:text-[#0888FF]"
                    >
                      <span className="text-[12px] font-semibold text-[#8E8E93] group-hover:text-[#0888FF]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{item.heading}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </aside>
          )}

          {/* Opening Intro Paragraphs */}
          {(article.introParagraphs.length > 0 ||
            (article.introBullets && article.introBullets.length > 0)) && (
            <div className="mt-9 space-y-5">
              {article.introParagraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-[17px] font-normal leading-[1.78] tracking-[-0.01em] text-[#2C2C2E]"
                >
                  {paragraph}
                </p>
              ))}
              {article.introBullets && article.introBullets.length > 0 && (
                <ul className="space-y-2.5 pt-1">
                  {article.introBullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-3 text-[16px] leading-[1.68] text-[#2C2C2E]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[10px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#0888FF]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Structured Editorial Sections (H2 / H3 / Paragraphs / Bullet Lists) */}
          <div className="mt-4">
            {article.sections.map((section, sIdx) => {
              const anchor = toSectionAnchor(section.heading, sIdx);
              const isH3 = section.level === "h3";

              return (
                <section
                  key={`${anchor}-${sIdx}`}
                  id={anchor}
                  className={
                    isH3 ? "mt-8 scroll-mt-28" : "mt-11 scroll-mt-28"
                  }
                >
                  {section.heading &&
                    (isH3 ? (
                      <h3 className="text-[20px] font-semibold leading-[1.28] tracking-[-0.025em] text-[#1D1D1F] min-[810px]:text-[22px]">
                        {section.heading}
                      </h3>
                    ) : (
                      <h2 className="text-[25px] font-semibold leading-[1.2] tracking-[-0.035em] text-[#111111] min-[810px]:text-[29px]">
                        {section.heading}
                      </h2>
                    ))}

                  {section.paragraphs.length > 0 && (
                    <div className="mt-4 space-y-4">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-[16px] font-normal leading-[1.78] tracking-[-0.01em] text-[#3A3A3C] min-[810px]:text-[17px]"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  )}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-5 space-y-2.5 rounded-[18px] border border-black/[0.04] bg-white p-5 shadow-[0_4px_18px_rgba(0,0,0,0.02)]">
                      {section.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 text-[15px] leading-[1.68] text-[#2C2C2E] min-[810px]:text-[16px]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[10px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#0888FF]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            })}
          </div>

          {/* Editorial Conclusion & Duseat Callout Card */}
          <section
            aria-label={article.conclusion.heading}
            className="mt-14 rounded-[26px] border border-[#0888FF]/15 bg-gradient-to-br from-[#F5FAFF] via-white to-white p-7 shadow-[0_10px_32px_rgba(8,136,255,0.05)] min-[810px]:p-9"
          >
            <p className="text-[12px] font-semibold tracking-[0.08em] text-[#0888FF] uppercase">
              Conclusion
            </p>
            <h2 className="mt-2 text-[24px] font-semibold leading-[1.2] tracking-[-0.035em] text-[#111111] min-[810px]:text-[28px]">
              {article.conclusion.heading}
            </h2>

            <div className="mt-4 space-y-4">
              {article.conclusion.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-[16px] font-normal leading-[1.75] text-[#3A3A3C]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {article.conclusion.bullets &&
              article.conclusion.bullets.length > 0 && (
                <ul className="mt-5 space-y-2.5">
                  {article.conclusion.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-3 text-[15px] font-medium leading-[1.6] text-[#1D1D1F]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#0888FF]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#0888FF]/12 pt-6">
              <Link
                href="/QR"
                className="inline-flex h-[44px] items-center gap-2 rounded-full bg-[#0888FF] px-6 text-[14px] font-semibold tracking-[-0.02em] text-white transition-all hover:bg-[#0075E3] active:scale-[0.98]"
              >
                <span>Post a Request Free on Duseat</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href="/blog"
                className="inline-flex h-[44px] items-center rounded-full border border-black/[0.08] bg-white px-5 text-[14px] font-semibold tracking-[-0.02em] text-[#111111] transition-colors hover:border-[#0888FF]/30 hover:text-[#0888FF]"
              >
                Explore More Guides
              </Link>
            </div>
          </section>

          {/* Interactive Article FAQs Accordion (Framer Motion, Zero <details>) */}
          <ArticleFaqAccordion faqs={article.faqs} />
        </div>

        {/* "More in [Category]" Related Articles Section */}
        <section
          aria-label={`More in ${article.category}`}
          className="mt-20 border-t border-black/[0.06] pt-14"
        >
          <div className="flex flex-col items-start justify-between gap-4 min-[810px]:flex-row min-[810px]:items-end">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.08em] text-[#0888FF] uppercase">
                Keep Reading
              </p>
              <h2 className="mt-2 text-[28px] font-semibold leading-[1.15] tracking-[-0.04em] text-[#111111] min-[810px]:text-[34px]">
                More in {article.category}
              </h2>
            </div>

            <Link
              href={`/blog?category=${encodeURIComponent(article.category)}`}
              className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0888FF] hover:text-[#0075E3]"
            >
              <span>View all {article.category}</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 min-[810px]:grid-cols-3">
            {relatedArticles.map((related) => (
              <Link
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-black/[0.05] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(6,17,60,0.08)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2F4F7]">
                  <Image
                    src={related.coverSrc}
                    alt={related.coverAlt}
                    width={related.coverWidth}
                    height={related.coverHeight}
                    sizes="(min-width: 810px) 340px, 100vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-white/50 bg-white/88 px-3 py-1 text-[12px] font-semibold text-[#111111] backdrop-blur-md">
                    {related.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-[12px] font-medium text-[#6E6E73]">
                    <time dateTime={related.publishedIso}>
                      {related.publishedAt}
                    </time>
                    <span aria-hidden="true">&middot;</span>
                    <span>{related.readTime}</span>
                  </div>

                  <h3 className="mt-3 line-clamp-2 text-[18px] font-semibold leading-[1.28] tracking-[-0.03em] text-[#111111] transition-colors group-hover:text-[#0888FF]">
                    {related.title}
                  </h3>

                  <p className="mt-2.5 line-clamp-2 text-[14px] leading-[1.6] text-[#6E6E73]">
                    {related.summary}
                  </p>

                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[13px] font-semibold text-[#0888FF]">
                    <span>Read Article</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </SubpageShell>
  );
}
