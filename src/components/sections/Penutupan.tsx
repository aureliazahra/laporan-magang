import { internshipData } from "@/data/internshipData";
import { BentoCard } from "@/components/ui/BentoCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

export function Penutupan() {
  const { penutupan, labels } = internshipData;

  return (
    <Section
      id="penutupan"
      index="07"
      eyebrow={penutupan.eyebrow}
      title={penutupan.label}
    >
      <div className="grid gap-4 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <BentoCard label={labels.kesimpulan} className="h-full">
            <div className="space-y-5">
              {penutupan.kesimpulan.map((paragraf, index) => (
                <p
                  key={index}
                  className={cn(
                    "leading-relaxed text-muted",
                    index === 0 && "text-lg text-ink/90",
                  )}
                >
                  {paragraf}
                </p>
              ))}
            </div>
          </BentoCard>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-5">
          <div className="grid h-full gap-4">
            {penutupan.saran.map((saran) => (
              <BentoCard
                key={saran.untuk}
                label={`${labels.saran} ${saran.untuk}`}
                className="h-full"
              >
                <ul className="space-y-3">
                  {saran.poin.map((poin, index) => (
                    <li key={poin} className="flex gap-4">
                      <span className="font-mono text-[10px] text-gold">
                        0{index + 1}
                      </span>
                      <span className="text-xs leading-relaxed text-ink/85">{poin}</span>
                    </li>
                  ))}
                </ul>
              </BentoCard>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
