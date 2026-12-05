import type { ReactNode } from "react";
import Image from "next/image";
import { internshipData } from "@/data/internshipData";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

/* Chrome HUD: literal decoratif, bukan konten yang dikelola di internshipData. */
const HUD = {
  brief: "// BRIEF",
  uplink: "// SATLINK_UPLINK_02",
  status: "IDUKA // LINK_ACTIVE",
} as const;

/* Class Tailwind ditulis literal agar terdeteksi oleh scanner Tailwind v4. */
const CHAMFER_SM =
  "[clip-path:polygon(0_0,calc(100%_-_10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%_-_10px))]";
const CHAMFER_MD =
  "[clip-path:polygon(0_0,calc(100%_-_16px)_0,100%_16px,100%_100%,16px_100%,0_calc(100%_-_16px))]";
const SWEEP =
  "bg-[conic-gradient(from_0deg,transparent_0deg,rgba(245,158,11,0.85)_70deg,transparent_140deg,rgba(255,30,66,0.6)_240deg,transparent_310deg)]";

type TerminalPanelProps = {
  code: string;
  label: string;
  children: ReactNode;
};

/** Modul data terminal: statis, sudut tajam, garis koordinat tipis. */
function TerminalPanel({ code, label, children }: TerminalPanelProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-br from-line to-line/40 p-px",
        CHAMFER_SM,
      )}
    >
      <span
        aria-hidden="true"
        className="pattern-grid pointer-events-none absolute inset-0 opacity-40"
      />
      <div className={cn("relative h-full bg-surface/80 px-5 py-5", CHAMFER_SM)}>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-4 font-mono text-[10px] leading-none text-accent"
        >
          +
        </span>
        <div className="flex items-center justify-between gap-3 pl-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
            {label}
          </p>
          <span className="font-mono text-[9px] text-gold">{code}</span>
        </div>
        <span aria-hidden="true" className="mt-3 block h-px w-full bg-line" />
        <div className="mt-4">{children}</div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 font-mono text-[10px] leading-none text-gold"
        >
          +
        </span>
      </div>
    </div>
  );
}

/** Satu-satunya elemen dengan border cahaya berputar: kartu logo IDUKA. */
function LogoModule({
  src,
  alt,
  nama,
}: {
  src: string;
  alt: string;
  nama: string;
}) {
  return (
    <div className={cn("relative aspect-[4/3] overflow-hidden bg-obsidian", CHAMFER_MD)}>
      {/* Lapisan cahaya: hanya rotasi transform yang dianimasikan. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2"
      >
        <div
          className={cn(
            "h-full w-full animate-spin motion-reduce:animate-none",
            SWEEP,
          )}
        />
      </div>

      <div className={cn("absolute inset-px bg-obsidian", CHAMFER_MD)}>
        <div className="relative h-full w-full">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 100vw, 32vw"
            className="object-contain p-6 sm:p-8"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(8,8,10,0.75)_100%)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] leading-none text-accent"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 font-mono text-[10px] leading-none text-gold"
          >
            +
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 border-t border-line bg-obsidian/90 px-4 py-3">
          <p className="truncate font-mono text-[9px] uppercase tracking-[0.18em] text-gold">
            {nama}
          </p>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
            {HUD.status}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Iduka() {
  const { iduka, labels } = internshipData;

  return (
    <Section id="iduka" index="02" eyebrow={iduka.eyebrow} title={iduka.label}>
      <div className="relative isolate">
        {/* Background gambar tipis: dekoratif, di belakang seluruh konten. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <Image
            src="/images/docs/20.jpeg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-[0.1]"
          />
        </div>

          <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-4">
            <LogoModule
              src={iduka.logo.src}
              alt={iduka.logo.alt}
              nama={iduka.namaPerusahaan}
            />
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
              {HUD.uplink}
            </p>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-8">
            <div className="grid gap-4">
              <TerminalPanel code="T1" label={iduka.namaPerusahaan}>
                <p className="text-balance text-xl font-semibold leading-snug tracking-[-0.035em] text-ink md:text-2xl">
                  {iduka.bidangUsaha}
                </p>
              </TerminalPanel>

              <TerminalPanel code="T2" label={HUD.brief}>
                <p className="max-w-3xl text-sm leading-relaxed text-ink md:text-base">
                  {iduka.deskripsiSingkat}
                </p>
              </TerminalPanel>

              <TerminalPanel code="T3" label="Misi Perusahaan">
                <ol className="space-y-2">
                  {iduka.misi.map((item, index) => (
                    <li key={item} className="flex gap-4">
                      <span className="font-mono text-[10px] text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="text-sm leading-relaxed text-ink">{item}</p>
                    </li>
                  ))}
                </ol>
              </TerminalPanel>

              <div className="grid gap-4 sm:grid-cols-2">
                <TerminalPanel code="T4" label={labels.alamat}>
                  <p className="text-xs leading-relaxed text-ink">{iduka.alamat}</p>
                </TerminalPanel>

                <TerminalPanel code="T5" label={labels.website}>
                  <a
                    href={iduka.website}
                    target="_blank"
                    rel="noreferrer"
                    className="block break-all font-mono text-xs text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {iduka.website.replace(/^https?:\/\//, "")}
                  </a>
                </TerminalPanel>
              </div>

              <TerminalPanel code="T6" label={iduka.divisiPenempatan}>
                <ol className="divide-y divide-line">
                  {iduka.struktur.map((item, index) => (
                    <li
                      key={item.peran}
                      className="flex gap-4 py-3 first:pt-0 last:pb-0"
                    >
                      <span className="font-mono text-[10px] text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-ink">
                          {item.peran}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink">
                          {item.keterangan}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </TerminalPanel>
            </div>
          </Reveal>
          </div>
      </div>
    </Section>
  );
}
