"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { DUSEAT_ADVANTAGES, type AdvantageItem } from "@/data/content";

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

function AdvantageIcon({ kind }: { kind: AdvantageItem["icon"] }) {
  const cls = "h-[24px] w-[24px] text-[#0888FF]";
  switch (kind) {
    case "free":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "verified":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "speed":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "building":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "globe":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
          <path
            d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function IntegrationsSection() {
  return (
    <section
      aria-label="Why Investors Choose Duseat"
      className="relative z-10 mx-auto flex w-full max-w-[1121px] flex-col items-center px-5 py-20 min-[810px]:px-10 min-[1200px]:py-28"
    >
      {/* Draggable 3D Badge */}
      <motion.div
        drag
        dragMomentum={false}
        dragSnapToOrigin
        dragTransition={DRAG_TRANSITION}
        whileTap={{ cursor: "grabbing", scale: 0.96 }}
        className="cursor-grab select-none"
      >
        <Image
          src="/images/badge-integrations.png"
          alt="Duseat platform highlights"
          width={145}
          height={144}
          draggable={false}
          className="pointer-events-none h-[56px] w-[56px] rounded-[14px] object-contain"
        />
      </motion.div>

      {/* Gradient Heading */}
      <h2 className="mt-4 text-center text-[36px] font-medium leading-[1.2] tracking-[-0.05em] min-[810px]:text-[44px] min-[1200px]:text-[48px]">
        <span className="text-gradient-dark-fade block">Built for global</span>
        <span className="text-gradient-dark-fade block">UAE investors</span>
      </h2>

      {/* 3x2 Grid */}
      <div className="mt-10 grid w-full max-w-[1041px] grid-cols-1 gap-5 min-[700px]:grid-cols-2 min-[1024px]:grid-cols-3 min-[1024px]:gap-6">
        {DUSEAT_ADVANTAGES.map((item) => (
          <motion.article
            key={item.id}
            whileHover={{ y: -2 }}
            transition={HOVER_SPRING}
            className="fintap-card-shadow group flex flex-col justify-start rounded-[16px] bg-white p-5 transition-shadow duration-200 hover:shadow-[0_8px_20px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.06)]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[10px] bg-[#0888FF]/[0.08] transition-transform duration-200 ease-out group-hover:scale-110">
                <AdvantageIcon kind={item.icon} />
              </div>
              <h3 className="text-[18px] font-medium leading-[1.2] tracking-[-0.03em] text-black">
                {item.name}
              </h3>
            </div>
            <p className="mt-3 text-[15px] font-medium leading-[1.4] tracking-[-0.03em] text-[#757575] min-[1024px]:text-[16px]">
              {item.description}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
