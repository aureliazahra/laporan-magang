import type { ReactNode, RefObject } from "react";
import { cn } from "@/lib/utils";
import { ParallaxIndex } from "./ParallaxIndex";
import { Reveal } from "./Reveal";

type SectionHeaderProps = {
  index: string;
  eyebrow: string;
  title: string;
  className?: string;
};

/** Header section yang bisa dipakai ulang di dalam grid (layout split). */
export function SectionHeader({
  index,
  eyebrow,
  title,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div>
        <div className="mb-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em]">
          <ParallaxIndex value={index} className="text-gold" />
          <span className="h-px w-8 bg-line" aria-hidden="true" />
          <span className="text-muted">{eyebrow}</span>
        </div>
        <h2 className="max-w-3xl text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.04em] sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </div>
      <span className="hidden font-mono text-[10px] tracking-[0.2em] text-muted md:block">
        / {index}
      </span>
    </div>
  );
}

type SectionProps = SectionHeaderProps & {
  id: string;
  children: ReactNode;
  /** Sembunyikan header default saat section mengelola headernya sendiri. */
  hideHeader?: boolean;
  /** Ref opsional, misalnya sebagai target useScroll pada section galeri. */
  ref?: RefObject<HTMLElement | null>;
};

export function Section({
  id,
  index,
  eyebrow,
  title,
  children,
  className,
  hideHeader = false,
  ref,
}: SectionProps) {
  return (
    <section
      ref={ref}
      id={id}
      className={cn("scroll-mt-24 border-t border-line py-20 md:py-28", className)}
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {hideHeader ? null : (
          <Reveal className="mb-10 md:mb-14">
            <SectionHeader index={index} eyebrow={eyebrow} title={title} />
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
