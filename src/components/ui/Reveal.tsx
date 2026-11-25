"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import {
  revealTransition,
  revealVariants,
  staggerParent,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay kecil untuk efek stagger. Maksimal ±0.3 detik. */
  delay?: number;
};

/**
 * Satu-satunya primitive animasi scroll.
 * Hanya opacity + transform yang dianimasikan (GPU-friendly), dan
 * viewport once + amount "some" mencegah animasi berulang.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={cn(className)}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      transition={{ ...revealTransition, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Parent untuk stagger sekumpulan kartu. */
export function Stagger({ children, className }: Omit<RevealProps, "delay">) {
  return (
    <motion.div
      className={cn(className)}
      variants={staggerParent}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      {children}
    </motion.div>
  );
}

/** Anak dari Stagger; mewarisi timing dari parent. */
export function StaggerItem({ children, className }: Omit<RevealProps, "delay">) {
  return (
    <motion.div className={cn(className)} variants={revealVariants}>
      {children}
    </motion.div>
  );
}
