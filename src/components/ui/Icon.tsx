import { BriefcaseBusiness, Camera, GitBranch, Globe, Mail } from "lucide-react";
import type { ComponentType } from "react";
import type { IconKey } from "@/data/internshipData";
import { cn } from "@/lib/utils";

type IconComponent = ComponentType<{
  className?: string;
  size?: number;
  strokeWidth?: number;
}>;

/**
 * Lucide v1 tidak menyediakan ikon brand. Kunci dari data dipetakan ke
 * ikon generik yang tersedia di sini — satu titik perubahan untuk semua UI.
 */
const iconMap: Record<IconKey, IconComponent> = {
  github: GitBranch,
  linkedin: BriefcaseBusiness,
  mail: Mail,
  globe: Globe,
  instagram: Camera,
};

type IconProps = {
  name: IconKey;
  className?: string;
  size?: number;
};

export function Icon({ name, className, size = 16 }: IconProps) {
  const LucideIcon = iconMap[name];

  return (
    <LucideIcon
      size={size}
      strokeWidth={1.5}
      className={cn("shrink-0", className)}
    />
  );
}
