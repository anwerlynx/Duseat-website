import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SubpageShell } from "@/components/SubpageShell";
import { SmoothReveal } from "@/components/SmoothReveal";
import { ArticleFaqAccordion } from "@/components/BlogIndexClient";
import {
  BLOG_ARTICLES,
  getBlogArticleBySlug,
  getRelatedBlogArticles,
} from "@/data/blog";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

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

  const relatedArticles = getRelatedBlogArticles(
    article.slug,
    article.category,
    3
  );

  return (
    <SubpageShell>
      {/* Lunera Exact 878px Centered Editorial Article Column */}
      <article className="mx-auto w-full max-w-[878px] px-5 pb-12 pt-10 min-[810px]:px-6 min-[810px]:pt-14">
        {/* Clean Inline Breadcrumb (Lunera Exact) */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[14px] font-normal tracking-[-0.01em] text-[#8E8E93]"
        >
          <Link
            href="/blog"
            className="transition-colors hover:text-[#1A1A1A]"
          >
            Blog
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-[#605F5F]">{article.title}</span>
        </nav>

        {/* Crisp Editorial H1 */}
        <SmoothReveal>
          <h1 className="mt-5 text-[30px] font-medium leading-[1.18] tracking-[-0.04em] text-[#1A1A1A] min-[810px]:text-[38px]">
            {article.title}
          </h1>

          {/* Lunera Exact Author + Date Strip */}
          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F2F4F7] dark:bg-[#1A1A20]">
                <Image
                  src="/svg/logo-duseat-mark.svg"
                  alt="Duseat Research"
                  width={24}
                  height={24}
                  unoptimized
                  className="h-[22px] w-[22px] object-contain"
                />
              </div>
              <div>
                <p className="text-[14px] font-medium leading-tight text-[#1A1A1A]">
                  Duseat Research
                </p>
                <p className="mt-0.5 text-[13px] font-normal leading-tight text-[#787878]">
                  {article.category}
                </p>
              </div>
            </div>

            <time className="text-[14px] font-normal tracking-[-0.01em] text-[#787878]">
              {article.publishedAt}
            </time>
          </div>
        </SmoothReveal>

        {/* Lunera Exact 878x507 Rounded-[16px] Unobstructed Hero Photo */}
        <div className="relative mt-8 aspect-[878/507] w-full overflow-hidden rounded-[16px] bg-[#EFEFEF]">
          <Image
            src={article.coverSrc}
            alt={article.coverAlt}
            width={article.coverWidth}
            height={article.coverHeight}
            priority
            sizes="(min-width: 920px) 878px, 94vw"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Lunera Exact Clean Editorial Prose (16px / 1.55 / #605F5F) */}
        <div className="mt-12 space-y-10">
          {article.introParagraphs.length > 0 && (
            <div className="space-y-4">
              {article.introParagraphs.map((para, i) => (
                <p
                  key={`intro-${i}`}
                  className="text-[16px] font-normal leading-[1.6] tracking-[-0.02em] text-[#605F5F]"
                >
                  {para}
                </p>
              ))}
            </div>
          )}

          {article.sections.map((section, idx) => (
            <section
              key={`${section.heading}-${idx}`}
              className="space-y-3.5"
            >
              {section.level === "h3" ? (
                <h3 className="text-[20px] font-medium leading-[1.3] tracking-[-0.03em] text-[#1A1A1A]">
                  {section.heading}
                </h3>
              ) : (
                <h2 className="text-[24px] font-medium leading-[1.28] tracking-[-0.03em] text-[#1A1A1A]">
                  {section.heading}
                </h2>
              )}

              {section.paragraphs.map((p, pIdx) => (
                <p
                  key={`p-${idx}-${pIdx}`}
                  className="text-[16px] font-normal leading-[1.6] tracking-[-0.02em] text-[#605F5F]"
                >
                  {p}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 pt-1 pl-5 list-disc marker:text-[#A0A0A0]">
                  {section.bullets.map((b, bIdx) => (
                    <li
                      key={`b-${idx}-${bIdx}`}
                      className="text-[16px] font-normal leading-[1.58] tracking-[-0.02em] text-[#605F5F]"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {article.conclusion && article.conclusion.paragraphs.length > 0 && (
            <section className="space-y-3.5 border-t border-black/[0.07] pt-8">
              <h2 className="text-[24px] font-medium leading-[1.28] tracking-[-0.03em] text-[#1A1A1A]">
                {article.conclusion.heading}
              </h2>
              {article.conclusion.paragraphs.map((p, i) => (
                <p
                  key={`conc-${i}`}
                  className="text-[16px] font-normal leading-[1.6] tracking-[-0.02em] text-[#605F5F]"
                >
                  {p}
                </p>
              ))}
            </section>
          )}

          {article.faqs.length > 0 && (
            <section className="pt-4">
              <h2 className="mb-5 text-[24px] font-medium leading-[1.28] tracking-[-0.03em] text-[#1A1A1A]">
                Frequently Asked Questions
              </h2>
              <ArticleFaqAccordion faqs={article.faqs} />
            </section>
          )}
        </div>
      </article>

      {/* Clean Lunera 3-Column Related Articles Strip */}
      {relatedArticles.length > 0 && (
        <section
          aria-label="More articles"
          className="mx-auto mt-16 w-full max-w-[1220px] border-t border-black/[0.06] px-5 pt-16 min-[810px]:px-10"
        >
          <div className="mx-auto max-w-[1140px]">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-[26px] font-medium leading-[1.2] tracking-[-0.035em] text-[#1A1A1A] min-[810px]:text-[32px]">
                More from Duseat Blog
              </h2>
              <Link
                href="/blog"
                className="inline-flex h-[40px] items-center justify-center rounded-[40px] bg-black px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#1E1E1E]"
              >
                All Articles
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-[16px] min-[760px]:grid-cols-3">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[26px] border border-black/[0.04] bg-[#FAFAFA] p-[8px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(0,0,0,0.06)]"
                >
                  <div className="relative h-[220px] w-full overflow-hidden rounded-[20px] bg-[#EFEFEF]">
                    <Image
                      src={rel.coverSrc}
                      alt={rel.coverAlt}
                      width={rel.coverWidth}
                      height={rel.coverHeight}
                      sizes="(min-width: 1140px) 353px, (min-width: 760px) 31vw, 94vw"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 px-[16px] pb-[18px] pt-[18px]">
                    <h3 className="line-clamp-2 text-[19px] font-medium leading-[1.28] tracking-[-0.03em] text-[#1A1A1A]">
                      {rel.title}
                    </h3>
                    <p className="line-clamp-2 text-[15px] font-normal leading-[1.4] tracking-[-0.02em] text-[#605F5F]">
                      {rel.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </SubpageShell>
  );
}
