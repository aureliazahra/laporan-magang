"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { internshipData } from "@/data/internshipData";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { nav, labels, footer } = internshipData;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-obsidian/95">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#beranda" className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center border border-accent/50 font-mono text-[10px] text-accent">
            PK
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink sm:text-[11px]">
            {labels.merek} <span className="text-muted">/ {footer.tahun}</span>
          </span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 md:flex"
        >
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
          className="flex h-9 w-9 items-center justify-center border border-line text-muted transition-colors hover:text-ink md:hidden"
        >
          {open ? <X size={16} strokeWidth={1.5} /> : <Menu size={16} strokeWidth={1.5} />}
        </button>
      </div>

      <div className={cn("border-t border-line md:hidden", open ? "block" : "hidden")}>
        <nav aria-label="Navigasi mobile" className="flex flex-col px-5 py-2 sm:px-8">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className="border-b border-line py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
