import { internshipData } from "@/data/internshipData";
import { BentoCard } from "@/components/ui/BentoCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function TechStack() {
  const { skills, labels } = internshipData;

  const groups = Array.from(
    new Set(
      skills.hard
        .map((skill) => skill.grup)
        .filter((grup): grup is string => Boolean(grup)),
    ),
  );

  return (
    <Section
      id="keahlian"
      index="06"
      eyebrow={skills.eyebrow}
      title={skills.label}
    >
      <div className="grid gap-4 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          <BentoCard label={labels.hardSkills} className="h-full">
            <div className="grid gap-7 sm:grid-cols-2">
              {groups.map((grup) => (
                <div key={grup} className="border-t border-line pt-4">
                  <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                    {grup}
                  </p>
                  <ul className="space-y-3">
                    {skills.hard
                      .filter((skill) => skill.grup === grup)
                      .map((skill) => (
                        <li key={skill.nama}>
                          <p className="text-sm font-medium text-ink/90">{skill.nama}</p>
                          {skill.keterangan ? (
                            <p className="mt-0.5 text-xs text-muted">
                              {skill.keterangan}
                            </p>
                          ) : null}
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </BentoCard>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-4">
          <BentoCard label={labels.softSkills} className="h-full">
            <ol className="divide-y divide-line">
              {skills.soft.map((skill, index) => (
                <li key={skill.nama} className="flex gap-4 py-3 first:pt-0 last:pb-0">
                  <span className="font-mono text-[10px] text-accent">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-ink/90">{skill.nama}</p>
                    {skill.keterangan ? (
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {skill.keterangan}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </BentoCard>
        </Reveal>
      </div>
    </Section>
  );
}
