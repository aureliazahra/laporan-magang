import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { internshipData } from "@/data/internshipData";
import { Badge } from "@/components/ui/Badge";
import { BentoCard } from "@/components/ui/BentoCard";
import { Icon } from "@/components/ui/Icon";
import { InteractiveCard } from "@/components/ui/InteractiveCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";

console.log({ Badge, BentoCard, Icon, InteractiveCard, Reveal, Section, SectionHeader, Image, ArrowUpRight });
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
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        {/* Featured portrait — pertama di DOM agar muncul di atas saat mobile. */}
        <Reveal className="order-first lg:order-none lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <InteractiveCard className="h-full">
            <figure className="group/portrait relative h-[520px] w-full sm:h-[600px] lg:h-[680px]">
              <div className="relative h-full w-full overflow-hidden rounded-[2px] bg-gradient-to-br from-accent via-line to-gold p-px">
                <div className="relative h-full w-full overflow-hidden rounded-[1px] bg-obsidian">
                  <Image
                    src={biodata.foto.src}
                    alt={biodata.foto.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover/portrait:scale-[1.05]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent"
                  />
                </div>
              </div>

              <figcaption className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 border border-line bg-obsidian/90 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink">
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-accent" />
                {biodata.fotoBadge}
              </figcaption>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-2 -top-2 h-10 w-10 border-l border-t border-accent/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -right-2 h-10 w-10 border-b border-r border-gold/70"
              />
            </figure>
          </InteractiveCard>
        </Reveal>

        {/* Konten editorial — kolom kiri saat desktop. */}
        <Reveal
          delay={0.06}
          className="lg:col-span-7 lg:col-start-1 lg:row-start-1"
        >
          <div className="flex h-full flex-col">
            <SectionHeader
              index="01"
              eyebrow={biodata.eyebrow}
              title={biodata.label}
            />

            <BentoCard className="mt-8 h-full">
              <span
                aria-hidden="true"
                className="mb-4 block h-px w-12 bg-accent"
              />
              <h3 className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-5xl">
                {biodata.namaLengkap}
              </h3>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/85 md:text-lg">
                {biodata.profilSingkat}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                <Badge tone="gold">{biodata.jurusan}</Badge>
                <Badge>
                  {labels.periodeMagang}: {hero.periode.label}
                </Badge>
              </div>

              <div className="mt-8 flex items-stretch gap-4 border-t border-line pt-6">
                <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-[2px] border border-line bg-obsidian">
                  <Image
                    src={biodata.foto.src}
                    alt={biodata.foto.alt}
                    width={96}
                    height={120}
                    sizes="96px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                    {labels.alamat}
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink/90">
                    {biodata.sekolah.nama}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {biodata.sekolah.alamat}
                  </p>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    {biodata.jurusan}
                  </p>
                </div>
              </div>
            </BentoCard>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <BentoCard label={labels.kontak}>
                <a
                  href={`mailto:${biodata.kontak.email}`}
                  className="break-all text-sm text-ink/85 underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {biodata.kontak.email}
                </a>
                <p className="mt-3 font-mono text-xs text-muted">
                  {biodata.kontak.telepon}
                </p>
              </BentoCard>

              <BentoCard label={labels.profilSiswa}>
                <p className="font-mono text-xs text-ink/85">
                  {labels.nisn}: <span className="text-ink">{hero.nisn}</span>
                </p>
                <p className="mt-2 font-mono text-xs text-ink/85">
                  {labels.kelas}: <span className="text-ink">{hero.kelas}</span>
                </p>
              </BentoCard>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-12">
          <div className="flex flex-wrap gap-3 border-t border-line pt-6">
            {biodata.tautan.map((tautan) => (
              <a
                key={tautan.label}
                href={tautan.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-[2px] border border-line bg-surface px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-accent/50 hover:text-ink"
              >
                <Icon name={tautan.icon} size={14} className="text-gold" />
                {tautan.label}
                <ArrowUpRight
                  size={12}
                  strokeWidth={1.75}
                  className="opacity-50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
