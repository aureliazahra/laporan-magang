import { internshipData } from "@/data/internshipData";
import { BentoCard } from "@/components/ui/BentoCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Iduka() {
  const { iduka, labels } = internshipData;

  return (
    <Section id="iduka" index="02" eyebrow={iduka.eyebrow} title={iduka.label}>
      <div className="grid gap-4 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <BentoCard className="h-full">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
              {iduka.namaPerusahaan}
            </p>
            <p className="mt-6 text-xl font-medium leading-snug tracking-[-0.025em] md:text-2xl">
              {iduka.bidangUsaha}
            </p>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">
              {iduka.deskripsiSingkat}
            </p>
            <div className="mt-8 grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {labels.alamat}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink/85">{iduka.alamat}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {labels.website}
                </p>
                <a
                  href={iduka.website}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block break-all font-mono text-xs text-ink/85 underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {iduka.website.replace(/^https?:\/\//, "")}
                </a>
              </div>
            </div>
          </BentoCard>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-5">
          <BentoCard label={iduka.divisiPenempatan} className="h-full">
            <ul className="divide-y divide-line">
              {iduka.struktur.map((item, index) => (
                <li key={item.peran} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                  <span className="font-mono text-[10px] text-gold">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-ink/90">{item.peran}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {item.keterangan}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </BentoCard>
        </Reveal>
      </div>
    </Section>
  );
}
