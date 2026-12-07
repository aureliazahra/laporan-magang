import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { internshipData } from "@/data/internshipData";
import { Badge } from "@/components/ui/Badge";
import { BentoCard } from "@/components/ui/BentoCard";
import { ParallaxIndex } from "@/components/ui/ParallaxIndex";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  const { hero, labels } = internshipData;

  return (
    <section id="beranda" className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pattern-grid pattern-fade-b pointer-events-none absolute inset-0 opacity-70"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-20 sm:px-8 md:pb-28 md:pt-28 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-8 flex flex-wrap items-center gap-4">
                <Badge tone="accent">{labels.merek}</Badge>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {hero.periode.label}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="max-w-4xl text-balance text-[clamp(2.4rem,6vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
                {hero.judulLaporan}
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
                {hero.tagline}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#proyek"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-accent px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent-deep"
                >
                  {labels.lihatProyek}
                  <ArrowUpRight size={14} strokeWidth={1.75} />
                </a>
                <a
                  href="#biodata"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-line px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-muted hover:text-ink"
                >
                  {labels.profilSiswa}
                  <ArrowRight size={14} strokeWidth={1.75} />
                </a>
                <a
                  href="/images/docs/2627_XIIRPLC_AURELIA%20ZAHRA.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-line px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-muted hover:text-ink"
                >
                  {labels.lihatJurnal}
                  <FileText size={14} strokeWidth={1.75} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                <span>
                  {labels.nama} <span className="ml-2 text-ink">{hero.namaLengkap}</span>
                </span>
                <span>
                  {labels.nisn} <span className="ml-2 text-ink">{hero.nisn}</span>
                </span>
                <span>
                  {labels.kelas} <span className="ml-2 text-ink">{hero.kelas}</span>
                </span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <div className="grid h-full gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {hero.highlight.map((metric, index) => (
                <Reveal key={metric.label} delay={0.08 + index * 0.06} className="h-full">
                  <BentoCard className="h-full">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                          {metric.label}
                        </p>
                        <p className="mt-4 font-mono text-4xl font-medium tracking-[-0.05em] text-gold">
                          {metric.value}
                        </p>
                        {metric.hint ? (
                          <p className="mt-1 font-mono text-[10px] text-muted">{metric.hint}</p>
                        ) : null}
                      </div>
                      <ParallaxIndex
                        value={`0${index + 1}`}
                        className="font-mono text-[10px] text-line"
                      />
                    </div>
                  </BentoCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
