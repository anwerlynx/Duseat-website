import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SubpageShell } from "@/components/SubpageShell";
import { SmoothReveal } from "@/components/SmoothReveal";
import { ABOUT_DATA } from "@/data/guides-and-company";
import { DUSEAT_LINKS } from "@/data/content";

export const metadata: Metadata = {
  title: ABOUT_DATA.metaTitle,
  description: ABOUT_DATA.metaDescription,
  openGraph: {
    title: ABOUT_DATA.metaTitle,
    description: ABOUT_DATA.metaDescription,
    type: "website",
  },
};

const EMIRATE_NOTES: Record<string, string> = {
  Dubai: "Freehold hubs, DLD escrow & Golden Visa corridors",
  "Abu Dhabi": "Saadiyat, Yas & Al Reem institutional developments",
  Sharjah: "Family communities & emerging waterfront masterplans",
  Ajman: "Accessible yields & flexible developer payment plans",
  "Ras Al Khaimah": "Hospitality-led coastal & resort growth market",
};

function ValueIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <path
            d="M12 3L4 7v5c0 5.25 3.4 9.74 8 11 4.6-1.26 8-5.75 8-11V7l-8-4z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 12l2 2 4-4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M5 20a7 7 0 0 1 14 0"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M17.5 11.5l1.5 1.5 3-3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <rect x="5" y="11" width="14" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M8 11V7a4 4 0 0 1 8 0v4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <path
            d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export default function AboutPage() {
  const {
    keyStats,
    companyDetails,
    missionAndStory,
    storyMilestones,
    coreValues,
    fourPillars,
    testimonials,
  } = ABOUT_DATA;

  return (
    <SubpageShell>
      {/* 1. Editorial Mission Hero */}
      <section className="relative overflow-hidden pb-16 pt-6 min-[810px]:pb-24 min-[810px]:pt-10">
        {/* Soft Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(8,136,255,0.14)_0%,rgba(10,183,249,0.06)_45%,rgba(252,252,252,0)_75%)] blur-2xl"
        />

        <div className="relative mx-auto w-full max-w-[1200px] px-5 min-[810px]:px-10">
          <SmoothReveal>
            <div className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#6E6E73]">
              <Link href="/" className="transition-colors hover:text-[#111111]">
                Home
              </Link>
              <span className="text-black/25">/</span>
              <span className="text-[#111111]">About Us</span>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#0888FF]/20 bg-[#0888FF]/[0.06] px-3.5 py-1.5 text-[12px] font-semibold tracking-[-0.01em] text-[#0888FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0888FF]" />
              <span>
                Operated by {companyDetails.operatorLegalName} &middot; UAE Trade License #
                {companyDetails.tradeLicenseNumber}
              </span>
            </div>

            <h1 className="mt-6 max-w-[900px] text-[38px] font-semibold leading-[1.06] tracking-[-0.04em] text-[#111111] min-[810px]:text-[60px]">
              {missionAndStory.headline}
            </h1>

            <p className="mt-6 max-w-[700px] text-[17px] leading-[1.65] tracking-[-0.01em] text-[#6E6E73] min-[810px]:text-[19px]">
              {missionAndStory.whatDuseatIs}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/QR"
                className="inline-flex h-[48px] items-center justify-center rounded-full bg-[#0888FF] px-7 text-[15px] font-semibold tracking-[-0.02em] text-white shadow-[0_10px_28px_rgba(8,136,255,0.28)] transition-all hover:bg-[#0075E3] active:scale-[0.98]"
              >
                Download Duseat Free
              </Link>
              <Link
                href={DUSEAT_LINKS.kbInvestor}
                className="inline-flex h-[48px] items-center justify-center rounded-full border border-black/[0.08] bg-white px-6 text-[15px] font-semibold tracking-[-0.02em] text-[#111111] shadow-[0_4px_14px_rgba(0,0,0,0.03)] transition-all hover:border-black/15 hover:bg-[#F7F9FC]"
              >
                Investor Knowledge Base
              </Link>
              <Link
                href={DUSEAT_LINKS.kbAgent}
                className="inline-flex h-[48px] items-center justify-center rounded-full border border-black/[0.06] bg-transparent px-5 text-[14px] font-medium text-[#6E6E73] transition-colors hover:text-[#111111]"
              >
                For UAE Agents &rarr;
              </Link>
            </div>
          </SmoothReveal>

          {/* Key Stats Strip */}
          <SmoothReveal delay={0.12}>
            <div className="mt-14 grid grid-cols-2 gap-3.5 rounded-[28px] border border-black/[0.05] bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.035)] min-[810px]:grid-cols-4 min-[810px]:gap-0 min-[810px]:divide-x min-[810px]:divide-black/[0.06] min-[810px]:p-7">
              {keyStats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col gap-1.5 rounded-[18px] bg-[#FCFCFC] p-4 min-[810px]:rounded-none min-[810px]:bg-transparent min-[810px]:px-7 min-[810px]:py-1"
                >
                  <span className="text-[28px] font-semibold leading-none tracking-[-0.04em] text-[#111111] min-[810px]:text-[34px]">
                    {stat.value}
                  </span>
                  <span className="text-[13px] font-medium text-[#6E6E73]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </SmoothReveal>
        </div>
      </section>

      {/* 2. Numbered Editorial Story Milestones + Dubai Architectural Visual */}
      <section className="py-12 min-[810px]:py-20">
        <div className="mx-auto w-full max-w-[1200px] px-5 min-[810px]:px-10">
          <div className="grid grid-cols-1 items-start gap-10 min-[960px]:grid-cols-12 min-[960px]:gap-12">
            {/* Left Visual Column */}
            <div className="min-[960px]:sticky min-[960px]:top-28 min-[960px]:col-span-5">
              <SmoothReveal>
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0888FF]">
                  Our Story
                </p>
                <h2 className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.04em] text-[#111111] min-[810px]:text-[38px]">
                  Designed to put global investors back in control.
                </h2>
                <p className="mt-4 text-[15px] leading-[1.65] text-[#6E6E73]">
                  Built in Dubai for cross-border clarity — turning fragmented property searches
                  into structured, RERA-verified proposals without unsolicited outreach.
                </p>

                <div className="mt-7 overflow-hidden rounded-[28px] border border-black/[0.06] bg-white shadow-[0_14px_40px_rgba(0,0,0,0.06)]">
                  <div className="relative aspect-[3/2] w-full overflow-hidden">
                    <Image
                      src="/images/duseat/editorial/developer_hero_dubai.webp"
                      alt="Dubai real estate architecture representing Duseat UAE market access"
                      width={1600}
                      height={1067}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-[18px] border border-white/15 bg-black/45 px-4 py-3 text-white backdrop-blur-md">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52D1FF]">
                          Headquartered in UAE
                        </p>
                        <p className="mt-0.5 text-[13px] font-medium text-white/95">
                          Dubai, Meydan, District 11
                        </p>
                      </div>
                      <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white">
                        5 Emirates
                      </span>
                    </div>
                  </div>
                </div>
              </SmoothReveal>
            </div>

            {/* Right Numbered Milestones Column */}
            <div className="flex flex-col gap-5 min-[960px]:col-span-7">
              {storyMilestones.map((milestone, idx) => (
                <SmoothReveal key={milestone.number} delay={idx * 0.08}>
                  <article className="group rounded-[28px] border border-black/[0.05] bg-white p-7 shadow-[0_8px_30px_rgba(0,0,0,0.035)] transition-all duration-300 hover:border-[#0888FF]/20 hover:shadow-[0_14px_38px_rgba(8,136,255,0.07)] min-[810px]:p-9">
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex h-10 items-center justify-center rounded-full bg-[#0888FF]/[0.08] px-4 text-[13px] font-semibold tracking-[-0.02em] text-[#0888FF]">
                        {milestone.number} &middot; {milestone.eyebrow}
                      </span>
                      <span className="text-[12px] font-medium text-black/25">
                        Duseat Principle
                      </span>
                    </div>

                    <h3 className="mt-5 text-[24px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#111111] min-[810px]:text-[28px]">
                      {milestone.title}
                    </h3>

                    <p className="mt-3.5 text-[15px] leading-[1.7] text-[#55555A] min-[810px]:text-[16px]">
                      {milestone.body}
                    </p>

                    {milestone.note && (
                      <div className="mt-5 rounded-[18px] border border-black/[0.05] bg-[#F7FAFF] px-5 py-4">
                        <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#0888FF]">
                          Platform Role Clarification
                        </p>
                        <p className="mt-1.5 text-[14px] leading-[1.65] text-[#4A4A50]">
                          {milestone.note}
                        </p>
                      </div>
                    )}
                  </article>
                </SmoothReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Five Core Values Bento Grid */}
      <section className="py-14 min-[810px]:py-20">
        <div className="mx-auto w-full max-w-[1200px] px-5 min-[810px]:px-10">
          <SmoothReveal>
            <div className="flex flex-col justify-between gap-4 min-[810px]:flex-row min-[810px]:items-end">
              <div className="max-w-[620px]">
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0888FF]">
                  Core Values
                </p>
                <h2 className="mt-2.5 text-[30px] font-semibold leading-[1.12] tracking-[-0.04em] text-[#111111] min-[810px]:text-[42px]">
                  Built on accountability, privacy, and zero cold calls.
                </h2>
              </div>
              <p className="max-w-[360px] text-[15px] leading-[1.6] text-[#6E6E73]">
                Five non-negotiable standards governing every investor request and verified agent
                proposal on Duseat.
              </p>
            </div>
          </SmoothReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 min-[810px]:grid-cols-12">
            {coreValues.map((value, idx) => {
              const spanClass = idx < 2 ? "min-[810px]:col-span-6" : "min-[810px]:col-span-4";
              const isHighlighted = idx === 0;
              return (
                <SmoothReveal key={value.title} delay={idx * 0.06} className={spanClass}>
                  <div
                    className={`flex h-full flex-col justify-between rounded-[26px] border p-7 transition-all duration-300 ${
                      isHighlighted
                        ? "border-[#0888FF]/20 bg-gradient-to-br from-[#F4FAFF] via-white to-white shadow-[0_10px_34px_rgba(8,136,255,0.08)]"
                        : "border-black/[0.05] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.035)] hover:border-black/[0.1]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#0888FF]/[0.09] text-[#0888FF]">
                          <ValueIcon index={idx} />
                        </div>
                        <span className="text-[12px] font-semibold tabular-nums text-black/25">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-6 text-[21px] font-semibold leading-[1.22] tracking-[-0.03em] text-[#111111]">
                        {value.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.65] text-[#6E6E73]">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </SmoothReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Four Specialization Pillars + 5 UAE Emirates Covered */}
      <section className="py-14 min-[810px]:py-20">
        <div className="mx-auto w-full max-w-[1200px] px-5 min-[810px]:px-10">
          <div className="rounded-[32px] border border-black/[0.05] bg-white p-7 shadow-[0_10px_36px_rgba(0,0,0,0.035)] min-[810px]:p-12">
            <SmoothReveal>
              <div className="grid grid-cols-1 gap-8 min-[960px]:grid-cols-12 min-[960px]:items-end">
                <div className="min-[960px]:col-span-7">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0888FF]">
                    What We Specialize In
                  </p>
                  <h2 className="mt-2.5 text-[30px] font-semibold leading-[1.12] tracking-[-0.04em] text-[#111111] min-[810px]:text-[40px]">
                    Four pillars powering cross-border UAE property matching.
                  </h2>
                </div>
                <div className="min-[960px]:col-span-5">
                  <p className="text-[15px] leading-[1.65] text-[#6E6E73]">
                    Whether you are comparing off-plan developer launches or ready rental assets,
                    Duseat brings institutional clarity to both investors and RERA-licensed
                    specialists.
                  </p>
                </div>
              </div>
            </SmoothReveal>

            <div className="mt-10 grid grid-cols-1 gap-5 min-[760px]:grid-cols-2">
              {fourPillars.map((pillar, idx) => (
                <SmoothReveal key={pillar.title} delay={idx * 0.06}>
                  <div className="flex h-full flex-col rounded-[24px] border border-black/[0.05] bg-[#FCFCFC] p-6 transition-colors hover:border-[#0888FF]/25 hover:bg-[#F8FBFF] min-[810px]:p-7">
                    <span className="inline-flex w-fit rounded-full border border-black/[0.06] bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0888FF]">
                      Pillar 0{idx + 1}
                    </span>
                    <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.03em] text-[#111111]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.65] text-[#6E6E73]">
                      {pillar.description}
                    </p>
                  </div>
                </SmoothReveal>
              ))}
            </div>

            {/* 5 UAE Emirates Covered */}
            <div className="mt-12 border-t border-black/[0.06] pt-10">
              <SmoothReveal>
                <div className="flex flex-col justify-between gap-3 min-[810px]:flex-row min-[810px]:items-center">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0888FF]">
                      Geographic Coverage
                    </p>
                    <h3 className="mt-1.5 text-[24px] font-semibold tracking-[-0.03em] text-[#111111]">
                      Five UAE Emirates Covered
                    </h3>
                  </div>
                  <Link
                    href={DUSEAT_LINKS.globalInvestor}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0888FF] transition-colors hover:text-[#0075E3]"
                  >
                    <span>Explore 65 Country Investment Guides</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3.5 min-[600px]:grid-cols-2 min-[960px]:grid-cols-5">
                  {companyDetails.emiratesCovered.map((emirate, idx) => (
                    <div
                      key={emirate}
                      className="flex flex-col justify-between rounded-[20px] border border-black/[0.05] bg-[#FCFCFC] p-4 transition-all hover:border-[#0888FF]/30 hover:bg-white hover:shadow-[0_6px_20px_rgba(8,136,255,0.06)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="h-2 w-2 rounded-full bg-[#0888FF]" />
                        <span className="text-[11px] font-semibold text-black/30">
                          0{idx + 1}
                        </span>
                      </div>
                      <div className="mt-4">
                        <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111111]">
                          {emirate}
                        </p>
                        <p className="mt-1 text-[12px] leading-[1.5] text-[#6E6E73]">
                          {EMIRATE_NOTES[emirate] ?? "Verified UAE real estate specialists"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </SmoothReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Authentic Investor Voices */}
      <section className="py-12 min-[810px]:py-16">
        <div className="mx-auto w-full max-w-[1200px] px-5 min-[810px]:px-10">
          <SmoothReveal>
            <div className="flex flex-col justify-between gap-3 min-[810px]:flex-row min-[810px]:items-end">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0888FF]">
                  Verified User Feedback
                </p>
                <h2 className="mt-2 text-[28px] font-semibold leading-[1.15] tracking-[-0.04em] text-[#111111] min-[810px]:text-[36px]">
                  Trusted by investors across the UAE and worldwide.
                </h2>
              </div>
              <span className="text-[13px] font-medium text-[#6E6E73]">
                Real reviews from duseat.com &amp; UAE App Store
              </span>
            </div>
          </SmoothReveal>

          <div className="mt-8 grid grid-cols-1 gap-5 min-[760px]:grid-cols-2 min-[1024px]:grid-cols-3">
            {testimonials.slice(0, 3).map((item, idx) => (
              <SmoothReveal key={item.author} delay={idx * 0.06}>
                <figure className="flex h-full flex-col justify-between rounded-[24px] border border-black/[0.05] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.035)]">
                  <div>
                    <div className="flex items-center gap-1 text-[#FFC700]" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, sIdx) => (
                        <span key={sIdx} className="text-[14px]">
                          &#9733;
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 text-[16px] font-semibold tracking-[-0.02em] text-[#111111]">
                      {item.title}
                    </p>
                    <blockquote className="mt-2 text-[14px] leading-[1.65] text-[#6E6E73]">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-5 flex items-center justify-between border-t border-black/[0.05] pt-4 text-[13px]">
                    <span className="font-semibold text-[#111111]">{item.author}</span>
                    <span className="rounded-full bg-[#FCFCFC] px-2.5 py-0.5 text-[11px] font-medium text-[#6E6E73]">
                      {item.source}
                    </span>
                  </figcaption>
                </figure>
              </SmoothReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Corporate Transparency Card */}
      <section className="py-12 min-[810px]:py-20">
        <div className="mx-auto w-full max-w-[1200px] px-5 min-[810px]:px-10">
          <SmoothReveal>
            <div className="overflow-hidden rounded-[28px] border border-black/[0.06] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.04)]">
              {/* Top Corporate Identity Bar */}
              <div className="border-b border-black/[0.06] bg-gradient-to-r from-[#F4FAFF] via-white to-[#FCFCFC] p-7 min-[810px]:p-10">
                <div className="flex flex-col justify-between gap-6 min-[810px]:flex-row min-[810px]:items-center">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0888FF]">
                      Corporate Transparency &amp; Governance
                    </p>
                    <h2 className="mt-2 text-[28px] font-semibold leading-[1.15] tracking-[-0.04em] text-[#111111] min-[810px]:text-[34px]">
                      Operated by {companyDetails.operatorLegalName}
                    </h2>
                    <p className="mt-2 text-[14px] text-[#6E6E73]">
                      {companyDetails.stage}
                    </p>
                  </div>
                  <div className="inline-flex w-fit items-center gap-2.5 rounded-[18px] border border-[#0888FF]/20 bg-white px-5 py-3 shadow-[0_4px_16px_rgba(8,136,255,0.08)]">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0888FF]" />
                    <div className="text-left">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                        UAE Trade License
                      </p>
                      <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111111]">
                        No. {companyDetails.tradeLicenseNumber}
                      </p>
                    </div>
                  </div>
                </div>

                <dl className="mt-8 grid grid-cols-1 gap-4 min-[640px]:grid-cols-2 min-[960px]:grid-cols-4">
                  <div className="rounded-[18px] border border-black/[0.05] bg-white p-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                      Legal Operator
                    </dt>
                    <dd className="mt-1.5 text-[15px] font-semibold text-[#111111]">
                      {companyDetails.operatorLegalName}
                    </dd>
                  </div>
                  <div className="rounded-[18px] border border-black/[0.05] bg-white p-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                      Registered Office
                    </dt>
                    <dd className="mt-1.5 text-[14px] font-medium leading-[1.45] text-[#111111]">
                      {companyDetails.registeredOffice}
                    </dd>
                  </div>
                  <div className="rounded-[18px] border border-black/[0.05] bg-white p-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                      Platform Contact
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={`mailto:${companyDetails.contactEmail}`}
                        className="text-[14px] font-semibold text-[#0888FF] hover:underline"
                      >
                        {companyDetails.contactEmail}
                      </a>
                    </dd>
                  </div>
                  <div className="rounded-[18px] border border-black/[0.05] bg-white p-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                      Corporate Support
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={`mailto:${companyDetails.supportEmail}`}
                        className="text-[14px] font-semibold text-[#0888FF] hover:underline"
                      >
                        {companyDetails.supportEmail}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* What Duseat Is vs What Duseat Is Not */}
              <div className="grid grid-cols-1 divide-y divide-black/[0.06] min-[810px]:grid-cols-2 min-[810px]:divide-x min-[810px]:divide-y-0">
                <div className="p-7 min-[810px]:p-10">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-[12px] font-semibold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    <span>What Duseat Is</span>
                  </div>
                  <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.03em] text-[#111111]">
                    Technology &amp; Matchmaking Platform
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#55555A]">
                    {missionAndStory.whatDuseatIs}
                  </p>
                </div>

                <div className="bg-[#FCFCFC] p-7 min-[810px]:p-10">
                  <div className="inline-flex items-center gap-2 rounded-full bg-black/[0.06] px-3 py-1 text-[12px] font-semibold text-[#44444A]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#44444A]" />
                    <span>What Duseat Is Not</span>
                  </div>
                  <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.03em] text-[#111111]">
                    Not a Broker, Developer, or Listing Portal
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#55555A]">
                    {missionAndStory.whatDuseatIsNot}
                  </p>
                </div>
              </div>

              {/* Legal Quick Links Footer */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06] bg-white px-7 py-5 min-[810px]:px-10">
                <p className="text-[13px] text-[#6E6E73]">
                  Review our full legal disclosures, data protection practices, and cookie usage.
                </p>
                <div className="flex flex-wrap items-center gap-4 text-[13px] font-semibold">
                  <Link
                    href={DUSEAT_LINKS.terms}
                    className="text-[#0888FF] transition-colors hover:text-[#0075E3]"
                  >
                    Terms &amp; Conditions
                  </Link>
                  <Link
                    href={DUSEAT_LINKS.privacy}
                    className="text-[#0888FF] transition-colors hover:text-[#0075E3]"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href={DUSEAT_LINKS.cookies}
                    className="text-[#0888FF] transition-colors hover:text-[#0075E3]"
                  >
                    Cookie Policy
                  </Link>
                </div>
              </div>
            </div>
          </SmoothReveal>
        </div>
      </section>
    </SubpageShell>
  );
}
