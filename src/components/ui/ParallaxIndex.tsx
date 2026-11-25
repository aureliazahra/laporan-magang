"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Ornament angka section dengan parallax sangat kecil (±10px).
 * Hanya transform yang dianimasikan dan dinonaktifkan untuk reduced motion.
 */
export function ParallaxIndex({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [10, -10],
  );

  return (
    <motion.span
      ref={ref}
      style={{ y }}
      className={cn("inline-block will-change-transform", className)}
    >
      {value}
    </motion.span>
  );
}
