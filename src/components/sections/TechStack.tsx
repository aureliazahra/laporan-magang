"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";
import { internshipData } from "@/data/internshipData";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

/* Chrome HUD: literal decoratif, bukan konten yang dikelola di internshipData. */
const HUD_TITLE = "04 // SKILL_MATRIX";

/* Class Tailwind ditulis literal agar terdeteksi oleh scanner Tailwind v4. */
const CHAMFER_XS =
  "[clip-path:polygon(0_0,calc(100%_-_6px)_0,100%_6px,100%_100%,6px_100%,0_calc(100%_-_6px))]";

/** Arah datang kapsul, diulang secara deterministik berdasarkan index. */
const ENTRY_VECTORS = [
  { x: -340, y: -420, rotate: -8 },
  { x: 320, y: -380, rotate: 7 },
  { x: -360, y: 320, rotate: 6 },
  { x: 340, y: 280, rotate: -7 },
  { x: 0, y: -460, rotate: 4 },
] as const;

type CapsuleKind = "hard" | "soft";

type CapsuleData = {
  key: string;
  nama: string;
  kind: CapsuleKind;
  index: number;
};

type CapsuleFieldProps = {
  capsules: CapsuleData[];
  progress: MotionValue<number>;
  hardLabel: string;
  softLabel: string;
};

/** Tampilan kapsul statis, dipakai oleh versi animasi maupun fallback. */
function CapsuleShell({ nama, kind }: { nama: string; kind: CapsuleKind }) {
  return (
    <div
      title={nama}
      className={cn(
        "group relative flex h-9 items-center gap-2 overflow-hidden border border-line bg-surface/80 px-2.5",
        "transition-colors duration-300 hover:border-accent/70 hover:bg-accent/10 hover:text-ink",
        CHAMFER_XS,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-1 w-1 shrink-0",
          kind === "hard" ? "bg-gold" : "bg-accent",
        )}
      />
      <span className="truncate font-mono text-[9px] uppercase tracking-[0.1em] text-ink/85 sm:text-[10px]">
        {nama}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-accent/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
    </div>
  );
}

/** Satu kapsul: hook dipanggil di sini, bukan di dalam loop .map(). */
function Capsule({
  capsule,
  progress,
}: {
  capsule: CapsuleData;
  progress: MotionValue<number>;
}) {
  const vector = ENTRY_VECTORS[capsule.index % ENTRY_VECTORS.length];
  const groupOffset = capsule.kind === "soft" ? 0.08 : 0;
  const start = 0.06 + (capsule.index % 8) * 0.018 + groupOffset;
  const range: [number, number] = [start, start + 0.34];

  const x = useTransform(progress, range, [vector.x, 0]);
  const rawY = useTransform(progress, range, [vector.y, 0]);
  const rotate = useTransform(progress, range, [vector.rotate, 0]);
  const scale = useTransform(progress, range, [0.82, 1]);
  const opacity = useTransform(progress, range, [0, 1]);

  /** Spring pada sumbu Y memberi rasa jatuh dengan sedikit overshoot. */
  const y = useSpring(rawY, { stiffness: 170, damping: 16, mass: 0.8 });

  return (
    <motion.div
      className={cn("min-w-0 will-change-transform", CHAMFER_XS)}
      style={{ x, y, rotate, scale, opacity }}
    >
      <CapsuleShell nama={capsule.nama} kind={capsule.kind} />
    </motion.div>
  );
}

/** Judul besar yang memudar saat kapsul mulai berjatuhan. */
function DossierTitle({
  progress,
  title,
  eyebrow,
}: {
  progress: MotionValue<number>;
  title: string;
  eyebrow: string;
}) {
  const opacity = useTransform(progress, [0, 0.2, 0.55], [1, 1, 0]);
  const y = useTransform(progress, [0, 0.55], [0, -120]);
  const scale = useTransform(progress, [0, 0.55], [1, 0.88]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-5"
      style={{ opacity, y, scale }}
    >
      <div className="text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
          {eyebrow}
        </p>
        <h2 className="mt-4 text-balance text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.06em] text-ink">
          {title}
        </h2>
        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          {HUD_TITLE}
        </p>
      </div>
    </motion.div>
  );
}

/** Grid akhir kapsul di dalam monitor HUD. */
function CapsuleField({
  capsules,
  progress,
  hardLabel,
  softLabel,
}: CapsuleFieldProps) {
  const hard = capsules.filter((capsule) => capsule.kind === "hard");
  const soft = capsules.filter((capsule) => capsule.kind === "soft");

  return (
    <div className="absolute inset-0 flex items-center justify-center px-5 pb-14 pt-16 sm:px-8">
      <div className="grid w-full max-w-6xl grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-5">
        <p className="col-span-full font-mono text-[9px] uppercase tracking-[0.22em] text-gold">
          {hardLabel} {"//"} {String(hard.length).padStart(2, "0")}
        </p>
        {hard.map((capsule) => (
          <Capsule key={capsule.key} capsule={capsule} progress={progress} />
        ))}

        <p className="col-span-full mt-3 font-mono text-[9px] uppercase tracking-[0.22em] text-accent">
          {softLabel} {"//"} {String(soft.length).padStart(2, "0")}
        </p>
        {soft.map((capsule) => (
          <Capsule key={capsule.key} capsule={capsule} progress={progress} />
        ))}
      </div>
    </div>
  );
}

export function TechStack() {
  const { skills, labels } = internshipData;
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  /** Progress 0 → 1 tepat selama layer sticky terkunci di layar. */
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    mass: 0.4,
  });

  const capsules: CapsuleData[] = [
    ...skills.hard.map((skill, index) => ({
      key: `hard-${skill.nama}`,
      nama: skill.nama,
      kind: "hard" as const,
      index,
    })),
    ...skills.soft.map((skill, index) => ({
      key: `soft-${skill.nama}`,
      nama: skill.nama,
      kind: "soft" as const,
      index: skills.hard.length + index,
    })),
  ];

  /** Reduced motion: tanpa 200vh/sticky, semua kapsul langsung terbaca. */
  if (reduceMotion) {
    return (
      <Section
        id="keahlian"
        index="04"
        eyebrow={skills.eyebrow}
        title={skills.label}
      >
        <Stagger className="grid w-full grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-5">
          <StaggerItem className="col-span-full font-mono text-[9px] uppercase tracking-[0.22em] text-gold">
            {labels.hardSkills}
          </StaggerItem>
          {capsules
            .filter((capsule) => capsule.kind === "hard")
            .map((capsule) => (
              <StaggerItem key={capsule.key}>
                <CapsuleShell nama={capsule.nama} kind={capsule.kind} />
              </StaggerItem>
            ))}

          <StaggerItem className="col-span-full mt-3 font-mono text-[9px] uppercase tracking-[0.22em] text-accent">
            {labels.softSkills}
          </StaggerItem>
          {capsules
            .filter((capsule) => capsule.kind === "soft")
            .map((capsule) => (
              <StaggerItem key={capsule.key}>
                <CapsuleShell nama={capsule.nama} kind={capsule.kind} />
              </StaggerItem>
            ))}
        </Stagger>
      </Section>
    );
  }

  return (
    <Section
      id="keahlian"
      index="04"
      eyebrow={skills.eyebrow}
      title={skills.label}
      hideHeader
      className="py-0 md:py-0"
    >
      <div ref={stageRef} className="relative h-[200vh]">
        <div className="sticky top-0 h-screen overflow-hidden">
          <span
            aria-hidden="true"
            className="pattern-grid pointer-events-none absolute inset-0 opacity-50"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(8,8,10,0.9)_100%)]"
          />

          <DossierTitle
            progress={smooth}
            title={skills.label}
            eyebrow={skills.eyebrow}
          />

          <CapsuleField
            capsules={capsules}
            progress={smooth}
            hardLabel={labels.hardSkills}
            softLabel={labels.softSkills}
          />

          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent"
            style={{ scaleX: smooth }}
          />
        </div>
      </div>
    </Section>
  );
}
