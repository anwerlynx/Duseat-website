"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  TESTIMONIALS_ROW_1,
  TESTIMONIALS_ROW_2,
  type TestimonialItem,
} from "@/data/content";
import { SmoothReveal } from "./SmoothReveal";

const DRAG_TRANSITION = {
  bounceStiffness: 400,
  bounceDamping: 30,
};

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="fintap-card-shadow smooth-corner flex w-[340px] shrink-0 flex-col rounded-[18px] bg-white p-5 transition-colors duration-300 dark:bg-[#121215] min-[810px]:w-[400px]">
      <div className="flex items-center gap-3">
        <Image
          src={item.avatarSrc}
          alt={item.name}
          width={item.avatarWidth}
          height={item.avatarHeight}
          sizes="44px"
          className="h-[44px] w-[44px] shrink-0 rounded-full object-cover ring-1 ring-black/[0.06] dark:ring-white/10"
        />
        <div className="min-w-0">
          <p className="truncate text-[16px] font-medium leading-[1.35] tracking-[-0.03em] text-[#0C0C0C] dark:text-white">
            {item.name}
          </p>
          <p className="truncate text-[14px] font-normal leading-[1.2] tracking-[-0.02em] text-[#595959] dark:text-white/60">
            {item.role}
          </p>
        </div>
      </div>
      <p className="mt-3.5 text-[15px] font-medium leading-[1.4] tracking-[-0.02em] text-[#595959] dark:text-white/75">
        {item.text}
      </p>
    </article>
  );
}

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 500,
    damping: 60,
    mass: 1,
  });

  // Opposite horizontal parallax matching Framer targets: Row 1 (0 -> -630), Row 2 (-1060 -> -30)
  const row1X = useTransform(smoothProgress, [0, 1], [40, -630]);
  const row2X = useTransform(smoothProgress, [0, 1], [-1060, -30]);

  return (
    <section
      ref={sectionRef}
      aria-label="Testimonials"
      className="relative z-10 w-full overflow-x-clip pb-32 pt-20 min-[1200px]:pb-44 min-[1200px]:pt-28"
    >
      {/* Badge & Heading */}
      <SmoothReveal className="mx-auto flex flex-col items-center px-5 text-center">
        <motion.div
          drag
          dragMomentum={false}
          dragSnapToOrigin
          dragTransition={DRAG_TRANSITION}
          whileTap={{ cursor: "grabbing", scale: 0.96 }}
          role="img"
          className="cursor-grab select-none"
          aria-label="Duseat verified investor testimonials"
        >
          <div className="smooth-corner relative flex h-[58px] w-[58px] items-center justify-center rounded-[18px] border border-[#01CCD2]/35 bg-gradient-to-br from-[#030A36] via-[#061C38] to-[#083A44] shadow-[0_14px_30px_rgba(1,204,210,0.22)] dark:border-[#01CCD2]/45 dark:from-[#0C262E] dark:via-[#071923] dark:to-[#030A36] dark:shadow-[0_14px_34px_rgba(1,204,210,0.28)] min-[810px]:h-[62px] min-[810px]:w-[62px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[15px] bg-[radial-gradient(circle_at_30%_0%,rgba(1,204,210,0.38)_0%,transparent_70%)] min-[810px]:rounded-[17px]"
            />
            <svg
              width="30"
              height="30"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="relative z-10 h-[28px] w-[28px] min-[810px]:h-[30px] min-[810px]:w-[30px]"
            >
              {/* Back Interlocking Bubble (Official White / Soft Cyan) */}
              <path
                d="M7 13.5C7 10.46 9.46 8 12.5 8H19.5C22.54 8 25 10.46 25 13.5V16C25 19.04 22.54 21.5 19.5 21.5H17.2L14 24.5V21.5H12.5C9.46 21.5 7 19.04 7 16V13.5Z"
                fill="#FFFFFF"
                fillOpacity="0.92"
              />
              {/* Front Accent Bubble (Official #01CCD2) */}
              <path
                d="M12.5 10.5H20.5C23.26 10.5 25.5 12.74 25.5 15.5V17C25.5 19.76 23.26 22 20.5 22H18.8L21.5 25V22H12.5C10.5 22 9 20.4 9 18.5V14C9 12.07 10.57 10.5 12.5 10.5Z"
                fill="#01CCD2"
                fillOpacity="0.82"
              />
              {/* Crisp 3 Message Dots */}
              <circle cx="13.5" cy="16.2" r="1.35" fill="#030A36" />
              <circle cx="17.2" cy="16.2" r="1.35" fill="#030A36" />
              <circle cx="20.9" cy="16.2" r="1.35" fill="#030A36" />
            </svg>
          </div>
        </motion.div>

        <h2 className="mt-4 text-[36px] font-medium leading-[1.2] tracking-[-0.05em] min-[810px]:text-[44px] min-[1200px]:text-[48px]">
          <span className="text-gradient-dark-fade block">What people say</span>
          <span className="text-gradient-dark-fade block">about us</span>
        </h2>
      </SmoothReveal>

      {/* Dual Scroll-Scrubbed Rows */}
      <div className="mt-10 flex flex-col gap-6 overflow-hidden py-1">
        <motion.div
          style={{ x: row1X }}
          className="flex w-max flex-row gap-6 will-change-transform"
        >
          {TESTIMONIALS_ROW_1.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </motion.div>

        <motion.div
          style={{ x: row2X }}
          className="flex w-max flex-row gap-6 will-change-transform"
        >
          {TESTIMONIALS_ROW_2.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
