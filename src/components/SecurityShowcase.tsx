"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const DRAG_TRANSITION = {
  bounceStiffness: 400,
  bounceDamping: 30,
};

export function SecurityShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 380,
    damping: 52,
    mass: 0.8,
  });

  // Lock scales 0.5 -> 1, opacity 0.3 -> 1 matching Framer targets
  const lockScale = useTransform(smoothProgress, [0, 1], [0.55, 1]);
  const lockOpacity = useTransform(smoothProgress, [0, 1], [0.3, 1]);

  // Foreground anti-fraud block scales 0.5 -> 1, opacity 0.5 -> 1
  const textScale = useTransform(smoothProgress, [0.15, 1], [0.65, 1]);
  const textOpacity = useTransform(smoothProgress, [0.15, 1], [0.5, 1]);

  return (
    <section
      ref={sectionRef}
      aria-label="Anti-fraud Security"
      className="relative flex min-h-[760px] w-full flex-col items-center justify-center overflow-x-clip px-5 py-32 min-[810px]:min-h-[1080px] min-[1200px]:min-h-[1260px]"
    >
      {/* Giant Background Padlock Illustration */}
      <motion.div
        style={{
          scale: lockScale,
          opacity: lockOpacity,
          transformPerspective: 1200,
        }}
        aria-hidden="true"
        className="pointer-events-none relative flex w-[360px] items-center justify-center will-change-transform min-[810px]:w-[640px] min-[1200px]:w-[850px]"
      >
        <Image
          src="/images/security-lock-bg.png"
          alt=""
          width={2589}
          height={2872}
          sizes="(min-width: 1200px) 850px, (min-width: 810px) 640px, 360px"
          className="h-auto w-full select-none object-contain"
        />
      </motion.div>

      {/* Foreground Glowing Shield + Headline + Subtitle */}
      <motion.div
        style={{
          scale: textScale,
          opacity: textOpacity,
          transformPerspective: 1200,
        }}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center will-change-transform"
      >
        <motion.div
          drag
          dragMomentum={false}
          dragSnapToOrigin
          dragTransition={DRAG_TRANSITION}
          whileTap={{ cursor: "grabbing", scale: 0.96 }}
          className="cursor-grab select-none"
        >
          <Image
            src="/images/security-shield-badge.png"
            alt="Anti-fraud security shield"
            width={900}
            height={901}
            draggable={false}
            className="pointer-events-none h-[56px] w-[56px] rounded-[14px] object-contain min-[810px]:h-[68px] min-[810px]:w-[68px]"
          />
        </motion.div>

        <h2 className="mt-7 max-w-[1160px] text-[46px] font-medium leading-[1.08] tracking-[-0.05em] min-[600px]:text-[60px] min-[810px]:text-[72px] min-[1200px]:text-[88px] min-[1440px]:text-[100px]">
          <span className="text-gradient-security-blue block">
            Comprehensive security
          </span>
          <span className="text-gradient-security-blue block">
            of anti-fraud
          </span>
        </h2>

        <p className="mt-5 max-w-[480px] text-[16px] font-medium leading-[1.35] tracking-[-0.04em] min-[810px]:text-[18px]">
          <span className="block text-[#9B9B9B]">
            An extensive security system has been implemented
          </span>
          <span className="block text-white">for privacy of your money.</span>
        </p>
      </motion.div>
    </section>
  );
}
