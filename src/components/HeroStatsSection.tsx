"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { DUSEAT_LINKS } from "@/data/content";
import { DownloadButton } from "./DownloadButton";

type ViewportTier = "xl" | "lg" | "tablet" | "mobile";

function useViewportTier(): ViewportTier {
  const [tier, setTier] = useState<ViewportTier>("xl");

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w >= 1440) setTier("xl");
      else if (w >= 1200) setTier("lg");
      else if (w >= 810) setTier("tablet");
      else setTier("mobile");
    };
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  return tier;
}

function StarIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="#FFD249"
      aria-hidden="true"
      className="h-[17px] w-[17px] shrink-0"
    >
      <path d="M12 2.25l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.14l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z" />
    </svg>
  );
}

interface StorePillProps {
  href: string;
  iconSrc: string;
  label: string;
  rating: string;
}

function StorePill({ href, iconSrc, label, rating }: StorePillProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="smooth-corner group flex h-[52px] w-full max-w-[300px] items-center justify-between rounded-[14px] border border-black/10 bg-white/80 px-4 py-2.5 transition-all duration-150 hover:border-[#00C2CB]/55 hover:bg-[#F3FDFE] active:scale-[0.98] dark:border-white/15 dark:bg-white/[0.04] dark:hover:border-[#00C2CB]/55 dark:hover:bg-white/[0.08] min-[810px]:w-[220px] min-[1200px]:w-[260px] min-[1440px]:w-[300px]"
    >
      <span className="flex items-center gap-2.5">
        <Image
          src={iconSrc}
          alt=""
          width={30}
          height={30}
          unoptimized
          loading="eager"
          className="h-[24px] w-[24px] shrink-0 object-contain transition-[filter] duration-300 dark:invert"
        />
        <span className="font-hauss text-[17px] font-normal leading-[1.2] tracking-[-0.04em] text-black dark:text-white min-[810px]:text-[18px] min-[1440px]:text-[20px]">
          {label}
        </span>
      </span>
      <span className="flex items-center gap-1.5">
        <StarIcon />
        <span className="font-hauss text-[16px] font-normal leading-none tracking-[-0.05em] text-black dark:text-white min-[1440px]:text-[18px]">
          {rating}
        </span>
      </span>
    </a>
  );
}

// Preserves FinTap's exact 3D tilted hero phone geometry and scroll-scrubbed animation
const TIER_SPECS = {
  xl: {
    sectionHeight: 1520,
    phoneBoxTop: 531,
    phoneBoxHeight: 835,
    imgWidth: 1248,
    imgHeight: 2458,
    scrollRange: [0, 465] as [number, number],
    x: [0, -400] as [number, number],
    y: [-260, 0] as [number, number],
    scale: [0.7, 0.25] as [number, number],
    rotateX: [40, 0] as [number, number],
    statsScrollRange: [130, 450] as [number, number],
    statsTop: 1042,
    statsLeft: "66%",
    statsScale: [0.55, 1] as [number, number],
    statsRotateX: [40, 0] as [number, number],
    statsOpacity: [1, 1] as [number, number],
    statsY: [0, 0] as [number, number],
  },
  lg: {
    sectionHeight: 1500,
    phoneBoxTop: 548,
    phoneBoxHeight: 844,
    imgWidth: 1160,
    imgHeight: 2285,
    scrollRange: [0, 465] as [number, number],
    x: [0, -300] as [number, number],
    y: [-320, 0] as [number, number],
    scale: [0.7, 0.25] as [number, number],
    rotateX: [40, 0] as [number, number],
    statsScrollRange: [130, 450] as [number, number],
    statsTop: 1083,
    statsLeft: "68%",
    statsScale: [0.55, 1] as [number, number],
    statsRotateX: [40, 0] as [number, number],
    statsOpacity: [1, 1] as [number, number],
    statsY: [0, 0] as [number, number],
  },
  tablet: {
    sectionHeight: 1340,
    phoneBoxTop: 451,
    phoneBoxHeight: 835,
    imgWidth: 838,
    imgHeight: 1652,
    scrollRange: [0, 420] as [number, number],
    x: [0, -240] as [number, number],
    y: [-230, 0] as [number, number],
    scale: [0.7, 0.3] as [number, number],
    rotateX: [30, 0] as [number, number],
    statsScrollRange: [110, 410] as [number, number],
    statsTop: 933,
    statsLeft: "68%",
    statsScale: [0.55, 1] as [number, number],
    statsRotateX: [40, 0] as [number, number],
    statsOpacity: [1, 1] as [number, number],
    statsY: [0, 0] as [number, number],
  },
  mobile: {
    sectionHeight: 1580,
    phoneBoxTop: 404,
    phoneBoxHeight: 762,
    imgWidth: 390,
    imgHeight: 768,
    scrollRange: [0, 480] as [number, number],
    x: [0, 0] as [number, number],
    y: [-170, 100] as [number, number],
    scale: [1.1, 0.9] as [number, number],
    rotateX: [40, 0] as [number, number],
    statsScrollRange: [340, 740] as [number, number],
    statsTop: 1279,
    statsLeft: "50%",
    statsScale: [0.6, 1] as [number, number],
    statsRotateX: [0, 0] as [number, number],
    statsOpacity: [0, 1] as [number, number],
    statsY: [-70, 0] as [number, number],
  },
} as const;

export function HeroStatsSection() {
  const tier = useViewportTier();
  const spec = TIER_SPECS[tier];

  const { scrollY } = useScroll();

  const rawPhoneX = useTransform(scrollY, spec.scrollRange, spec.x);
  const rawPhoneY = useTransform(scrollY, spec.scrollRange, spec.y);
  const rawPhoneScale = useTransform(scrollY, spec.scrollRange, spec.scale);
  const rawPhoneRotateX = useTransform(scrollY, spec.scrollRange, spec.rotateX);

  const phoneSpring = { stiffness: 1000, damping: 80, mass: 0.1 };
  const phoneX = useSpring(rawPhoneX, phoneSpring);
  const phoneY = useSpring(rawPhoneY, phoneSpring);
  const phoneScale = useSpring(rawPhoneScale, phoneSpring);
  const phoneRotateX = useSpring(rawPhoneRotateX, phoneSpring);

  const rawStatsScale = useTransform(scrollY, spec.statsScrollRange, spec.statsScale);
  const rawStatsRotateX = useTransform(scrollY, spec.statsScrollRange, spec.statsRotateX);
  const rawStatsOpacity = useTransform(scrollY, spec.statsScrollRange, spec.statsOpacity);
  const rawStatsY = useTransform(scrollY, spec.statsScrollRange, spec.statsY);

  const statsSpring = { stiffness: 600, damping: 60, mass: 0.4 };
  const statsScale = useSpring(rawStatsScale, statsSpring);
  const statsRotateX = useSpring(rawStatsRotateX, statsSpring);
  const statsOpacity = useSpring(rawStatsOpacity, statsSpring);
  const statsY = useSpring(rawStatsY, statsSpring);

  return (
    <section
      className="relative h-[1580px] w-full overflow-x-clip min-[810px]:h-[1340px] min-[1200px]:h-[1500px] min-[1440px]:h-[1520px]"
      aria-label="Duseat Hero and Download Statistics"
    >
      {/* Retina Dubai Hero Backdrops — Sunlit Burj Al Arab Coastline (Light) & Midnight Burj Khalifa Reflections (Dark) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[820px] overflow-hidden min-[810px]:h-[960px]"
        aria-hidden="true"
      >
        {/* Light Mode Hero (LCP Primary) */}
        <picture className="absolute inset-0 block h-full w-full dark:hidden">
          <source media="(min-width: 768px)" srcSet="/images/hero-dubai-day.webp" />
          <img
            src="/images/hero-dubai-day-mobile.webp"
            alt=""
            width={1920}
            height={1280}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[34%_44%] min-[768px]:object-[50%_46%]"
          />
        </picture>

        {/* Dark Mode Hero (lazy-loaded so Light Mode never wastes bandwidth on hidden backdrop) */}
        <picture className="absolute inset-0 hidden h-full w-full dark:block">
          <source media="(min-width: 768px)" srcSet="/images/hero-dubai-night.webp" />
          <img
            src="/images/hero-dubai-night-mobile.webp"
            alt=""
            width={1920}
            height={1280}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[55%_42%] min-[768px]:object-[50%_42%]"
          />
        </picture>

        {/* Light Mode Top Sky Scrim: keeps white Chrom navbar, headline & subtitle razor-sharp over sky & Burj Al Arab sail while preserving vivid turquoise Gulf below */}
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(4, 24, 48, 0.46) 0%, rgba(4, 28, 56, 0.34) 44%, rgba(4, 30, 58, 0.14) 68%, rgba(4, 30, 58, 0) 100%)",
          }}
        />

        {/* Dark Mode Twilight Scrim: enhances sky readability & melts water reflections seamlessly into #09090B */}
        <div
          className="absolute inset-0 hidden dark:block"
          style={{
            background:
              "linear-gradient(180deg, rgba(3, 10, 26, 0.44) 0%, rgba(3, 12, 28, 0.16) 44%, rgba(9, 9, 11, 0.34) 76%, rgba(9, 9, 11, 0.92) 100%)",
          }}
        />

        {/* Subtle Duseat #01CCD2 Luminous Aura behind the Rising Hero Phone (pure radial-gradient, 0 GPU blur cost) */}
        <div
          className="absolute left-1/2 top-[300px] h-[520px] w-[460px] -translate-x-1/2 rounded-full min-[810px]:top-[320px] min-[810px]:h-[620px] min-[810px]:w-[680px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(1, 204, 210, 0.2) 0%, rgba(1, 204, 210, 0.08) 38%, rgba(1, 204, 210, 0) 70%)",
          }}
        />

        {/* Curved Horizon Bowl Transition (#FCFCFC in Light, Seamless Obsidian #09090B in Dark) */}
        <div className="absolute -bottom-[24px] -left-[8%] right-[-8%] h-[210px] text-[#FCFCFC] transition-colors duration-500 dark:text-[#09090B] min-[810px]:-bottom-[32px] min-[810px]:h-[330px] min-[810px]:blur-[24px]">
          <svg
            viewBox="0 0 1920 530"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              fill="currentColor"
              d="M0 0v530h1920V0C1267.73 332.947 347.537 138.728 0 0"
            />
          </svg>
        </div>

        {/* Light Mode Only: Soft Dreamy White Cloud Mist gently kissing the curved horizon */}
        <div className="absolute -bottom-[14px] inset-x-[-6%] h-[110px] opacity-90 transition-opacity duration-500 dark:hidden min-[810px]:h-[150px]">
          <Image
            src="/images/clouds/cloud-panoramic.webp"
            alt=""
            width={1440}
            height={283}
            sizes="100vw"
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </div>

        {/* Crisp bottom melt seam matching active upper canvas (#FCFCFC light / #09090B dark) */}
        <div className="absolute inset-x-0 bottom-0 h-[96px] bg-gradient-to-b from-transparent via-[#FCFCFC]/55 to-[#FCFCFC] transition-colors duration-500 dark:via-[#09090B]/70 dark:to-[#09090B]" />
      </div>

      {/* Hero Copy Stage (All Elements & Proportions 100% Preserved, Crisp White over Dubai Backdrop) */}
      <div className="relative z-20 mx-auto flex max-w-[1360px] flex-col items-center px-5 pt-[118px] text-center min-[810px]:px-10 min-[810px]:pt-[176px]">
        <h1 className="text-[40px] font-black uppercase leading-[1.15] tracking-[-0.05em] text-white drop-shadow-[0_4px_24px_rgba(3,10,36,0.34)] min-[600px]:text-[54px] min-[810px]:text-[62px] min-[1200px]:text-[74px] min-[1440px]:text-[86px] min-[1440px]:leading-[1.16]">
          <span className="block">SMART UAE REAL ESTATE.</span>
          <span className="block">TRUSTED AGENTS.</span>
        </h1>

        <p className="mt-4 max-w-[340px] text-[16px] font-medium leading-[1.4] tracking-[-0.03em] text-white/90 drop-shadow-[0_2px_12px_rgba(3,10,36,0.35)] min-[810px]:mt-5 min-[810px]:max-w-[580px] min-[810px]:text-[20px]">
          Duseat connects global property investors with verified UAE real
          estate agents who compete to deliver tailored deals in Dubai.
        </p>

        <div className="mt-6 hidden min-[810px]:flex">
          <DownloadButton />
        </div>
      </div>

      {/* Preserved FinTap 3D Scroll-Scrubbed Phone Container with Real Duseat App UI */}
      <motion.div
        style={{
          transformPerspective: 1200,
          x: tier === "mobile" ? rawPhoneX : phoneX,
          y: tier === "mobile" ? rawPhoneY : phoneY,
          scale: tier === "mobile" ? rawPhoneScale : phoneScale,
          rotateX: tier === "mobile" ? rawPhoneRotateX : phoneRotateX,
        }}
        className="pointer-events-none absolute inset-x-0 top-[404px] z-20 h-[762px] overflow-visible will-change-transform min-[810px]:top-[451px] min-[810px]:h-[835px] min-[1200px]:top-[548px] min-[1200px]:h-[844px] min-[1440px]:top-[531px] min-[1440px]:h-[835px]"
      >
        <div className="absolute left-1/2 top-0 h-[768px] w-[390px] -translate-x-1/2 min-[810px]:h-[1652px] min-[810px]:w-[838px] min-[1200px]:h-[2285px] min-[1200px]:w-[1160px] min-[1440px]:h-[2458px] min-[1440px]:w-[1248px]">
          <Image
            src="/images/duseat/screen-1.webp"
            alt="Duseat mobile app showing confirmed $4,000,000 Dubai property investment deal with verified agent"
            width={640}
            height={1138}
            priority
            unoptimized
            className="h-full w-full select-none object-contain"
          />
        </div>
      </motion.div>

      {/* Preserved FinTap 3D Unfolding Stats Block with Real Duseat Store Links */}
      <motion.div
        style={{
          x: tier === "mobile" ? 0 : "-50%",
          y: tier === "mobile" ? rawStatsY : statsY,
          transformPerspective: 1200,
          scale: tier === "mobile" ? rawStatsScale : statsScale,
          rotateX: tier === "mobile" ? rawStatsRotateX : statsRotateX,
          opacity: tier === "mobile" ? rawStatsOpacity : statsOpacity,
        }}
        className="absolute inset-x-4 top-[1279px] z-10 flex flex-col items-center gap-6 text-center will-change-transform min-[810px]:inset-x-auto min-[810px]:left-[68%] min-[810px]:top-[933px] min-[810px]:w-max min-[810px]:gap-7 min-[1200px]:left-[68%] min-[1200px]:top-[1083px] min-[1440px]:left-[66%] min-[1440px]:top-[1042px] min-[1440px]:gap-10"
      >
        <h2 className="text-[29px] font-semibold leading-[1.3] tracking-[-0.03em] text-black transition-colors duration-300 dark:text-white min-[810px]:text-[38px] min-[1200px]:text-[44px] min-[1440px]:text-[48px] min-[1440px]:leading-[1.3]">
          <span className="block">Trusted by more than</span>
          <span className="block font-bold text-[#008C94] dark:text-[#01CCD2]">
            10 000+ investors
          </span>
        </h2>

        <div className="flex w-full flex-col items-center gap-3 min-[810px]:w-auto min-[810px]:flex-row min-[810px]:gap-4">
          <StorePill
            href={DUSEAT_LINKS.appStore}
            iconSrc="/svg/icon-appstore-dark.svg"
            label="App Store"
            rating="4.9"
          />
          <StorePill
            href={DUSEAT_LINKS.googlePlay}
            iconSrc="/svg/icon-googleplay-dark.svg"
            label="Google Play"
            rating="4.8"
          />
        </div>
      </motion.div>
    </section>
  );
}
