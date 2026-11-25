"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

type InteractiveCardProps = {
  children: ReactNode;
  className?: string;
};

const SPRING = { stiffness: 260, damping: 26, mass: 0.6 } as const;

/**
 * Wrapper kartu dengan spotlight border yang mengikuti kursor + micro-tilt.
 * Pointer move hanya menulis MotionValue (bukan state React), jadi tidak ada
 * re-render dan yang dianimasikan hanya transform/opacity/background gradient.
 */
export function InteractiveCard({ children, className }: InteractiveCardProps) {
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, SPRING);
  const rotateY = useSpring(rawRotateY, SPRING);

  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${pointerX}% ${pointerY}%, rgba(255,30,66,.9) 0%, rgba(245,158,11,.55) 42%, rgba(31,31,36,.95) 100%)`;

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || reduceMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    pointerX.set(Math.max(0, Math.min(100, x)));
    pointerY.set(Math.max(0, Math.min(100, y)));
    rawRotateX.set((0.5 - y / 100) * 3.2);
    rawRotateY.set((x / 100 - 0.5) * 3.2);
  }

  function handlePointerLeave() {
    rawRotateX.set(0);
    rawRotateY.set(0);
    pointerX.set(50);
    pointerY.set(50);
  }

  return (
    <motion.div
      className={cn("group relative rounded-[2px] p-px", className)}
      style={{
        background: spotlight,
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="relative h-full rounded-[1px] bg-surface">{children}</div>
    </motion.div>
  );
}
