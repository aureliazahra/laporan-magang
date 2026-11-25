import type { Transition, Variants } from "framer-motion";

/**
 * Satu sumber aturan animasi.
 * Hanya `opacity` dan `transform` (y/x) yang dianimasikan → GPU-friendly.
 * Dilarang: layout, width/height, box-shadow, filter, blur.
 */
export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = { once: true, amount: "some" } as const;

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export const revealLeftVariants: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0 },
};

export const staggerParent: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

export const revealTransition: Transition = {
  duration: 0.5,
  ease: EASE_OUT_EXPO,
};

/** Progres scroll galeri: masuk → puncak saat section di tengah layar → keluar. */
export const SCROLL_DEPTH_RANGE = [0, 0.5, 1];

export type ScrollDepthTier = "hero" | "lead" | "back" | "neutral";

type ScrollDepthProfile = Record<"scale" | "y" | "z" | "opacity", number[]>;

/**
 * Kedalaman tiap lapisan kartu. Hanya scale/translate/opacity yang dipetakan,
 * sehingga tidak memicu layout reflow. Profil `neutral` dipakai saat reduced
 * motion: semua nilai identitas, efek 3D scroll benar-benar mati.
 */
export const SCROLL_DEPTH_PROFILES: Record<ScrollDepthTier, ScrollDepthProfile> = {
  hero: {
    scale: [0.9, 1.05, 0.95],
    y: [30, 0, -30],
    z: [-80, 60, -80],
    opacity: [0.92, 1, 0.96],
  },
  lead: {
    scale: [0.94, 1.03, 0.96],
    y: [18, 0, -18],
    z: [-40, 20, -40],
    opacity: [0.95, 1, 0.97],
  },
  back: {
    scale: [0.97, 1.01, 0.97],
    y: [8, 0, -8],
    z: [0, 0, 0],
    opacity: [0.97, 1, 0.98],
  },
  neutral: {
    scale: [1, 1, 1],
    y: [0, 0, 0],
    z: [0, 0, 0],
    opacity: [1, 1, 1],
  },
};
