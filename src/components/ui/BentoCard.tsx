import type { ReactNode } from "react";
import { InteractiveCard } from "./InteractiveCard";

type BentoCardProps = {
  children: ReactNode;
  className?: string;
  label?: string;
};

export function BentoCard({ children, className, label }: BentoCardProps) {
  return (
    <InteractiveCard className={className}>
      <div className="relative h-full overflow-hidden px-6 py-6 md:px-7 md:py-7">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
        />
        {label ? (
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            {label}
          </p>
        ) : null}
        {children}
      </div>
    </InteractiveCard>
  );
}
