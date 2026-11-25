import { internshipData } from "@/data/internshipData";
import { BentoCard } from "@/components/ui/BentoCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Pendahuluan() {
  const { pendahuluan, labels } = internshipData;

  return (
    <Section
      id="pendahuluan"
      index="03"
      eyebrow={pendahuluan.eyebrow}
      title={pendahuluan.label}
    >
      <div className="grid gap-4 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <BentoCard label={labels.latarBelakang} className="h-full">
            <div className="space-y-5 text-[15px] leading-relaxed text-muted">
              {pendahuluan.latarBelakang.map((paragraf, index) => (
                <p key={index}>{paragraf}</p>
              ))}
            </div>
          </BentoCard>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-5">
          <BentoCard label={labels.tujuanMagang} className="h-full">
            <ul className="space-y-4">
              {pendahuluan.tujuanMagang.map((tujuan, index) => (
                <li key={tujuan} className="flex gap-4">
                  <span className="font-mono text-[10px] text-accent">
                    0{index + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-ink/85">{tujuan}</span>
                </li>
              ))}
            </ul>
          </BentoCard>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-12">
          <BentoCard label={labels.manfaat} className="h-full">
            <div className="grid gap-6 md:grid-cols-3">
              {pendahuluan.manfaat.map((manfaat, index) => (
                <div key={index} className="border-l border-line pl-5">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-gold">
                    0{index + 1}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{manfaat}</p>
                </div>
              ))}
            </div>
          </BentoCard>
        </Reveal>
      </div>
    </Section>
  );
}
