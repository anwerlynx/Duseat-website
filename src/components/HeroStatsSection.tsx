"use client";

import { useEffect, useRef, useState } from "react";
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
      className="group flex h-[52px] w-full max-w-[300px] items-center justify-between rounded-full border border-black/10 bg-transparent px-4 py-2.5 transition-colors duration-150 hover:border-black/15 hover:bg-black/[0.03] active:bg-black/[0.02] min-[810px]:w-[300px]"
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
        <span className="font-hauss text-[17px] font-normal leading-[1.2] tracking-[-0.04em] text-black min-[810px]:text-[20px]">
          {label}
        </span>
      </span>
      <span className="flex items-center gap-1.5">
        <StarIcon />
        <span className="font-hauss text-[16px] font-normal leading-none tracking-[-0.05em] text-black min-[810px]:text-[18px]">
          {rating}
        </span>
      </span>
    </a>
  );
}

export function HeroStatsSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tier = useViewportTier();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  // Phone screen spring matching Framer: stiffness 1000, damping 80, mass 0.1
  const phoneProgress = useSpring(scrollYProgress, {
    stiffness: 1000,
    damping: 80,
    mass: 0.1,
  });

  // Stats unfold spring: stiffness 500, damping 60
  const statsProgress = useSpring(scrollYProgress, {
    stiffness: 500,
    damping: 60,
    mass: 1,
  });

  const phoneConfig = {
    xl: {
      rotX: [26, 0] as [number, number],
      scale: [2.25, 1] as [number, number],
      x: [0, -390] as [number, number],
      y: [-6, 26] as [number, number],
    },
    lg: {
      rotX: [26, 0] as [number, number],
      scale: [2.05, 1] as [number, number],
      x: [0, -310] as [number, number],
      y: [-6, 26] as [number, number],
    },
    tablet: {
      rotX: [22, 0] as [number, number],
      scale: [1.85, 0.94] as [number, number],
      x: [0, -230] as [number, number],
      y: [-4, 24] as [number, number],
    },
    mobile: {
      rotX: [28, 0] as [number, number],
      scale: [1.14, 0.92] as [number, number],
      x: [0, 0] as [number, number],
      y: [16, 0] as [number, number],
    },
  }[tier];

  const phoneRotateX = useTransform(phoneProgress, [0, 0.8], phoneConfig.rotX);
  const phoneScale = useTransform(phoneProgress, [0, 0.8], phoneConfig.scale);
  const phoneX = useTransform(phoneProgress, [0, 0.8], phoneConfig.x);
  const phoneY = useTransform(phoneProgress, [0, 0.8], phoneConfig.y);

  const statsRotateX = useTransform(
    statsProgress,
    [0.32, 0.82],
    tier === "mobile" ? [0, 0] : [36, 0]
  );
  const statsScale = useTransform(
    statsProgress,
    [0.32, 0.82],
    tier === "mobile" ? [0.85, 1] : [0.48, 1]
  );
  const statsOpacity = useTransform(statsProgress, [0.26, 0.72], [0, 1]);
  const statsY = useTransform(
    statsProgress,
    [0.32, 0.82],
    tier === "mobile" ? [-16, 0] : [0, 0]
  );

  return (
    <section
      ref={stageRef}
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
      <div className="relative z-10 mx-auto flex max-w-[1360px] flex-col items-center px-5 pt-[118px] text-center min-[810px]:px-10 min-[810px]:pt-[172px]">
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

      {/* Responsive Phone -> Stats Stage */}
      {tier !== "mobile" ? (
        <div className="relative z-10 mx-auto h-[1220px] w-full max-w-[1440px] pt-8">
          <div className="sticky top-[104px] flex h-[660px] w-full items-start justify-center">
            <div className="relative flex h-full w-full max-w-[1280px] items-start justify-center">
              {/* 3D Scroll-Scrubbed Phone */}
              <motion.div
                style={{
                  transformPerspective: 1600,
                  rotateX: phoneRotateX,
                  scale: phoneScale,
                  x: phoneX,
                  y: phoneY,
                  transformOrigin: "center top",
                }}
                className="relative z-20 w-[290px] shrink-0 will-change-transform min-[1200px]:w-[300px]"
              >
                <Image
                  src="/images/hero-phone-mockup.png"
                  alt="FinTap mobile banking app showing $3,567.37 balance, Visa card, Spotify transaction, and Quick Send contacts"
                  width={1420}
                  height={2803}
                  priority
                  sizes="(min-width: 1440px) 840px, 640px"
                  className="h-auto w-full select-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.08)]"
                />
              </motion.div>

              {/* Stats Block Positioned to Right of Settled Phone */}
              <motion.div
                style={{
                  rotateX: statsRotateX,
                  scale: statsScale,
                  opacity: statsOpacity,
                  transformPerspective: 1200,
                }}
                className="pointer-events-auto absolute right-[32px] top-[320px] z-10 flex -translate-y-1/2 flex-col items-center text-center min-[1200px]:right-[72px] min-[1440px]:right-[112px]"
              >
                <h2 className="text-[36px] font-semibold leading-[1.28] tracking-[-0.03em] text-black min-[1200px]:text-[44px] min-[1440px]:text-[48px]">
                  <span className="block">Downloaded by more than</span>
                  <span className="block font-bold text-[#0888FF]">
                    5 000 000 people
                  </span>
                </h2>

                <div className="mt-7 flex flex-row items-center gap-4">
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
            </div>
          </div>
        </div>
      ) : (
        <div className="relative z-10 flex flex-col items-center px-5 pb-16 pt-8">
          <div
            className="flex w-full justify-center"
            style={{ perspective: "1200px" }}
          >
            <motion.div
              style={{
                rotateX: phoneRotateX,
                scale: phoneScale,
                y: phoneY,
                transformOrigin: "center top",
              }}
              className="w-[310px] max-w-[84vw] will-change-transform"
            >
              <Image
                src="/images/hero-phone-mockup.png"
                alt="FinTap mobile banking app interface"
                width={1420}
                height={2803}
                priority
                sizes="84vw"
                className="h-auto w-full select-none"
              />
            </motion.div>
          </div>

          <motion.div
            style={{
              scale: statsScale,
              opacity: statsOpacity,
              y: statsY,
            }}
            className="mt-12 flex w-full flex-col items-center text-center"
          >
            <h2 className="text-[29px] font-semibold leading-[1.3] tracking-[-0.03em] text-black">
              <span className="block">Downloaded by more than</span>
              <span className="block font-bold text-[#0888FF]">
                5 000 000 people
              </span>
            </h2>

            <div className="mt-6 flex w-full flex-col items-center gap-3">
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
        </div>
      )}
    </section>
  );
}
