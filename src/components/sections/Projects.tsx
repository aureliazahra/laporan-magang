import Image from "next/image";
import { Check, ExternalLink, GitBranch } from "lucide-react";
import type { Project } from "@/data/internshipData";
import { internshipData } from "@/data/internshipData";
import { Badge } from "@/components/ui/Badge";
import { BentoCard } from "@/components/ui/BentoCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

function ProjectCard({
  project,
  horizontal = false,
}: {
  project: Project;
  horizontal?: boolean;
}) {
  const { labels } = internshipData;

  return (
    <BentoCard
      className={cn("flex h-full flex-col", horizontal && "lg:flex-row lg:gap-8")}
    >
      <div className={cn("flex-1", horizontal && "lg:w-1/2")}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Badge tone="accent">{project.kategori}</Badge>
          <span
            className={cn(
              "font-mono text-[10px] uppercase tracking-[0.16em]",
              project.status === "Selesai" ? "text-gold" : "text-muted",
            )}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mt-5 text-balance text-2xl font-semibold tracking-[-0.035em] md:text-3xl">
          {project.judul}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.ringkasan}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="border-l border-accent/50 pl-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              {labels.masalah}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted">{project.masalah}</p>
          </div>
          <div className="border-l border-gold/50 pl-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
              {labels.solusi}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted">{project.solusi}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        <div className="mt-6 border-t border-line pt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            {labels.fiturUtama}
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {project.fiturUtama.map((fitur) => (
              <li
                key={fitur}
                className="flex gap-2 text-xs leading-relaxed text-ink/80"
              >
                <Check size={12} strokeWidth={2} className="mt-0.5 text-gold" />
                {fitur}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-5">
          {project.tautan.demo ? (
            <a
              href={project.tautan.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:text-accent"
            >
              <ExternalLink size={13} strokeWidth={1.5} />
              {labels.demo}
            </a>
          ) : null}
          {project.tautan.repo ? (
            <a
              href={project.tautan.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
            >
              <GitBranch size={13} strokeWidth={1.5} />
              {labels.repo}
            </a>
          ) : null}
        </div>
      </div>

      <div
        className={cn(
          "mt-6 overflow-hidden rounded-[2px] border border-line bg-obsidian",
          horizontal && "lg:mt-0 lg:w-1/2 lg:shrink-0",
        )}
      >
        <Image
          src={project.screenshot.src}
          alt={project.screenshot.alt}
          width={1200}
          height={750}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="h-auto w-full"
        />
        <p className="border-t border-line px-4 py-3 font-mono text-[10px] leading-relaxed text-muted">
          {project.screenshot.caption}
        </p>
      </div>
    </BentoCard>
  );
}

export function Projects() {
  const { projek, labels } = internshipData;

  return (
    <Section
      id="proyek"
      index="04"
      eyebrow={internshipData.nav.find((item) => item.id === "proyek")?.label ?? ""}
      title={labels.proyek}
    >
      <div className="grid gap-4 lg:grid-cols-12">
        {projek.map((project, index) => {
          const span =
            index === 0
              ? "lg:col-span-7"
              : index === 1
                ? "lg:col-span-5"
                : "lg:col-span-12";

          return (
            <Reveal key={project.id} delay={index * 0.06} className={span}>
              <ProjectCard project={project} horizontal={index >= 2} />
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
