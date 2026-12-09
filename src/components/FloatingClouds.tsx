"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

interface CloudBandProps {
  variant: "horizon" | "split-left" | "split-right" | "footer-mist";
  darkFooter?: boolean;
  className?: string;
}

/**
 * Light Mode: Ethereal Habitline drifting clouds over #FCFCFC / #FFFFFF.
 * Dark Mode: Replaces daytime white clouds (which look clipped on dark surfaces)
 * with seamless Duseat Brand Guidelines (#01CCD2 / #030A36) ambient light auras.
 */
export function FloatingCloudAccent({
  variant,
  darkFooter = false,
  className = "",
}: CloudBandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const slowY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const driftLeft = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const driftRight = useTransform(scrollYProgress, [0, 1], [18, -18]);

  if (variant === "horizon") {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={`pointer-events-none relative -my-12 h-[150px] w-full overflow-visible select-none min-[810px]:-my-16 min-[810px]:h-[210px] ${className}`}
      >
        {/* Light Mode Clouds */}
        <div className="relative h-full w-full overflow-hidden dark:hidden">
          <motion.div
            style={{ x: driftLeft, y: slowY }}
            className="absolute -left-24 top-0 w-[440px] opacity-80 will-change-transform min-[810px]:-left-10 min-[810px]:w-[680px]"
          >
            <Image
              src="/images/clouds/cloud-wisp.webp"
              alt=""
              width={890}
              height={296}
              sizes="(min-width: 810px) 680px, 440px"
              className="h-auto w-full object-contain"
            />
          </motion.div>

          <motion.div
            style={{ x: driftRight, y: slowY }}
            className="absolute -right-28 top-2 w-[420px] opacity-80 will-change-transform min-[810px]:-right-12 min-[810px]:w-[640px]"
          >
            <Image
              src="/images/clouds/cloud-billow.webp"
              alt=""
              width={749}
              height={448}
              sizes="(min-width: 810px) 640px, 420px"
              className="h-auto w-full object-contain"
            />
          </motion.div>
        </div>

        {/* Dark Mode Seamless Brand Aura (zero clipped sky edges) */}
        <div className="hidden h-full w-full items-center justify-center dark:flex">
          <div className="h-[220px] w-[720px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(1,204,210,0.11)_0%,rgba(3,10,54,0.22)_46%,transparent_75%)] blur-[72px]" />
        </div>
      </div>
    );
  }

  if (variant === "split-left") {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={`pointer-events-none relative -my-14 h-[140px] w-full overflow-visible select-none min-[810px]:-my-20 min-[810px]:h-[200px] ${className}`}
      >
        {/* Light Mode Clouds */}
        <div className="relative h-full w-full overflow-hidden dark:hidden">
          <motion.div
            style={{ x: driftLeft }}
            className="absolute -left-20 top-0 w-[380px] opacity-85 will-change-transform min-[810px]:left-0 min-[810px]:w-[620px]"
          >
            <Image
              src="/images/clouds/cloud-mist.webp"
              alt=""
              width={812}
              height={470}
              sizes="(min-width: 810px) 620px, 380px"
              className="h-auto w-full object-contain"
            />
          </motion.div>
          <motion.div
            style={{ x: driftRight }}
            className="absolute -right-24 bottom-0 w-[340px] opacity-70 will-change-transform min-[810px]:right-6 min-[810px]:w-[520px]"
          >
            <Image
              src="/images/clouds/cloud-wisp.webp"
              alt=""
              width={890}
              height={296}
              sizes="(min-width: 810px) 520px, 340px"
              className="h-auto w-full object-contain"
            />
          </motion.div>
        </div>

        {/* Dark Mode Seamless Left Brand Aura */}
        <div className="hidden h-full w-full items-center dark:flex">
          <div className="ml-[8%] h-[210px] w-[540px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(1,204,210,0.09)_0%,rgba(3,10,54,0.18)_50%,transparent_76%)] blur-[76px]" />
        </div>
      </div>
    );
  }

  if (variant === "split-right") {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={`pointer-events-none relative -my-12 h-[140px] w-full overflow-visible select-none min-[810px]:-my-16 min-[810px]:h-[190px] ${className}`}
      >
        {/* Light Mode Clouds */}
        <div className="relative h-full w-full overflow-hidden dark:hidden">
          <motion.div
            style={{ x: driftRight }}
            className="absolute -right-20 top-0 w-[400px] opacity-85 will-change-transform min-[810px]:right-0 min-[810px]:w-[660px]"
          >
            <Image
              src="/images/clouds/cloud-billow.webp"
              alt=""
              width={749}
              height={448}
              sizes="(min-width: 810px) 660px, 400px"
              className="h-auto w-full object-contain"
            />
          </motion.div>
          <motion.div
            style={{ x: driftLeft }}
            className="absolute -left-24 top-6 w-[320px] opacity-70 will-change-transform min-[810px]:left-4 min-[810px]:w-[480px]"
          >
            <Image
              src="/images/clouds/cloud-wisp.webp"
              alt=""
              width={890}
              height={296}
              sizes="(min-width: 810px) 480px, 320px"
              className="h-auto w-full object-contain"
            />
          </motion.div>
        </div>

        {/* Dark Mode Seamless Right Brand Aura */}
        <div className="hidden h-full w-full items-center justify-end dark:flex">
          <div className="mr-[8%] h-[200px] w-[540px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(1,204,210,0.09)_0%,rgba(3,10,54,0.18)_50%,transparent_76%)] blur-[76px]" />
        </div>
      </div>
    );
  }

  // footer-mist:
  // - In Light Mode (white footer below dark lower zone): Habitline panoramic white clouds!
  // - In Dark Mode (obsidian #070709 footer below inverted light QR zone): clean architectural
  //   top hairline + subtle #01CCD2 brand rim glow instead of harsh inverted grey cloud cutouts!
  if (darkFooter) {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 z-20 overflow-hidden select-none ${className}`}
      >
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#01CCD2]/35 to-transparent" />
        <div className="mx-auto h-[84px] w-[64%] max-w-[780px] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(1,204,210,0.16)_0%,transparent_72%)] blur-[36px]" />
      </div>
    );
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 -top-[92px] z-20 h-[124px] overflow-hidden select-none min-[810px]:-top-[132px] min-[810px]:h-[172px] ${className}`}
    >
      {/* Left & Right secondary cloud wisps for continuous fullness across wide viewports */}
      <motion.div
        style={{ x: driftRight }}
        className="absolute -left-[6%] bottom-0 h-[92%] w-[62%] opacity-90 will-change-transform min-[810px]:w-[52%]"
      >
        <Image
          src="/images/clouds/cloud-mist.webp"
          alt=""
          width={812}
          height={470}
          sizes="56vw"
          className="h-full w-full object-cover object-top"
        />
      </motion.div>

      <motion.div
        style={{ x: driftLeft }}
        className="absolute -right-[6%] bottom-0 h-[92%] w-[62%] opacity-90 will-change-transform min-[810px]:w-[52%]"
      >
        <Image
          src="/images/clouds/cloud-billow.webp"
          alt=""
          width={749}
          height={448}
          sizes="56vw"
          className="h-full w-full object-cover object-top"
        />
      </motion.div>

      {/* Primary Habitline Panoramic Cloud Bank */}
      <motion.div
        style={{ x: driftLeft }}
        className="absolute inset-x-[-8%] bottom-0 h-full will-change-transform"
      >
        <Image
          src="/images/clouds/cloud-panoramic.webp"
          alt=""
          width={1800}
          height={354}
          sizes="116vw"
          className="h-full w-full object-cover object-top"
        />
      </motion.div>

      {/* Soft base feather so cloud bottoms melt seamlessly into white footer */}
      <div
        className="absolute inset-x-0 bottom-0 h-[48%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.72) 55%, rgb(255, 255, 255) 100%)",
        }}
      />
    </div>
  );
}
