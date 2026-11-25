import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { internshipData } from "@/data/internshipData";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { InteractiveCard } from "@/components/ui/InteractiveCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";

/* Chrome HUD: literal decoratif, bukan konten yang dikelola di internshipData. */
const HUD = {
  pass: "OPERATOR // INTERNSHIP PASS",
  verified: "ACTIVE // VERIFIED",
  dossier: "01 // BIODATA_DOSSIER",
  links: "// COMMS.LINK",
} as const;

/* Class Tailwind ditulis literal agar terdeteksi oleh scanner Tailwind v4. */
const CHAMFER_SM =
  "[clip-path:polygon(0_0,calc(100%_-_10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%_-_10px))]";
const CHAMFER_MD =
  "[clip-path:polygon(0_0,calc(100%_-_16px)_0,100%_16px,100%_100%,16px_100%,0_calc(100%_-_16px))]";
const CHAMFER_LG =
  "[clip-path:polygon(0_0,calc(100%_-_22px)_0,100%_22px,100%_100%,22px_100%,0_calc(100%_-_22px))]";
const SCANLINE =
  "bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]";

/** Lebar batang barcode deterministik — aman untuk SSR/hydration. */
const BARCODE_WIDTHS = [
  2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 1, 3, 2, 1, 4, 1, 1, 2, 3, 1, 2, 1, 4, 2, 1,
  1, 3, 2, 1, 4, 1, 2, 1, 3,
];

type DataModuleProps = {
  code: string;
  label: string;
  children: ReactNode;
};

/** Modul data bergaya terminal dengan sudut terpotong. */
function DataModule({ code, label, children }: DataModuleProps) {
  return (
    <div
      className={`relative bg-gradient-to-br from-line to-line/40 p-px ${CHAMFER_SM}`}
    >
      <div className={`relative h-full bg-surface px-4 py-4 ${CHAMFER_SM}`}>
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            {label}
          </p>
          <span className="font-mono text-[9px] text-accent">{code}</span>
        </div>
        <div className="mt-3">{children}</div>
      </div>
    </div>
  );
}

export function Biodata() {
  const { biodata, hero, labels } = internshipData;

  return (
    <Section
      id="biodata"
      index="01"
      eyebrow={biodata.eyebrow}
      title={biodata.label}
      hideHeader
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* ---------------------------------------------------------------- */}
        {/* Digital ID Card — lanyard badge dengan tilt halus.              */}
        {/* ---------------------------------------------------------------- */}
        <Reveal className="order-first lg:order-none lg:col-span-5">
          <InteractiveCard className={`h-full rounded-none p-0 ${CHAMFER_MD}`}>
            <div
              className={`relative flex h-full flex-col bg-gradient-to-br from-accent via-line to-gold p-px ${CHAMFER_MD}`}
            >
              <div
                className={`relative flex h-full flex-col bg-obsidian ${CHAMFER_MD}`}
              >
                {/* Slot lanyard digital */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[calc(50%-24px)] top-0 h-3 w-px bg-line"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[calc(50%+24px)] top-0 h-3 w-px bg-line"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-2 h-2.5 w-12 -translate-x-1/2 rounded-full border border-line bg-surface"
                />

                <div className="flex items-start justify-between gap-3 px-5 pb-4 pt-9 sm:px-6">
                  <div className="min-w-0">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                      {HUD.pass}
                    </p>
                    <p className="mt-1 font-mono text-[10px] tracking-[0.18em] text-muted">
                      {labels.nisn} / {hero.nisn}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-mono text-lg leading-none text-gold"
                  >
                    +
                  </span>
                </div>

                {/* Foto dossier */}
                <div className="px-5 sm:px-6">
                  <figure
                    className={`relative aspect-[4/5] bg-gradient-to-br from-accent/70 via-line to-gold/70 p-[3px] ${CHAMFER_MD}`}
                  >
                    <div
                      className={`relative h-full w-full overflow-hidden bg-obsidian ${CHAMFER_SM}`}
                    >
                      <Image
                        src={biodata.foto.src}
                        alt={biodata.foto.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 ${SCANLINE}`}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/75 via-transparent to-obsidian/20"
                      />
                    </div>

                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-3 font-mono text-xs leading-none text-accent/80"
                    >
                      +
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3 right-3 font-mono text-xs leading-none text-gold/80"
                    >
                      +
                    </span>

                    <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-2 border border-line bg-obsidian/90 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                      />
                      {HUD.verified}
                    </span>

                    <figcaption className="absolute bottom-3 left-3 z-10 border-l-2 border-accent bg-obsidian/85 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                      {biodata.fotoBadge}
                    </figcaption>
                  </figure>
                </div>

                {/* Label vertikal di pinggir kartu */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 top-1/3 hidden font-mono text-[9px] uppercase tracking-[0.24em] text-muted/60 [writing-mode:vertical-rl] md:block"
                >
                  {labels.profilSiswa}
                </span>

                {/* Footer kartu: jurusan, kelas, serial & barcode */}
                <div className="mt-auto px-5 pb-6 pt-6 sm:px-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                        {labels.profilSiswa}
                      </p>
                      <p className="mt-1 text-sm font-semibold leading-snug text-ink">
                        {biodata.jurusan}
                      </p>
                    </div>
                    <Badge tone="gold" className="shrink-0">
                      {hero.kelas}
                    </Badge>
                  </div>

                  <div className="mt-5 border-t border-line pt-4">
                    <div className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.18em]">
                      <span className="text-muted">ID.SERIAL</span>
                      <span className="tracking-[0.2em] text-ink">{hero.nisn}</span>
                    </div>
                    <div
                      aria-hidden="true"
                      className="mt-3 flex h-9 items-stretch gap-[2px] overflow-hidden"
                    >
                      {BARCODE_WIDTHS.map((width, index) => (
                        <span
                          key={index}
                          className="h-full bg-ink/80"
                          style={{ width: `${width}px` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </InteractiveCard>
        </Reveal>

        {/* ---------------------------------------------------------------- */}
        {/* Tactical Digital Info Panel                                      */}
        {/* ---------------------------------------------------------------- */}
        <Reveal delay={0.06} className="lg:col-span-7">
          <div
            className={`relative h-full overflow-hidden bg-gradient-to-br from-line via-surface to-line/60 p-px ${CHAMFER_LG}`}
          >
            <span
              aria-hidden="true"
              className="pattern-grid pointer-events-none absolute inset-0 opacity-40"
            />
            <div
              className={`relative h-full bg-surface/80 px-5 py-6 sm:px-8 sm:py-8 ${CHAMFER_LG}`}
            >
              {/* Header dossier */}
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                  {HUD.dossier}
                </p>
                <span
                  aria-hidden="true"
                  className="font-mono text-[10px] tracking-[0.2em] text-muted"
                >
                  + + +
                </span>
              </div>

              <div className="mt-6 flex items-start gap-4">
                <SectionHeader
                  index="01"
                  eyebrow={biodata.eyebrow}
                  title={biodata.namaLengkap}
                  className="min-w-0 flex-1 [&_h2]:text-[clamp(2.25rem,5vw,4rem)] [&_h2]:font-bold [&_h2]:leading-[0.98] [&_h2]:tracking-[-0.06em]"
                />
                <span
                  aria-hidden="true"
                  className="hidden font-mono text-[9px] uppercase tracking-[0.24em] text-muted/80 [writing-mode:vertical-rl] sm:block"
                >
                  {biodata.label}
                </span>
              </div>

              {/* Profil singkat dalam bingkai cut-corner */}
              <div
                className={`mt-7 bg-gradient-to-r from-accent/60 via-line to-gold/40 p-px ${CHAMFER_SM}`}
              >
                <div
                  className={`relative bg-obsidian/80 px-5 py-5 ${CHAMFER_SM}`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-2 font-mono text-[10px] leading-none text-accent"
                  >
                    +
                  </span>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                    {labels.profilSiswa}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/85 md:text-base">
                    {biodata.profilSingkat}
                  </p>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-2 right-3 font-mono text-[10px] leading-none text-gold"
                  >
                    +
                  </span>
                </div>
              </div>

              {/* Modul data taktis */}
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <DataModule code="A1" label={labels.alamat}>
                  <p className="text-sm font-semibold leading-snug text-ink">
                    {biodata.sekolah.nama}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {biodata.sekolah.alamat}
                  </p>
                </DataModule>

                <DataModule code="A2" label={labels.periodeMagang}>
                  <p className="font-mono text-[11px] leading-snug text-gold">
                    {hero.periode.label}
                  </p>
                  <p className="mt-2 font-mono text-[9px] tracking-[0.08em] text-muted">
                    {hero.periode.mulai} <span className="text-accent">→</span>{" "}
                    {hero.periode.selesai}
                  </p>
                </DataModule>

                <DataModule code="A3" label={labels.kontak}>
                  <a
                    href={`mailto:${biodata.kontak.email}`}
                    className="block break-all text-xs text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {biodata.kontak.email}
                  </a>
                  <a
                    href={`tel:${biodata.kontak.telepon.replace(/[^0-9+]/g, "")}`}
                    className="mt-2 block font-mono text-[11px] text-muted transition-colors hover:text-ink"
                  >
                    {biodata.kontak.telepon}
                  </a>
                </DataModule>
              </div>

              {/* HUD action chips */}
              <div className="mt-7 border-t border-line pt-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                    {HUD.links}
                  </p>
                  <span className="font-mono text-[9px] text-gold">
                    [{String(biodata.tautan.length).padStart(2, "0")}]
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {biodata.tautan.map((tautan) => (
                    <a
                      key={tautan.label}
                      href={tautan.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`group relative inline-flex items-center gap-2 bg-surface px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink ${CHAMFER_SM}`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-accent/60 to-gold/50"
                      />
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-px bg-surface ${CHAMFER_SM}`}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-accent/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <Icon
                        name={tautan.icon}
                        size={14}
                        className="relative z-10 text-gold"
                      />
                      <span className="relative z-10">{tautan.label}</span>
                      <ArrowUpRight
                        size={12}
                        strokeWidth={1.75}
                        className="relative z-10 opacity-50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
