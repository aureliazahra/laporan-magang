"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * reducedMotion="user" membuat Framer Motion melewati animasi transform
 * bagi pengguna yang memilih preferensi reduced motion. Opacity tetap
 * dianimasikan, jadi konten tidak berkedip mendadak.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
