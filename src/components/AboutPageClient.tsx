"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SmoothReveal } from "@/components/SmoothReveal";
import { PartnerTicker } from "@/components/PartnerTicker";
import { useTheme } from "@/components/ThemeProvider";
import { ABOUT_DATA } from "@/data/guides-and-company";
import { DUSEAT_LINKS } from "@/data/content";

const PILLAR_ACCENTS = [
  {
    bg: "bg-[#00C2CB]",
    shadow: "0 10px 26px rgba(0, 194, 203, 0.34)",
  },
  {
    bg: "bg-[#030A36] dark:bg-[#01CCD2]",
    shadow: "0 10px 26px rgba(3, 10, 54, 0.28)",
  },
  {
    bg: "bg-[#00A8B0]",
    shadow: "0 10px 26px rgba(0, 168, 176, 0.32)",
  },
  {
    bg: "bg-[#111114] dark:bg-[#00C2CB]",
    shadow: "0 10px 26px rgba(17, 17, 20, 0.25)",
  },
];

const IMPACT_ROWS = [
  {
    value: "10K+",
    title: "Global Investors",
    description:
      "Cross-border buyers across 6 continents comparing structured UAE property proposals.",
  },
  {
    value: "100%",
    title: "RERA-Vetted Agents",
    description:
      "Every advisor is checked for identity, RERA credentials, specialization, and track record.",
  },
  {
    value: "5 UAE",
    title: "Emirates Covered",
    description:
      "Dubai, Abu Dhabi, Sharjah, Ajman, and Ras Al Khaimah unified in one transparent platform.",
  },
];

const TESTIMONIAL_AVATARS: Record<string, string> = {
  "Omar Khalid": "/images/duseat/avatar-omar.webp",
  "Mohamed Youssef": "/images/duseat/avatar-mohamed.webp",
  "Khalifa Al Mansoori": "/images/duseat/avatar-khalifa.webp",
};

function PillarIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <path
            d="M4 7h16M4 12h10M4 17h7M17 15l2 2 4-4"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <path
            d="M3 21h18M5 21V7l7-4 7 4v14M9 11h2m2 0h2M9 15h2m2 0h2"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.9" />
          <path
            d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <path
            d="M12 3L4 7v5c0 5.25 3.4 9.74 8 11 4.6-1.26 8-5.75 8-11V7l-8-4z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 12l2 2 4-4"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function AboutPageClient() {
  const { isDarkTheme } = useTheme();
  const { companyDetails, missionAndStory, coreValues, fourPillars, testimonials } =
    ABOUT_DATA;

  const pillSurface = isDarkTheme
    ? "border-white/[0.1] bg-[#141418] text-white/80"
    : "border-black/[0.08] bg-white text-[#27272A]";

  const dubaiPhotoSrc = isDarkTheme
    ? "/images/hero-dubai-night.webp"
    : "/images/hero-dubai-day.webp";

  return (
    <div className="w-full pb-8">
      {/* 1. Habitline Asymmetric Split Hero + Dual Visual Collage */}
      <section className="mx-auto w-full max-w-[1200px] px-5 pt-4 min-[810px]:px-10 min-[810px]:pt-8">
        <div className="grid grid-cols-1 items-end gap-7 min-[960px]:grid-cols-12 min-[960px]:gap-7">
          {/* Left 7 Cols: Display Headline + Trust Cluster + Wide Dubai Visual */}
          <div className="flex flex-col justify-between min-[960px]:col-span-7">
            <SmoothReveal y={14}>
              {/* Eyebrow Pill */}
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium ${pillSurface}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00C2CB]" />
                  <span>About Duseat</span>
                </span>
                <span className="text-[12.5px] font-medium text-[#71717A] dark:text-white/45">
                  {companyDetails.operatorLegalName} · License #
                  {companyDetails.tradeLicenseNumber}
                </span>
              </div>

              {/* Massive Tight Habitline Display H1 */}
              <h1 className="mt-6 text-[42px] font-semibold leading-[1.02] tracking-[-0.045em] text-[#111111] dark:text-white min-[600px]:text-[56px] min-[1100px]:text-[72px]">
                <span className="block">Reversing UAE</span>
                <span className="block text-[#00C2CB]">real estate search.</span>
              </h1>

              {/* Habitline CTA + Overlapping Avatar Stack + 5 Gold Stars */}
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Link
                  href="/QR"
                  className={`inline-flex h-[48px] items-center gap-2 rounded-full px-7 text-[14.5px] font-semibold tracking-[-0.015em] text-white transition-all active:scale-[0.98] ${
                    isDarkTheme
                      ? "bg-[#00C2CB] hover:bg-[#00AEB6]"
                      : "bg-[#131515] hover:bg-black"
                  }`}
                >
                  <span>Download Free</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>

                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {[
                      "/images/duseat/avatar-omar.webp",
                      "/images/duseat/avatar-mohamed.webp",
                      "/images/duseat/avatar-khalifa.webp",
                    ].map((src, i) => (
                      <div
                        key={src}
                        className={`relative h-9 w-9 overflow-hidden rounded-full border-2 ${
                          isDarkTheme ? "border-[#09090B]" : "border-[#FCFCFC]"
                        }`}
                      >
                        <Image
                          src={src}
                          alt={`Duseat investor ${i + 1}`}
                          fill
                          sizes="36px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                    <span
                      className={`relative z-10 inline-flex h-9 min-w-[38px] items-center justify-center rounded-full border-2 bg-[#00C2CB] px-1.5 text-[10px] font-bold tracking-[-0.02em] text-white ${
                        isDarkTheme ? "border-[#09090B]" : "border-[#FCFCFC]"
                      }`}
                    >
                      10K+
                    </span>
                  </div>

                  <div className="leading-tight">
                    <div
                      className="flex items-center gap-0.5 text-[13px] text-[#FFD249]"
                      aria-label="5 out of 5 stars"
                    >
                      <span>&#9733;</span>
                      <span>&#9733;</span>
                      <span>&#9733;</span>
                      <span>&#9733;</span>
                      <span>&#9733;</span>
                    </div>
                    <p className="mt-0.5 text-[12px] font-medium text-[#71717A] dark:text-white/55">
                      Trusted worldwide
                    </p>
                  </div>
                </div>
              </div>
            </SmoothReveal>

            {/* Bottom-Left Wide Dubai Architectural Anchor Card */}
            <SmoothReveal delay={0.08} y={18}>
              <div className="relative mt-9 h-[280px] w-full overflow-hidden rounded-[26px] border border-black/[0.06] dark:border-white/[0.08] min-[640px]:h-[340px] min-[960px]:mt-11 min-[960px]:h-[360px]">
                <Image
                  src={dubaiPhotoSrc}
                  alt="Dubai waterfront architecture representing Duseat UAE real estate access"
                  fill
                  priority
                  sizes="(max-width: 960px) 100vw, 680px"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
                />
                <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-center justify-between gap-2">
                  <div className="rounded-full border border-white/20 bg-black/45 px-4 py-1.5 text-[12.5px] font-medium text-white backdrop-blur-md">
                    Dubai · Abu Dhabi · Sharjah · Ajman · RAK
                  </div>
                  <span className="rounded-full border border-white/20 bg-black/45 px-3.5 py-1.5 text-[12px] font-semibold text-[#8DF2F7] backdrop-blur-md">
                    Meydan, District 11
                  </span>
                </div>
              </div>
            </SmoothReveal>
          </div>

          {/* Right 5 Cols: Habitline Signature Elevated iPhone Bridging Over Tonal Card */}
          <div className="min-[960px]:col-span-5">
            <SmoothReveal delay={0.12} y={20}>
              <div className="relative pt-10 min-[960px]:pt-24">
                {/* Tonal Rounded Card Matching Bottom-Left Card Height */}
                <div
                  className={`relative flex h-[360px] w-full items-end justify-center overflow-visible rounded-[26px] border px-6 ${
                    isDarkTheme
                      ? "border-white/[0.08] bg-gradient-to-b from-[#131820] to-[#121215]"
                      : "border-black/[0.06] bg-gradient-to-b from-[#E5F7F8] to-[#D6EFF2]"
                  }`}
                >
                  {/* Soft ambient Duseat turquoise glow (pure radial-gradient, 0 GPU blur cost) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-0 h-[220px]"
                    style={{
                      background:
                        "radial-gradient(ellipse at center, rgba(1, 204, 210, 0.22) 0%, rgba(1, 204, 210, 0) 70%)",
                    }}
                  />

                  {/* Rising Real Duseat iPhone Mockup */}
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-10 -mt-28 w-[240px] shrink-0 min-[640px]:w-[270px] min-[960px]:-mt-36 min-[960px]:w-[286px]"
                  >
                    <Image
                      src="/images/duseat/screen-1.webp"
                      alt="Duseat mobile app deal confirmation screen"
                      width={1080}
                      height={1920}
                      priority
                      sizes="286px"
                      className="h-auto w-full select-none object-contain object-top"
                    />
                  </motion.div>
                </div>
              </div>
            </SmoothReveal>
          </div>
        </div>
      </section>

      {/* 2. Atmospheric Monochrome Developer Logo Marquee */}
      <section className="mt-14 border-y border-black/[0.06] py-2 dark:border-white/[0.07] min-[810px]:mt-20">
        <p className="pt-4 text-center text-[12px] font-semibold uppercase tracking-[0.09em] text-[#8E8E93] dark:text-white/40">
          Connecting investors with leading UAE master developers
        </p>
        <PartnerTicker />
      </section>

      {/* 3. Habitline Editorial Mission Thesis + 4-Column Pillar Grid */}
      <section className="mx-auto mt-16 w-full max-w-[1200px] px-5 min-[810px]:mt-24 min-[810px]:px-10">
        <SmoothReveal>
          <div className="max-w-[920px]">
            <span
              className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium ${pillSurface}`}
            >
              Our Mission
            </span>
            <h2 className="mt-5 text-[28px] font-semibold leading-[1.15] tracking-[-0.04em] text-[#111111] dark:text-white min-[640px]:text-[36px] min-[960px]:text-[44px]">
              Most real estate portals flood buyers with duplicate listings and
              cold calls.{" "}
              <span className="text-[#00C2CB]">
                Our mission is to put global investors back in control.
              </span>
            </h2>
            <p className="mt-5 max-w-[650px] text-[15.5px] leading-[1.65] text-[#52525B] dark:text-white/65 min-[810px]:text-[17px]">
              {missionAndStory.whyCreated}
            </p>
          </div>
        </SmoothReveal>

        {/* Habitline 4-Pillar Vertical Breathing Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 min-[640px]:grid-cols-2 min-[1040px]:grid-cols-4">
          {fourPillars.map((pillar, idx) => {
            const accent = PILLAR_ACCENTS[idx % PILLAR_ACCENTS.length];
            return (
              <SmoothReveal key={pillar.title} delay={idx * 0.06} y={16}>
                <div
                  className={`flex h-full min-h-[264px] flex-col justify-between rounded-[22px] border p-6 transition-all duration-200 min-[810px]:p-7 ${
                    isDarkTheme
                      ? "border-white/[0.08] bg-[#121215] hover:border-[#00C2CB]/35"
                      : "border-black/[0.06] bg-white hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(3,10,54,0.05)]"
                  }`}
                >
                  <div
                    style={{ boxShadow: accent.shadow }}
                    className={`flex h-11 w-11 items-center justify-center rounded-full text-white ${accent.bg}`}
                  >
                    <PillarIcon index={idx} />
                  </div>

                  <div className="mt-14">
                    <h3 className="text-[19px] font-semibold leading-[1.24] tracking-[-0.025em] text-[#111111] dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#52525B] dark:text-white/60">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </SmoothReveal>
            );
          })}
        </div>
      </section>

      {/* 4. Habitline 50/50 Story Split: Layered UI Proof Left | Narrative + 3 Checks Right */}
      <section className="mx-auto mt-20 w-full max-w-[1200px] px-5 min-[810px]:mt-28 min-[810px]:px-10">
        <div className="grid grid-cols-1 items-center gap-10 min-[960px]:grid-cols-12 min-[960px]:gap-14">
          {/* Left 6 Cols: Architectural Photo Layered with 3 Frosted Duseat UI Micro-Cards */}
          <SmoothReveal className="min-[960px]:col-span-6">
            <div className="relative h-[410px] w-full overflow-hidden rounded-[28px] border border-black/[0.06] dark:border-white/[0.08] min-[640px]:h-[450px]">
              <Image
                src="/images/hero-dubai-night.webp"
                alt="Downtown Dubai skyline reflecting verified real estate opportunities"
                fill
                sizes="(max-width: 960px) 100vw, 560px"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#050814]/80 via-[#050814]/30 to-[#050814]/25"
              />

              {/* Top-Right Compact Frosted Status Badge */}
              <div className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-[14px] border border-white/20 bg-black/45 px-3.5 py-2 text-[12px] font-semibold text-white backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#01CCD2]" />
                <span>DLD Escrow Verified</span>
              </div>

              {/* Stacked Habitline-Style Frosted UI Micro-Cards */}
              <div className="absolute inset-x-5 bottom-5 flex flex-col gap-3">
                {/* Dark Glass Proposal Card */}
                <div className="rounded-[18px] border border-white/15 bg-[#09090B]/75 p-4 text-white backdrop-blur-md">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#01CCD2]">
                      New Verified Proposal
                    </span>
                    <span className="rounded-full bg-white/12 px-2.5 py-0.5 text-[11px] font-medium text-white/85">
                      RERA Licensed
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14.5px] font-semibold tracking-[-0.015em]">
                    Dubai Marina · 2BR Waterfront · 8.1% Est. Yield
                  </p>
                </div>

                {/* Light Frosted Privacy Card */}
                <div className="flex items-center justify-between gap-3 rounded-[18px] border border-white/40 bg-white/90 px-4 py-3.5 text-[#111111] backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#00C2CB] text-white">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M3.5 8.5L6.5 11.5L12.5 4.5"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-[13.5px] font-semibold tracking-[-0.015em] text-[#111111]">
                      Zero Cold Calls · Contact Hidden Until Accepted
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SmoothReveal>

          {/* Right 6 Cols: Story Thesis + 3 Clean Check Bullets + CTA */}
          <SmoothReveal delay={0.08} className="min-[960px]:col-span-6">
            <span
              className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium ${pillSurface}`}
            >
              Why Duseat Exists
            </span>
            <h2 className="mt-4 text-[32px] font-semibold leading-[1.1] tracking-[-0.04em] text-[#111111] dark:text-white min-[810px]:text-[44px]">
              Built on accountability, privacy, and investor control.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-[#52525B] dark:text-white/65">
              {missionAndStory.whatDuseatIs}
            </p>

            <ul className="mt-6 space-y-3.5">
              {coreValues.slice(0, 3).map((val) => (
                <li
                  key={val.title}
                  className="flex items-start gap-3 text-[14.5px] leading-[1.55]"
                >
                  <span className="mt-[2px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00C2CB]/15 text-[#00A8B0] dark:text-[#01CCD2]">
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2.5 6.3L4.8 8.6L9.5 3.6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>
                    <strong className="font-semibold text-[#111111] dark:text-white">
                      {val.title}:
                    </strong>{" "}
                    <span className="text-[#52525B] dark:text-white/65">
                      {val.description}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={DUSEAT_LINKS.kbInvestor}
                className={`inline-flex h-[46px] items-center gap-2 rounded-full px-6 text-[14px] font-semibold text-white transition-all active:scale-[0.98] ${
                  isDarkTheme
                    ? "bg-[#00C2CB] hover:bg-[#00AEB6]"
                    : "bg-[#131515] hover:bg-black"
                }`}
              >
                <span>Investor Knowledge Base</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href={DUSEAT_LINKS.kbAgent}
                className={`inline-flex h-[46px] items-center rounded-full border px-5 text-[14px] font-medium transition-colors ${
                  isDarkTheme
                    ? "border-white/12 text-white/80 hover:border-white/25 hover:text-white"
                    : "border-black/10 text-[#3F3F46] hover:border-black/25 hover:text-[#111111]"
                }`}
              >
                For UAE Agents
              </Link>
            </div>
          </SmoothReveal>
        </div>
      </section>

      {/* 5. Habitline Asymmetric Impact Split: "Duseat in Numbers" */}
      <section className="mx-auto mt-20 w-full max-w-[1200px] px-5 min-[810px]:mt-28 min-[810px]:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 min-[960px]:grid-cols-12 min-[960px]:gap-14">
          {/* Left 6 Cols: 3 Borderless Habitline Metric Rows with Vertical Hairline Dividers */}
          <SmoothReveal className="flex flex-col justify-center min-[960px]:col-span-6">
            <span
              className={`inline-flex w-fit items-center rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium ${pillSurface}`}
            >
              Duseat in Numbers
            </span>
            <h2 className="mt-4 text-[32px] font-semibold leading-[1.1] tracking-[-0.04em] text-[#111111] dark:text-white min-[810px]:text-[44px]">
              Structured demand across five UAE emirates.
            </h2>

            <div className="mt-9 space-y-7">
              {IMPACT_ROWS.map((row) => (
                <div
                  key={row.title}
                  className="grid grid-cols-[96px_1px_1fr] items-center gap-5 min-[640px]:grid-cols-[118px_1px_1fr] min-[640px]:gap-6"
                >
                  <p className="text-[32px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[#00A8B0] dark:text-[#01CCD2] min-[640px]:text-[38px]">
                    {row.value}
                  </p>
                  <div
                    aria-hidden="true"
                    className="h-11 w-px bg-black/[0.1] dark:bg-white/[0.12]"
                  />
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#111111] dark:text-white">
                      {row.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-[1.5] text-[#52525B] dark:text-white/60">
                      {row.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </SmoothReveal>

          {/* Right 6 Cols: Habitline Signature Hero-Metric Horizon Card */}
          <SmoothReveal delay={0.1} className="min-[960px]:col-span-6">
            <div
              className={`relative flex h-full min-h-[430px] flex-col justify-between overflow-hidden rounded-[28px] border ${
                isDarkTheme
                  ? "border-white/[0.09] bg-[#121215]"
                  : "border-black/[0.06] bg-[#EFF2F5]"
              }`}
            >
              {/* Upper Glowing Hero Numeral */}
              <div className="relative z-10 flex flex-col items-center px-6 pt-12 text-center min-[810px]:pt-14">
                <p
                  className="text-[68px] font-semibold leading-none tracking-[-0.05em] tabular-nums text-[#00C2CB] min-[810px]:text-[84px]"
                  style={{
                    textShadow: "0 12px 36px rgba(0, 194, 203, 0.28)",
                  }}
                >
                  AED 0
                </p>
                <span
                  className={`mt-4 inline-flex items-center rounded-full border px-4 py-1.5 text-[13px] font-semibold ${
                    isDarkTheme
                      ? "border-white/[0.12] bg-[#1A1A20] text-white"
                      : "border-black/[0.06] bg-white text-[#111111]"
                  }`}
                >
                  100% Free for Property Investors
                </span>
                <p className="mt-3 max-w-[360px] text-[13.5px] leading-[1.55] text-[#52525B] dark:text-white/60">
                  Post unlimited buying briefs, compare verified offers, and
                  message RERA agents at zero platform cost.
                </p>
              </div>

              {/* Bottom-Anchored Dubai Horizon Panorama */}
              <div className="relative mt-6 h-[200px] w-full min-[810px]:h-[225px]">
                <Image
                  src={dubaiPhotoSrc}
                  alt="Dubai coastline horizon"
                  fill
                  unoptimized
                  sizes="(max-width: 960px) 100vw, 560px"
                  className="object-cover object-[50%_58%]"
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[90px] bg-gradient-to-b ${
                    isDarkTheme
                      ? "from-[#121215] via-[#121215]/75 to-transparent"
                      : "from-[#EFF2F5] via-[#EFF2F5]/75 to-transparent"
                  }`}
                />
              </div>
            </div>
          </SmoothReveal>
        </div>
      </section>

      {/* 6. Habitline White Dotted-Grid Surface: Corporate Governance, Role Clarity & Real Voices */}
      <section className="mx-auto mt-20 w-full max-w-[1200px] px-5 min-[810px]:mt-28 min-[810px]:px-10">
        <SmoothReveal>
          <div
            style={{
              backgroundImage: isDarkTheme
                ? "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)"
                : "radial-gradient(rgba(17,17,17,0.09) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
            className={`rounded-[32px] border px-6 py-12 min-[810px]:px-12 min-[810px]:py-16 ${
              isDarkTheme
                ? "border-white/[0.08] bg-[#121215]"
                : "border-black/[0.06] bg-white"
            }`}
          >
            {/* Centered Header */}
            <div className="mx-auto max-w-[660px] text-center">
              <span
                className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium ${pillSurface}`}
              >
                Governance &amp; Trust
              </span>
              <h2 className="mt-4 text-[30px] font-semibold leading-[1.12] tracking-[-0.04em] text-[#111111] dark:text-white min-[810px]:text-[42px]">
                Operated with full UAE regulatory clarity.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#52525B] dark:text-white/60">
                {companyDetails.stage}
              </p>
            </div>

            {/* Clean 4-Column Corporate Registry Hairline Strip */}
            <dl className="mt-12 grid grid-cols-1 gap-6 border-y border-black/[0.08] py-7 dark:border-white/[0.08] min-[640px]:grid-cols-2 min-[960px]:grid-cols-4">
              <div>
                <dt className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#8E8E93] dark:text-white/45">
                  Legal Operator
                </dt>
                <dd className="mt-1.5 text-[16px] font-semibold text-[#111111] dark:text-white">
                  {companyDetails.operatorLegalName}
                </dd>
              </div>
              <div>
                <dt className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#8E8E93] dark:text-white/45">
                  UAE Trade License
                </dt>
                <dd className="mt-1.5 text-[16px] font-semibold tabular-nums text-[#00A8B0] dark:text-[#01CCD2]">
                  No. {companyDetails.tradeLicenseNumber}
                </dd>
              </div>
              <div>
                <dt className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#8E8E93] dark:text-white/45">
                  Registered Office
                </dt>
                <dd className="mt-1.5 text-[14.5px] font-medium leading-[1.45] text-[#111111] dark:text-white/85">
                  Dubai, Meydan, District 11
                </dd>
              </div>
              <div>
                <dt className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#8E8E93] dark:text-white/45">
                  Direct Contact
                </dt>
                <dd className="mt-1.5 flex flex-col gap-0.5 text-[14px] font-semibold">
                  <a
                    href={`mailto:${companyDetails.contactEmail}`}
                    className="text-[#00A8B0] hover:underline dark:text-[#01CCD2]"
                  >
                    {companyDetails.contactEmail}
                  </a>
                  <a
                    href={`mailto:${companyDetails.supportEmail}`}
                    className="text-[13px] font-medium text-[#71717A] hover:underline dark:text-white/55"
                  >
                    {companyDetails.supportEmail}
                  </a>
                </dd>
              </div>
            </dl>

            {/* Clean 2-Column Role Clarity (What Duseat Is vs What Duseat Is Not) */}
            <div className="mt-10 grid grid-cols-1 gap-8 min-[810px]:grid-cols-2 min-[810px]:gap-12">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#00A8B0] dark:text-[#01CCD2]">
                  What Duseat Is
                </p>
                <h3 className="mt-2 text-[20px] font-semibold tracking-[-0.025em] text-[#111111] dark:text-white">
                  Technology &amp; Matchmaking Platform
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#52525B] dark:text-white/65">
                  {missionAndStory.whatDuseatIs}
                </p>
              </div>

              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#71717A] dark:text-white/45">
                  What Duseat Is Not
                </p>
                <h3 className="mt-2 text-[20px] font-semibold tracking-[-0.025em] text-[#111111] dark:text-white">
                  Not a Broker, Developer, or Listing Portal
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#52525B] dark:text-white/65">
                  {missionAndStory.whatDuseatIsNot}
                </p>
              </div>
            </div>

            {/* Verified Investor Voices Row (Habitline Clean Portrait Row Style) */}
            <div className="mt-12 border-t border-black/[0.08] pt-10 dark:border-white/[0.08]">
              <div className="grid grid-cols-1 gap-8 min-[810px]:grid-cols-3">
                {testimonials.slice(0, 3).map((item) => {
                  const avatar = TESTIMONIAL_AVATARS[item.author];
                  return (
                    <figure key={item.author} className="flex flex-col justify-between">
                      <div>
                        <div
                          className="flex items-center gap-0.5 text-[13px] text-[#FFD249]"
                          aria-label="5 out of 5 stars"
                        >
                          <span>&#9733;</span>
                          <span>&#9733;</span>
                          <span>&#9733;</span>
                          <span>&#9733;</span>
                          <span>&#9733;</span>
                        </div>
                        <blockquote className="mt-3 text-[14.5px] leading-[1.65] text-[#27272A] dark:text-white/80">
                          &ldquo;{item.quote}&rdquo;
                        </blockquote>
                      </div>

                      <figcaption className="mt-5 flex items-center gap-3">
                        {avatar && (
                          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-black/[0.08] dark:border-white/[0.12]">
                            <Image
                              src={avatar}
                              alt={item.author}
                              fill
                              sizes="36px"
                              className="object-cover"
                            />
                          </div>
                        )}
                        <div className="leading-tight">
                          <p className="text-[13.5px] font-semibold text-[#111111] dark:text-white">
                            {item.author}
                          </p>
                          <p className="mt-0.5 text-[12px] text-[#71717A] dark:text-white/45">
                            Verified · {item.source}
                          </p>
                        </div>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>

            {/* Habitline Dotted-Container Closer */}
            <div className="mt-12 flex flex-col items-center border-t border-black/[0.08] pt-10 text-center dark:border-white/[0.08]">
              <p className="max-w-[520px] text-[18px] font-semibold leading-[1.35] tracking-[-0.025em] text-[#111111] dark:text-white min-[810px]:text-[21px]">
                Review our full legal disclosures, privacy standards, and
                verified partner directories.
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13.5px] font-semibold">
                <Link
                  href={DUSEAT_LINKS.developerList}
                  className="text-[#00A8B0] transition-colors hover:underline dark:text-[#01CCD2]"
                >
                  UAE Developers
                </Link>
                <Link
                  href={DUSEAT_LINKS.globalInvestor}
                  className="text-[#00A8B0] transition-colors hover:underline dark:text-[#01CCD2]"
                >
                  Global Investor Hub
                </Link>
                <Link
                  href={DUSEAT_LINKS.terms}
                  className="text-[#52525B] transition-colors hover:text-[#111111] dark:text-white/65 dark:hover:text-white"
                >
                  Terms &amp; Conditions
                </Link>
                <Link
                  href={DUSEAT_LINKS.privacy}
                  className="text-[#52525B] transition-colors hover:text-[#111111] dark:text-white/65 dark:hover:text-white"
                >
                  Privacy Policy
                </Link>
                <Link
                  href={DUSEAT_LINKS.cookies}
                  className="text-[#52525B] transition-colors hover:text-[#111111] dark:text-white/65 dark:hover:text-white"
                >
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
        </SmoothReveal>
      </section>
    </div>
  );
}
