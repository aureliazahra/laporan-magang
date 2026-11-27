"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { DokumentasiItem } from "@/data/internshipData";
import { internshipData } from "@/data/internshipData";
import { InteractiveCard } from "@/components/ui/InteractiveCard";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import {
  EASE_OUT_EXPO,
  SCROLL_DEPTH_PROFILES,
  SCROLL_DEPTH_RANGE,
  type ScrollDepthTier,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/* -------------------------------------------------------------------------- */
/*  Konfigurasi tunnel 3D                                                      */
/* -------------------------------------------------------------------------- */

/** Jarak antar tile di sumbu Z (px). Makin besar = makin terasa "terowongan". */
const GAP = 1000;
/** Jarak kamera ke bidang layar (px). Makin kecil = efek perspektif makin kuat. */
const PERSPECTIVE = 1200;
/** Tinggi scroll per foto (vh). Makin besar = scroll makin panjang & halus. */
const VH_PER_ITEM = 100;

/** Posisi x/y tiap tile supaya selang-seling, bukan lurus di tengah. */
const SLOTS = [
  { x: "-14vw", y: "-6vh" },
  { x: "14vw", y: "8vh" },
  { x: "-16vw", y: "9vh" },
  { x: "12vw", y: "-9vh" },
  { x: "0vw", y: "0vh" },
] as const;

/* -------------------------------------------------------------------------- */
/*  Fallback grid (dipakai saat prefers-reduced-motion)                        */
/* -------------------------------------------------------------------------- */

const TILE_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
] as const;

type ScrollProgress = ReturnType<typeof useScroll>["scrollYProgress"];

const depthTierFor = (index: number): ScrollDepthTier =>
  index === 0 ? "hero" : index === 1 ? "lead" : "back";

type OpenHandler = (item: DokumentasiItem, trigger: HTMLButtonElement) => void;

type GalleryTileProps = {
  item: DokumentasiItem;
  tier: ScrollDepthTier;
  className: string;
  lihatFotoLabel: string;
  scrollYProgress: ScrollProgress;
  reduceMotion: boolean | null;
  onOpen: OpenHandler;
};

/**
 * Tile grid biasa (versi lama). Sekarang hanya dipakai sebagai fallback
 * untuk pengguna dengan prefers-reduced-motion.
 */
function GalleryTile({
  item,
  tier,
  className,
  lihatFotoLabel,
  scrollYProgress,
  reduceMotion,
  onOpen,
}: GalleryTileProps) {
  const { scale, y, z, opacity } = useTransform(
    scrollYProgress,
    SCROLL_DEPTH_RANGE,
    reduceMotion ? SCROLL_DEPTH_PROFILES.neutral : SCROLL_DEPTH_PROFILES[tier],
  );

  return (
    <motion.div
      className={cn(
        "relative h-full will-change-transform",
        tier === "hero" && "z-10",
        tier === "lead" && "z-[5]",
      )}
      style={{ scale, y, z, opacity, transformPerspective: 1200 }}
    >
      <InteractiveCard className="h-full">
        <button
          type="button"
          onClick={(event) => onOpen(item, event.currentTarget)}
          aria-label={`${lihatFotoLabel}: ${item.judul}`}
          className={cn(
            "group/tile relative block h-full w-full overflow-hidden text-left",
            className,
          )}
        >
          <Image
            src={item.foto.src}
            alt={item.foto.alt}
            fill
            sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 58vw, 45vw"
            className="object-cover transition-transform duration-700 ease-out group-hover/tile:scale-[1.05]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover/tile:scale-x-100"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-px origin-top scale-y-0 bg-gold transition-transform duration-500 group-hover/tile:scale-y-100"
          />

          <span className="absolute inset-x-0 bottom-0 block p-5">
            <span className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
              {item.kategori}
              <span className="h-px w-6 bg-gold/50" aria-hidden="true" />
              <span className="text-muted">{item.tanggal}</span>
            </span>
            <span className="mt-2 block text-balance text-lg font-medium leading-snug tracking-[-0.03em] text-ink">
              {item.judul}
            </span>
            <span className="mt-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors group-hover/tile:text-accent">
              {lihatFotoLabel}
              <span aria-hidden="true">↗</span>
            </span>
          </span>
        </button>
      </InteractiveCard>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Tunnel 3D (scroll = kamera maju / mundur)                                  */
/* -------------------------------------------------------------------------- */

type TunnelTileProps = {
  item: DokumentasiItem;
  index: number;
  count: number;
  progress: MotionValue<number>;
  lihatFotoLabel: string;
  onOpen: OpenHandler;
};

function TunnelTile({
  item,
  index,
  count,
  progress,
  lihatFotoLabel,
  onOpen,
}: TunnelTileProps) {
  const slot = SLOTS[index % SLOTS.length];
  const step = 1 / Math.max(count - 1, 1);
  // progress saat tile ini tepat berada di depan kamera
  const p = index * step;

  // jauh: transparan -> mendekat: muncul -> lewat kamera: hilang
  const opacity = useTransform(
    progress,
    [p - step * 2.2, p - step * 1.1, p, p + step * 0.55],
    [0, 0.35, 1, 0],
  );
  // tile yang transparan tidak boleh menangkap klik
  const pointerEvents = useTransform(opacity, (o) => (o > 0.5 ? "auto" : "none"));

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      style={{ x: slot.x, y: slot.y, z: -index * GAP, opacity, pointerEvents }}
    >
      <InteractiveCard className="relative aspect-[4/3] w-[72vw] sm:w-[min(48vw,640px)]">
        <button
          type="button"
          onClick={(event) => onOpen(item, event.currentTarget)}
          aria-label={`${lihatFotoLabel}: ${item.judul}`}
          className="group/tile relative block h-full w-full overflow-hidden text-left"
        >
          <Image
            src={item.foto.src}
            alt={item.foto.alt}
            fill
            sizes="(max-width: 640px) 72vw, 640px"
            priority={index === 0}
            className="object-cover transition-transform duration-700 ease-out group-hover/tile:scale-[1.05]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover/tile:scale-x-100"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-px origin-top scale-y-0 bg-gold transition-transform duration-500 group-hover/tile:scale-y-100"
          />

          <span className="absolute inset-x-0 bottom-0 block p-5">
            <span className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
              {item.kategori}
              <span className="h-px w-6 bg-gold/50" aria-hidden="true" />
              <span className="text-muted">{item.tanggal}</span>
            </span>
            <span className="mt-2 block text-balance text-lg font-medium leading-snug tracking-[-0.03em] text-ink">
              {item.judul}
            </span>
            <span className="mt-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors group-hover/tile:text-accent">
              {lihatFotoLabel}
              <span aria-hidden="true">↗</span>
            </span>
          </span>
        </button>
      </InteractiveCard>
    </motion.div>
  );
}

type TunnelProps = {
  items: DokumentasiItem[];
  lihatFotoLabel: string;
  onOpen: OpenHandler;
};

function Tunnel({ items, lihatFotoLabel, onOpen }: TunnelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const count = items.length;

  // Progress dihitung dari container tinggi ini, bukan dari seluruh section,
  // sehingga 0 -> 1 persis selama layar sticky "terkunci".
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    mass: 0.4,
  });
  // scene maju ke arah kamera (z positif) saat scroll ke bawah
  const sceneZ = useTransform(smooth, [0, 1], [0, (count - 1) * GAP]);

  return (
    <div
      ref={ref}
      className="relative"
      style={{ height: `${Math.max(count, 1) * VH_PER_ITEM}vh` }}
    >
      <div
        className="sticky top-0 h-screen overflow-hidden"
        style={{ perspective: PERSPECTIVE }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d", z: sceneZ }}
        >
          {items.map((item, index) => (
            <TunnelTile
              key={item.id}
              item={item}
              index={index}
              count={count}
              progress={smooth}
              lihatFotoLabel={lihatFotoLabel}
              onOpen={onOpen}
            />
          ))}
        </motion.div>

        {/* progress bar tipis di bawah layar */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent"
          style={{ scaleX: smooth }}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section utama                                                              */
/* -------------------------------------------------------------------------- */

export function Dokumentasi() {
  const { dokumentasi, labels } = internshipData;
  const [active, setActive] = useState<DokumentasiItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const reduceMotion = useReducedMotion();
  // Hanya dipakai oleh fallback grid (reduced motion).
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  const close = useCallback(() => setActive(null), []);

  function open(item: DokumentasiItem, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setActive(item);
  }

  useEffect(() => {
    if (!active) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLButtonElement>("button")?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [active, close]);

  return (
    <Section
      ref={sectionRef}
      id="dokumentasi"
      index="06"
      eyebrow={labels.dokumentasiEyebrow}
      title={labels.dokumentasi}
    >
      {reduceMotion ? (
        <Stagger className="grid gap-4 lg:grid-cols-12">
          {dokumentasi.map((item, index) => (
            <StaggerItem
              key={item.id}
              className={cn("min-w-0", TILE_SPANS[index % TILE_SPANS.length])}
            >
              <GalleryTile
                item={item}
                tier={depthTierFor(index)}
                className={
                  index < 2
                    ? "min-h-[300px] sm:min-h-[360px]"
                    : "min-h-[230px] sm:min-h-[270px]"
                }
                lihatFotoLabel={labels.lihatFoto}
                scrollYProgress={scrollYProgress}
                reduceMotion={reduceMotion}
                onOpen={open}
              />
            </StaggerItem>
          ))}
        </Stagger>
      ) : (
        <Tunnel
          items={dokumentasi}
          lihatFotoLabel={labels.lihatFoto}
          onOpen={open}
        />
      )}

      {mounted
        ? createPortal(
            <AnimatePresence>
              {active ? (
                <motion.div
                  key="lightbox"
                  className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <button
                    type="button"
                    aria-label={labels.tutup}
                    onClick={close}
                    className="absolute inset-0 bg-obsidian/95"
                  />
                  <motion.div
                    ref={dialogRef}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="dokumentasi-lightbox-title"
                    className="relative w-full max-w-5xl border border-line bg-surface"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  >
                    <div className="relative h-[42vh] w-full bg-obsidian sm:h-[60vh]">
                      <Image
                        src={active.foto.src}
                        alt={active.foto.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 90vw"
                        className="object-contain"
                      />
                    </div>
                    <div className="flex flex-col gap-5 border-t border-line p-5 md:flex-row md:items-start md:justify-between md:p-7">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                          {active.kategori}
                        </p>
                        <h3
                          id="dokumentasi-lightbox-title"
                          className="mt-2 text-balance text-xl font-semibold tracking-[-0.035em] sm:text-2xl"
                        >
                          {active.judul}
                        </h3>
                        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                          {labels.tanggalKegiatan}: {active.tanggal}
                        </p>
                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/80">
                          {active.deskripsi}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={close}
                        aria-label={labels.tutup}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-line text-muted transition-colors hover:border-accent hover:text-ink"
                      >
                        <X size={16} strokeWidth={1.5} />
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </Section>
  );
}