"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export const CHROM_EASE = [0.16, 1, 0.3, 1] as const;

interface SmoothRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  blur?: number;
  className?: string;
}

export function SmoothReveal({
  children,
  delay = 0,
  y = 24,
  blur = 10,
  className = "",
}: SmoothRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0.001, y, scale: 0.985, filter: `blur(${blur}px)` }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.85,
        delay,
        ease: CHROM_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
