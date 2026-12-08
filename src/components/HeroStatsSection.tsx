"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { EXTERNAL_LINKS } from "@/data/content";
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
      fill="#FFC700"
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
      className="group flex h-[52px] w-full max-w-[300px] items-center justify-between rounded-full border border-black/10 bg-transparent px-4 py-2.5 transition-colors duration-150 hover:border-black/15 hover:bg-black/[0.03] active:bg-black/[0.02] min-[810px]:w-[220px] min-[1200px]:w-[260px] min-[1440px]:w-[300px]"
    >
      <span className="flex items-center gap-2.5">
        <Image
          src={iconSrc}
          alt=""
          width={30}
          height={30}
          unoptimized
          loading="eager"
          className="h-[24px] w-[24px] shrink-0 object-contain"
        />
        <span className="font-hauss text-[17px] font-normal leading-[1.2] tracking-[-0.04em] text-black min-[810px]:text-[18px] min-[1440px]:text-[20px]">
          {label}
        </span>
      </span>
      <span className="flex items-center gap-1.5">
        <StarIcon />
        <span className="font-hauss text-[16px] font-normal leading-none tracking-[-0.05em] text-black min-[1440px]:text-[18px]">
          {rating}
        </span>
      </span>
    </a>
  );
}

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

  // Exact Framer spring for phone screen: stiffness 1000, damping 80, mass 0.1
  const rawPhoneX = useTransform(scrollY, spec.scrollRange, spec.x);
  const rawPhoneY = useTransform(scrollY, spec.scrollRange, spec.y);
  const rawPhoneScale = useTransform(scrollY, spec.scrollRange, spec.scale);
  const rawPhoneRotateX = useTransform(scrollY, spec.scrollRange, spec.rotateX);

  const phoneSpring = { stiffness: 1000, damping: 80, mass: 0.1 };
  const phoneX = useSpring(rawPhoneX, phoneSpring);
  const phoneY = useSpring(rawPhoneY, phoneSpring);
  const phoneScale = useSpring(rawPhoneScale, phoneSpring);
  const phoneRotateX = useSpring(rawPhoneRotateX, phoneSpring);

  // Exact Framer transform for stats block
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
      aria-label="FinTap Hero and Download Statistics"
    >
      {/* Ambient Pastel Gradient Background */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[920px] min-[810px]:h-[1080px]"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-gradient-bg.png"
          alt=""
          width={4000}
          height={3000}
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-top"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[280px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(252, 252, 252, 0) 0%, rgb(252, 252, 252) 100%)",
          }}
        />
      </div>

      {/* Hero Copy Stage */}
      <div className="relative z-20 mx-auto flex max-w-[1360px] flex-col items-center px-5 pt-[118px] text-center min-[810px]:px-10 min-[810px]:pt-[176px]">
        <h1 className="text-[42px] font-black uppercase leading-[1.15] tracking-[-0.05em] text-black min-[600px]:text-[56px] min-[810px]:text-[64px] min-[1200px]:text-[75px] min-[1440px]:text-[90px] min-[1440px]:leading-[1.18]">
          <span className="block">PAYMENTS AND TRANSFERS.</span>
          <span className="block">FAST AND SAFE.</span>
        </h1>

        <p className="mt-4 max-w-[330px] text-[16px] font-medium leading-[1.4] tracking-[-0.03em] text-[#646464] min-[810px]:mt-5 min-[810px]:max-w-[540px] min-[810px]:text-[20px]">
          Local and international transfers, 1000+ types of payments, up to 3%
          of cashbacks and a lot more
        </p>

        <div className="mt-6 hidden min-[810px]:flex">
          <DownloadButton />
        </div>
      </div>

      {/* Exact Framer 3D Scroll-Scrubbed Phone Container (.framer-3gevkx) */}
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
        {/* Inner Phone Image (.framer-1o6yxmp) */}
        <div
          style={{
            width: `${spec.imgWidth}px`,
            height: `${spec.imgHeight}px`,
          }}
          className="absolute left-1/2 top-0 -translate-x-1/2"
        >
          <Image
            src="/images/hero-phone-mockup.png"
            alt="FinTap mobile banking app showing $3,567.37 balance, Visa card, Spotify transaction, and Quick Send contacts"
            width={1420}
            height={2803}
            priority
            sizes="(min-width: 1440px) 1248px, (min-width: 1200px) 1160px, (min-width: 810px) 838px, 390px"
            className="h-full w-full select-none object-contain"
          />
        </div>
      </motion.div>

      {/* Exact Framer Stats Block (.framer-1a7sjai) */}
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
        <h2 className="text-[29px] font-semibold leading-[1.3] tracking-[-0.03em] text-black min-[810px]:text-[38px] min-[1200px]:text-[44px] min-[1440px]:text-[48px] min-[1440px]:leading-[1.3]">
          <span className="block">Downloaded by more than</span>
          <span className="block font-bold text-[#0888FF]">
            5 000 000 people
          </span>
        </h2>

        <div className="flex w-full flex-col items-center gap-3 min-[810px]:w-auto min-[810px]:flex-row min-[810px]:gap-4">
          <StorePill
            href={EXTERNAL_LINKS.appStore}
            iconSrc="/svg/icon-appstore-dark.svg"
            label="App Store"
            rating="4.9"
          />
          <StorePill
            href={EXTERNAL_LINKS.googlePlay}
            iconSrc="/svg/icon-googleplay-dark.svg"
            label="Google Play"
            rating="4.8"
          />
        </div>
      </motion.div>
    </section>
  );
}
