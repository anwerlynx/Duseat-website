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

/**
 * Pure GPU-composited reveal (opacity + transform only — zero CSS filter:blur()
 * rasterization repaints on mobile GPUs).
 */
export function SmoothReveal({
  children,
  delay = 0,
  y = 20,
  className = "",
}: SmoothRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0.001, y, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay,
        ease: CHROM_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
