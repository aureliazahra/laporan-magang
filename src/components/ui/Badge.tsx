import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "neutral" | "accent" | "gold";

const toneStyles: Record<BadgeTone, string> = {
  neutral: "border-line text-muted",
  accent: "border-accent/40 text-accent",
  gold: "border-gold/40 text-gold",
};

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
};

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[2px] border px-2 py-1 font-mono text-[10px] uppercase leading-none tracking-[0.14em]",
        toneStyles[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
