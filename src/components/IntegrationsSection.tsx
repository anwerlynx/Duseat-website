"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { INTEGRATIONS } from "@/data/content";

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

export function IntegrationsSection() {
  return (
    <section
      aria-label="Integrations"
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
          alt="Integrations icon"
          width={145}
          height={144}
          draggable={false}
          className="pointer-events-none h-[56px] w-[56px] rounded-[14px] object-contain"
        />
      </motion.div>

      {/* Gradient Heading */}
      <h2 className="mt-4 text-center text-[36px] font-medium leading-[1.2] tracking-[-0.05em] min-[810px]:text-[44px] min-[1200px]:text-[48px]">
        <span className="text-gradient-dark-fade block">Supercharged with</span>
        <span className="text-gradient-dark-fade block">integrations</span>
      </h2>

      {/* 3x3 Grid */}
      <div className="mt-10 grid w-full max-w-[1041px] grid-cols-1 gap-5 min-[700px]:grid-cols-2 min-[1024px]:grid-cols-3 min-[1024px]:gap-6">
        {INTEGRATIONS.map((item) => (
          <motion.article
            key={item.id}
            whileHover={{ y: -2 }}
            transition={HOVER_SPRING}
            className="fintap-card-shadow group flex flex-col justify-start rounded-[16px] bg-white p-5 transition-shadow duration-200 hover:shadow-[0_8px_20px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.06)]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-[28px] w-[28px] shrink-0 items-center justify-center transition-transform duration-200 ease-out group-hover:scale-110">
                <Image
                  src={item.iconSrc}
                  alt={`${item.name} logo`}
                  width={item.iconWidth}
                  height={item.iconHeight}
                  unoptimized={!item.isRaster}
                  className={`h-[28px] w-auto max-w-[28px] object-contain ${
                    item.isRaster ? "rounded-[7px]" : ""
                  }`}
                />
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
