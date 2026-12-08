"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface SmoothRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function SmoothReveal({
  children,
  delay = 0,
  y = 20,
  className = "",
}: SmoothRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
