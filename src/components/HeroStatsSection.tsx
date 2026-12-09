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
      className="group flex h-[52px] w-full max-w-[300px] items-center justify-between rounded-full border border-black/10 bg-transparent px-4 py-2.5 transition-colors duration-150 hover:border-black/15 hover:bg-black/[0.03] active:bg-black/[0.02] dark:border-white/15 dark:bg-white/[0.04] dark:hover:border-white/25 dark:hover:bg-white/[0.08] min-[810px]:w-[220px] min-[1200px]:w-[260px] min-[1440px]:w-[300px]"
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
    statsScale: [0.3, 1] as [number, number],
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
    statsScale: [0.3, 1] as [number, number],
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
    statsScale: [0.3, 1] as [number, number],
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
    statsScale: [0.2, 1] as [number, number],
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
      style={{ height: `${spec.sectionHeight}px` }}
      className="relative w-full overflow-x-clip"
      aria-label="Duseat Hero and Download Statistics"
    >
      {/* Iconic Palm Jumeirah Dubai Aerial Hero Backdrop (Light Mode Vibrant Turquoise / Dark Mode Twilight Grade) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[820px] overflow-hidden min-[810px]:h-[960px]"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-palm-jumeirah.webp"
          alt=""
          width={1024}
          height={683}
          priority
          unoptimized
          className="h-full w-full scale-[1.02] object-cover object-[54%_34%] transition-[filter] duration-500 dark:brightness-[0.62] dark:contrast-[1.08] dark:saturate-[0.9] min-[768px]:object-[50%_38%]"
        />

        {/* Editorial Top-to-Center Readability Scrim keeping white Chrom navbar & headline razor-sharp over sunlit Palm Jumeirah */}
        <div
          className="absolute inset-0 transition-opacity duration-500 dark:opacity-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(3, 18, 32, 0.56) 0%, rgba(3, 22, 36, 0.38) 42%, rgba(3, 22, 36, 0.14) 74%, rgba(3, 22, 36, 0.04) 100%)",
          }}
        />

        {/* Dark Mode Twilight Scrim melting Palm Jumeirah seamlessly into #09090B */}
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-500 dark:opacity-100"
          style={{
            background:
              "linear-gradient(180deg, rgba(3, 10, 26, 0.62) 0%, rgba(4, 14, 24, 0.42) 45%, rgba(9, 9, 11, 0.36) 78%, rgba(9, 9, 11, 0.85) 100%)",
          }}
        />

        {/* Subtle Duseat #01CCD2 Luminous Aura behind the Rising Hero Phone */}
        <div
          className="absolute left-1/2 top-[340px] h-[440px] w-[360px] -translate-x-1/2 rounded-full blur-[78px] min-[810px]:top-[360px] min-[810px]:h-[520px] min-[810px]:w-[540px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(1, 204, 210, 0.24) 0%, rgba(1, 204, 210, 0.08) 48%, rgba(1, 204, 210, 0) 74%)",
          }}
        />

        {/* Curved Horizon Bowl Transition (#FCFCFC in Light, Seamless Obsidian #09090B in Dark) */}
        <div className="absolute -bottom-[24px] -left-[8%] right-[-8%] h-[210px] text-[#FCFCFC] blur-[22px] transition-colors duration-500 dark:text-[#09090B] min-[810px]:-bottom-[32px] min-[810px]:h-[330px] min-[810px]:blur-[26px]">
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
            width={1800}
            height={354}
            priority
            sizes="112vw"
            className="h-full w-full object-cover object-top"
          />
        </div>

        {/* Crisp bottom melt seam matching active upper canvas (#FCFCFC light / #09090B dark) */}
        <div className="absolute inset-x-0 bottom-0 h-[96px] bg-gradient-to-b from-transparent via-[#FCFCFC]/55 to-[#FCFCFC] transition-colors duration-500 dark:via-[#09090B]/70 dark:to-[#09090B]" />
      </div>

      {/* Hero Copy Stage (All Elements & Proportions 100% Preserved, Crisp White over Dark Twilight Backdrop) */}
      <div className="relative z-20 mx-auto flex max-w-[1360px] flex-col items-center px-5 pt-[118px] text-center min-[810px]:px-10 min-[810px]:pt-[176px]">
        <h1 className="text-[40px] font-black uppercase leading-[1.15] tracking-[-0.05em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.28)] min-[600px]:text-[54px] min-[810px]:text-[62px] min-[1200px]:text-[74px] min-[1440px]:text-[86px] min-[1440px]:leading-[1.16]">
          <span className="block">SMART UAE REAL ESTATE.</span>
          <span className="block">TRUSTED AGENTS.</span>
        </h1>

        <p className="mt-4 max-w-[340px] text-[16px] font-medium leading-[1.4] tracking-[-0.03em] text-white/80 min-[810px]:mt-5 min-[810px]:max-w-[580px] min-[810px]:text-[20px]">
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
          top: `${spec.phoneBoxTop}px`,
          height: `${spec.phoneBoxHeight}px`,
          transformPerspective: 1200,
          x: phoneX,
          y: phoneY,
          scale: phoneScale,
          rotateX: phoneRotateX,
        }}
        className="pointer-events-none absolute inset-x-0 z-20 overflow-visible will-change-transform"
      >
        <div
          style={{
            width: `${spec.imgWidth}px`,
            height: `${spec.imgHeight}px`,
          }}
          className="absolute left-1/2 top-0 -translate-x-1/2"
        >
          <Image
            src="/images/duseat/screen-1.png"
            alt="Duseat mobile app showing confirmed $4,000,000 Dubai property investment deal with verified agent"
            width={1080}
            height={1920}
            priority
            sizes="(min-width: 1440px) 1248px, (min-width: 1200px) 1160px, (min-width: 810px) 838px, 390px"
            className="h-full w-full select-none object-contain"
          />
        </div>
      </motion.div>

      {/* Preserved FinTap 3D Unfolding Stats Block with Real Duseat Store Links */}
      <motion.div
        style={{
          top: `${spec.statsTop}px`,
          left: tier === "mobile" ? undefined : spec.statsLeft,
          x: tier === "mobile" ? 0 : "-50%",
          y: statsY,
          transformPerspective: 1200,
          scale: statsScale,
          rotateX: statsRotateX,
          opacity: statsOpacity,
        }}
        className={`absolute z-10 flex flex-col items-center text-center will-change-transform ${
          tier === "mobile"
            ? "inset-x-4 gap-6"
            : "w-max gap-7 min-[1440px]:gap-10"
        }`}
      >
        <h2 className="text-[29px] font-semibold leading-[1.3] tracking-[-0.03em] text-black transition-colors duration-300 dark:text-white min-[810px]:text-[38px] min-[1200px]:text-[44px] min-[1440px]:text-[48px] min-[1440px]:leading-[1.3]">
          <span className="block">Trusted by more than</span>
          <span className="block font-bold text-[#00C2CB]">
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
