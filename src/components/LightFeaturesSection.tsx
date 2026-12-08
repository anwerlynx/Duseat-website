"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  LIGHT_FEATURE_CARDS,
  type LightFeatureCardData,
} from "@/data/content";

const DRAG_TRANSITION = {
  bounceStiffness: 400,
  bounceDamping: 30,
};

const HOVER_SPRING = {
  type: "spring" as const,
  stiffness: 500,
  damping: 60,
  mass: 1,
};

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= 1200);
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  return isDesktop;
}

function LightFeatureCard({
  card,
  draggable,
}: {
  card: LightFeatureCardData;
  draggable: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const scaleRatio = card.hoverImgW / card.defaultImgW;

  return (
    <motion.article
      drag={draggable}
      dragMomentum={false}
      dragSnapToOrigin
      dragTransition={DRAG_TRANSITION}
      whileTap={draggable ? { cursor: "grabbing" } : undefined}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={draggable ? { height: `${card.cardHeight}px` } : undefined}
      className={`fintap-card-shadow relative flex w-full flex-col items-center justify-between overflow-hidden rounded-[32px] bg-white px-6 pb-10 pt-12 text-center select-none min-[810px]:px-10 min-[1200px]:w-[500px] min-[1200px]:pb-10 min-[1200px]:pt-[56px] ${
        draggable ? "cursor-grab" : "cursor-default"
      }`}
    >
      {/* Header Copy */}
      <motion.div
        animate={{ y: hovered && draggable ? -8 : 0 }}
        transition={HOVER_SPRING}
        className="relative z-10 flex flex-col items-center"
      >
        {card.badge && (
          <span className="mb-3 inline-flex rounded-full bg-black/[0.05] px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#595959] uppercase">
            {card.badge}
          </span>
        )}
        <h3 className="text-[38px] font-medium leading-[1.15] tracking-[-0.05em] text-black min-[810px]:text-[46px] min-[1200px]:text-[52px]">
          {card.title}
        </h3>
        <p className="mt-3 text-[17px] font-medium leading-[1.32] tracking-[-0.04em] text-[#757575] min-[1200px]:text-[19px]">
          <span className="block">{card.subtitleLines[0]}</span>
          <span className="block">{card.subtitleLines[1]}</span>
        </p>
      </motion.div>

      {/* Real Duseat Club Screen */}
      <motion.div
        animate={{
          scale: hovered && draggable ? scaleRatio : 1,
          borderRadius:
            hovered && draggable && card.hoverRadius
              ? `${card.hoverRadius}px`
              : "28px",
          boxShadow:
            hovered && draggable && card.hoverShadow
              ? card.hoverShadow
              : "0px 8px 24px 0px rgba(6, 17, 60, 0.08)",
        }}
        transition={HOVER_SPRING}
        style={{ maxWidth: `${card.defaultImgW}px` }}
        className="relative mt-8 flex w-full items-center justify-center overflow-hidden min-[1200px]:mt-4"
      >
        <Image
          src={card.imageSrc}
          alt={`Duseat ${card.title} mobile app interface`}
          width={card.imageWidth}
          height={card.imageHeight}
          sizes="(min-width: 1200px) 260px, 65vw"
          draggable={false}
          className="pointer-events-none h-auto w-full object-contain"
        />
      </motion.div>
    </motion.article>
  );
}

export function LightFeaturesSection() {
  const isDesktop = useIsDesktop();
  const col1 = LIGHT_FEATURE_CARDS.filter((c) => c.column === 1);
  const col2 = LIGHT_FEATURE_CARDS.filter((c) => c.column === 2);

  return (
    <section
      id="features"
      aria-label="Duseat Club & Upcoming Ecosystem"
      className="relative z-10 mx-auto w-full max-w-[1120px] px-5 pb-24 pt-16 min-[810px]:px-10 min-[1200px]:pb-36 min-[1200px]:pt-24"
    >
      <div className="mb-14 flex flex-col items-center text-center">
        <h2 className="text-[36px] font-medium leading-[1.18] tracking-[-0.05em] min-[810px]:text-[44px] min-[1200px]:text-[48px]">
          <span className="text-gradient-dark-fade block">
            Where serious investors
          </span>
          <span className="text-gradient-dark-fade block">
            meet UAE experts
          </span>
        </h2>
        <p className="mt-4 max-w-[560px] text-[16px] font-medium leading-[1.45] tracking-[-0.03em] text-[#757575] min-[810px]:text-[18px]">
          Post your investment request and explore Duseat Club — built for
          off-plan launches, investor roadshows, live market insights, and
          verified agent collaboration.
        </p>
      </div>

      <div className="mx-auto flex flex-col items-center justify-center gap-7 min-[810px]:grid min-[810px]:grid-cols-2 min-[810px]:items-start min-[810px]:gap-8 min-[1200px]:flex min-[1200px]:flex-row min-[1200px]:gap-[40px]">
        {/* Column 1 (staggered 64px lower on desktop) */}
        <div className="flex w-full flex-col gap-7 min-[810px]:gap-8 min-[1200px]:mt-[64px] min-[1200px]:w-[500px] min-[1200px]:gap-[40px]">
          {col1.map((card) => (
            <LightFeatureCard
              key={card.id}
              card={card}
              draggable={isDesktop}
            />
          ))}
        </div>

        {/* Column 2 */}
        <div className="flex w-full flex-col gap-7 min-[810px]:gap-8 min-[1200px]:w-[500px] min-[1200px]:gap-[40px]">
          {col2.map((card) => (
            <LightFeatureCard
              key={card.id}
              card={card}
              draggable={isDesktop}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
