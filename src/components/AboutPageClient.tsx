"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SmoothReveal } from "@/components/SmoothReveal";
import { PartnerTicker } from "@/components/PartnerTicker";
import { useTheme } from "@/components/ThemeProvider";
import { ABOUT_DATA } from "@/data/guides-and-company";
import { DUSEAT_LINKS } from "@/data/content";

const TESTIMONIAL_AVATARS: Record<string, string> = {
  "Omar Khalid": "/images/duseat/avatar-omar.webp",
  "Mohamed Youssef": "/images/duseat/avatar-mohamed.webp",
  "Khalifa Al Mansoori": "/images/duseat/avatar-khalifa.webp",
};

function PillarIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
          <path
            d="M4 7h16M4 12h10M4 17h7M17 15l2 2 4-4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
          <path
            d="M3 21h18M5 21V7l7-4 7 4v14M9 11h2m2 0h2M9 15h2m2 0h2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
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
  }
}

export function AboutPageClient() {
  const { isDarkTheme } = useTheme();
  const { companyDetails, missionAndStory, coreValues, fourPillars, testimonials } =
    ABOUT_DATA;

  const dubaiPhotoSrc = isDarkTheme
    ? "/images/hero-dubai-night.webp"
    : "/images/hero-dubai-day.webp";

  const surfaceCard = isDarkTheme
    ? "border-white/[0.08] bg-[#121215]"
    : "border-black/[0.06] bg-white";

  return (
    <div className="w-full pb-12">
      {/* 1. Kendi-Exact Breadcrumb + Centered Editorial Header */}
      <section className="mx-auto w-full max-w-[1200px] px-5 pt-6 min-[810px]:px-10 min-[810px]:pt-10">
        <SmoothReveal y={14}>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[13.5px] font-medium tracking-[-0.015em] text-[#71717A] dark:text-white/45"
          >
            <Link
              href="/"
              className="transition-colors hover:text-[#111111] dark:hover:text-white"
            >
              Home
            </Link>
            <span aria-hidden="true">&rsaquo;</span>
            <span className="text-[#111111] dark:text-white">About</span>
          </nav>

          <div className="mx-auto mt-10 max-w-[600px] text-center min-[810px]:mt-14">
            <h1 className="text-[34px] font-semibold leading-[1.08] tracking-[-0.038em] text-[#111111] dark:text-white min-[640px]:text-[42px] min-[960px]:text-[48px]">
              Reversing UAE
              <br />
              real estate search
            </h1>

            <p className="mt-5 text-[15.5px] font-normal leading-[1.6] tracking-[-0.012em] text-[#52525B] dark:text-white/65 min-[810px]:text-[16.5px]">
              {missionAndStory.whatDuseatIs}
            </p>
          </div>
        </SmoothReveal>

        {/* 2. Kendi-Exact 2x2 Architectural Bento Mosaic (3 Tiles, 12px Tight Gap) */}
        <div className="mt-12 grid grid-cols-1 gap-[12px] min-[900px]:mt-14 min-[900px]:h-[500px] min-[900px]:grid-cols-2">
          {/* Left Tall Architectural Photo Tile (Spans 2 Rows) */}
          <motion.div
            initial={{ opacity: 0.001, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative h-[320px] overflow-hidden rounded-[16px] border min-[900px]:row-span-2 min-[900px]:h-full ${surfaceCard}`}
          >
            <Image
              src={dubaiPhotoSrc}
              alt="Dubai skyline representing verified UAE real estate access via Duseat"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 594px"
              className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[130px] bg-gradient-to-t from-black/70 via-black/25 to-transparent"
            />
            <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-center justify-between gap-2 text-[12.5px] font-medium text-white">
              <span>Dubai &middot; Abu Dhabi &middot; Sharjah &middot; Ajman &middot; RAK</span>
              <span className="text-white/75">Meydan, District 11</span>
            </div>
          </motion.div>

          {/* Right Top Tile: Real Duseat App Preview + Verified Traction */}
          <motion.div
            initial={{ opacity: 0.001, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative flex h-[244px] items-stretch justify-between overflow-hidden rounded-[16px] border px-6 pt-6 transition-colors duration-200 hover:border-black/[0.14] dark:hover:border-white/[0.16] min-[900px]:h-auto ${surfaceCard}`}
          >
            <div className="flex max-w-[260px] flex-col justify-between pb-6">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#00A8B0] dark:text-[#01CCD2]">
                  Active Platform
                </p>
                <p className="mt-2 text-[34px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[#111111] dark:text-white min-[1040px]:text-[38px]">
                  10,000+
                </p>
                <p className="mt-1.5 text-[14px] font-medium text-[#52525B] dark:text-white/65">
                  Global investors comparing UAE offers
                </p>
              </div>

              <div className="flex items-center gap-2 text-[13px] font-medium text-[#52525B] dark:text-white/60">
                <span className="text-[#FFD249]" aria-hidden="true">
                  &#9733;&#9733;&#9733;&#9733;&#9733;
                </span>
                <span>4.9 &middot; iOS &amp; Android</span>
              </div>
            </div>

            <div className="relative flex w-[144px] shrink-0 items-start justify-end pt-1 min-[520px]:w-[168px]">
              <Image
                src="/images/duseat/screen-1.webp"
                alt="Duseat mobile app deal confirmation screen"
                width={800}
                height={1422}
                unoptimized
                priority
                className="h-auto w-full select-none object-contain object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5"
              />
            </div>
          </motion.div>

          {/* Right Bottom Tile: Contrast Dark Bento Tile (Exact Website DarkBentoSection Token) */}
          <motion.div
            initial={{ opacity: 0.001, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className={`flex flex-col justify-between rounded-[16px] border p-6 text-white ${
              isDarkTheme
                ? "border-white/[0.1] bg-[#16171C]"
                : "border-black/[0.08] bg-[#111114]"
            }`}
          >
            <div className="flex items-center justify-between gap-4 text-[12.5px] font-medium text-white/55">
              <span>{companyDetails.operatorLegalName}</span>
              <span className="tabular-nums text-white/75">
                License #{companyDetails.tradeLicenseNumber}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[36px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[#01CCD2] min-[1040px]:text-[42px]">
                  AED 0
                </p>
                <p className="mt-2 text-[15px] font-semibold tracking-[-0.015em] text-white">
                  100% Free for Property Investors
                </p>
                <p className="mt-1 max-w-[340px] text-[13.5px] leading-[1.5] text-white/60">
                  Post unlimited buying briefs, compare verified offers side by
                  side, and keep your phone number private.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Kendi-Exact Centered Editorial Manifesto (max 580px) + Clean CTA Card */}
      <section className="mx-auto mt-16 w-full max-w-[620px] px-5 min-[810px]:mt-24">
        <SmoothReveal y={16}>
          <h2 className="text-[24px] font-semibold leading-[1.22] tracking-[-0.032em] text-[#111111] dark:text-white min-[810px]:text-[28px]">
            Built on transparency, RERA accountability, and investor control.
          </h2>

          <p className="mt-5 text-[16px] font-normal leading-[1.68] tracking-[-0.012em] text-[#52525B] dark:text-white/68">
            {missionAndStory.whyCreated}
          </p>

          <p className="mt-4 text-[16px] font-normal leading-[1.68] tracking-[-0.012em] text-[#52525B] dark:text-white/68">
            {missionAndStory.whatDuseatIsNot}
          </p>

          {/* Compact Core Principles Hairline List */}
          <ul className="mt-8 divide-y divide-black/[0.07] border-y border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08]">
            {coreValues.slice(0, 3).map((val) => (
              <li
                key={val.title}
                className="flex items-start gap-3 py-4 text-[14.5px] leading-[1.58]"
              >
                <span className="mt-[3px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#00C2CB]/15 text-[#00A8B0] dark:text-[#01CCD2]">
                  <svg
                    width="10"
                    height="10"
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

          {/* Kendi Clean Rounded In-Flow Action Card */}
          <div
            className={`mt-9 rounded-[14px] border p-6 min-[810px]:p-7 ${surfaceCard}`}
          >
            <h3 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.028em] text-[#111111] dark:text-white min-[810px]:text-[22px]">
              Ready to receive verified UAE offers with zero cold calls?
            </h3>
            <p className="mt-2 text-[14.5px] leading-[1.55] text-[#52525B] dark:text-white/60">
              Start free on iOS and Android or reach our team directly at{" "}
              <a
                href={`mailto:${companyDetails.contactEmail}`}
                className="font-medium text-[#00A8B0] hover:underline dark:text-[#01CCD2]"
              >
                {companyDetails.contactEmail}
              </a>
              .
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/QR"
                className="inline-flex h-[42px] items-center gap-2 rounded-[8px] bg-[#00C2CB] px-5 text-[14px] font-semibold tracking-[-0.015em] text-[#041214] transition-colors hover:bg-[#01CCD2] active:scale-[0.98]"
              >
                <span>Download Duseat</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href={DUSEAT_LINKS.kbInvestor}
                className={`inline-flex h-[42px] items-center rounded-[8px] border px-4 text-[13.5px] font-medium transition-colors ${
                  isDarkTheme
                    ? "border-white/[0.12] text-white/80 hover:border-white/25 hover:text-white"
                    : "border-black/[0.1] text-[#27272A] hover:border-black/25 hover:text-[#111111]"
                }`}
              >
                Investor Guide
              </Link>
              <Link
                href={DUSEAT_LINKS.kbAgent}
                className={`inline-flex h-[42px] items-center rounded-[8px] border px-4 text-[13.5px] font-medium transition-colors ${
                  isDarkTheme
                    ? "border-white/[0.12] text-white/80 hover:border-white/25 hover:text-white"
                    : "border-black/[0.1] text-[#27272A] hover:border-black/25 hover:text-[#111111]"
                }`}
              >
                For UAE Agents
              </Link>
            </div>
          </div>
        </SmoothReveal>
      </section>

      {/* 4. Kendi-Exact Split-Header + 2x2 Architectural Pillars Grid */}
      <section className="mx-auto mt-20 w-full max-w-[1200px] px-5 min-[810px]:mt-28 min-[810px]:px-10">
        <SmoothReveal>
          <div className="flex flex-col justify-between gap-4 border-t border-black/[0.08] pt-12 dark:border-white/[0.08] min-[810px]:flex-row min-[810px]:items-end">
            <h2 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[34px]">
              Built on four core pillars
            </h2>
            <p className="max-w-[380px] text-[15px] leading-[1.55] text-[#52525B] dark:text-white/60">
              One request-driven workflow connecting global capital with
              RERA-verified specialists across five emirates.
            </p>
          </div>
        </SmoothReveal>

        <div className="mt-8 grid grid-cols-1 gap-[12px] min-[760px]:grid-cols-2">
          {fourPillars.map((pillar, idx) => (
            <SmoothReveal key={pillar.title} delay={idx * 0.05} y={14}>
              <div
                className={`group flex h-full flex-col justify-between rounded-[14px] border p-6 transition-all duration-200 hover:-translate-y-0.5 min-[810px]:p-7 ${
                  isDarkTheme
                    ? "border-white/[0.08] bg-[#121215] hover:border-[#00C2CB]/35"
                    : "border-black/[0.06] bg-white hover:border-[#00C2CB]/45 hover:shadow-[0_10px_28px_rgba(0,0,0,0.04)]"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-[10px] transition-colors ${
                      isDarkTheme
                        ? "bg-[#1A1A20] text-[#01CCD2] group-hover:bg-[#00C2CB]/15"
                        : "bg-[#F4F5F7] text-[#00A8B0] group-hover:bg-[#00C2CB]/12"
                    }`}
                  >
                    <PillarIcon index={idx} />
                  </span>
                  <span className="text-[12.5px] font-semibold tabular-nums tracking-[0.04em] text-[#8E8E93] dark:text-white/35">
                    0{idx + 1}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="text-[19px] font-semibold leading-[1.24] tracking-[-0.025em] text-[#111111] dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#52525B] dark:text-white/60">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </SmoothReveal>
          ))}
        </div>
      </section>

      {/* 5. Verified Investor Voices (Kendi Portrait Frame Expand Micro-Interaction) */}
      <section className="mx-auto mt-20 w-full max-w-[1200px] px-5 min-[810px]:mt-24 min-[810px]:px-10">
        <SmoothReveal>
          <div className="flex flex-col justify-between gap-4 border-t border-black/[0.08] pt-12 dark:border-white/[0.08] min-[810px]:flex-row min-[810px]:items-end">
            <h2 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#111111] dark:text-white min-[810px]:text-[34px]">
              Trusted by global investors
            </h2>
            <p className="max-w-[360px] text-[15px] leading-[1.55] text-[#52525B] dark:text-white/60">
              Verified feedback from international buyers using Duseat to
              evaluate Dubai and UAE opportunities.
            </p>
          </div>
        </SmoothReveal>

        <div className="mt-8 grid grid-cols-1 gap-[12px] min-[810px]:grid-cols-3">
          {testimonials.slice(0, 3).map((item, idx) => {
            const avatar = TESTIMONIAL_AVATARS[item.author];
            return (
              <SmoothReveal key={item.author} delay={idx * 0.05} y={14}>
                <figure
                  className={`group flex h-full flex-col justify-between rounded-[14px] border p-6 transition-colors duration-200 ${
                    isDarkTheme
                      ? "border-white/[0.08] bg-[#121215] hover:border-white/[0.16]"
                      : "border-black/[0.06] bg-white hover:border-black/[0.14]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        {avatar && (
                          <div
                            className={`relative h-[46px] w-[46px] shrink-0 overflow-hidden rounded-[10px] border p-[2px] transition-all duration-300 group-hover:p-0 ${
                              isDarkTheme
                                ? "border-white/[0.12] bg-[#1A1A20]"
                                : "border-black/[0.08] bg-[#F5F5F7]"
                            }`}
                          >
                            <div className="relative h-full w-full overflow-hidden rounded-[8px]">
                              <Image
                                src={avatar}
                                alt={item.author}
                                fill
                                sizes="46px"
                                className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                              />
                            </div>
                          </div>
                        )}
                        <div className="leading-tight">
                          <figcaption className="text-[14.5px] font-semibold tracking-[-0.015em] text-[#111111] dark:text-white">
                            {item.author}
                          </figcaption>
                          <p className="mt-0.5 text-[12px] text-[#71717A] dark:text-white/45">
                            Verified &middot; {item.source}
                          </p>
                        </div>
                      </div>

                      <div
                        role="img"
                        className="flex items-center gap-0.5 text-[12.5px] text-[#FFD249]"
                        aria-label="5 out of 5 stars"
                      >
                        <span>&#9733;</span>
                        <span>&#9733;</span>
                        <span>&#9733;</span>
                        <span>&#9733;</span>
                        <span>&#9733;</span>
                      </div>
                    </div>

                    <blockquote className="mt-5 text-[15px] leading-[1.65] tracking-[-0.012em] text-[#52525B] dark:text-white/70">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>
                </figure>
              </SmoothReveal>
            );
          })}
        </div>
      </section>

      {/* 6. Monochrome UAE Developer Marquee + Clean 4-Column Corporate Registry Strip */}
      <section className="mt-16 border-t border-black/[0.06] pt-6 dark:border-white/[0.07] min-[810px]:mt-24">
        <p className="pt-2 text-center text-[12px] font-semibold uppercase tracking-[0.09em] text-[#8E8E93] dark:text-white/40">
          Connecting investors with leading UAE master developers
        </p>
        <PartnerTicker />
      </section>

      <section className="mx-auto mt-10 w-full max-w-[1200px] px-5 min-[810px]:px-10">
        <dl className="grid grid-cols-1 gap-6 border-y border-black/[0.08] py-7 dark:border-white/[0.08] min-[640px]:grid-cols-2 min-[960px]:grid-cols-4">
          <div>
            <dt className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#8E8E93] dark:text-white/45">
              Legal Operator
            </dt>
            <dd className="mt-1.5 text-[15.5px] font-semibold text-[#111111] dark:text-white">
              {companyDetails.operatorLegalName}
            </dd>
          </div>
          <div>
            <dt className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#8E8E93] dark:text-white/45">
              UAE Trade License
            </dt>
            <dd className="mt-1.5 text-[15.5px] font-semibold tabular-nums text-[#00A8B0] dark:text-[#01CCD2]">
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

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-[13px] font-medium">
          <p className="text-[#71717A] dark:text-white/45">
            {companyDetails.stage}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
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
              Global Investors
            </Link>
            <Link
              href={DUSEAT_LINKS.globalAgents}
              className="text-[#00A8B0] transition-colors hover:underline dark:text-[#01CCD2]"
            >
              Global Agents
            </Link>
            <Link
              href={DUSEAT_LINKS.terms}
              className="text-[#52525B] transition-colors hover:text-[#111111] dark:text-white/60 dark:hover:text-white"
            >
              Terms
            </Link>
            <Link
              href={DUSEAT_LINKS.privacy}
              className="text-[#52525B] transition-colors hover:text-[#111111] dark:text-white/60 dark:hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href={DUSEAT_LINKS.cookies}
              className="text-[#52525B] transition-colors hover:text-[#111111] dark:text-white/60 dark:hover:text-white"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
