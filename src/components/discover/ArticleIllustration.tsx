import { Cpu, Rocket, Sparkles, Telescope } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import type { DiscoverCategory } from "@/data/discover";

const ICONS: Record<
  DiscoverCategory,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  science: Sparkles,
  technology: Cpu,
  space: Rocket,
  discoveries: Telescope,
};

export default function ArticleIllustration({
  category,
  className = "",
}: {
  category: DiscoverCategory;
  className?: string;
}) {
  const Icon = ICONS[category];

  return (
    <div
      aria-hidden="true"
      className={`relative flex h-full min-h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br from-accent-50 via-white to-cyanaccent-300/10 dark:from-accent-900/20 dark:via-ink-900 dark:to-cyanaccent-500/10 ${className}`}
    >
      <div className="absolute -end-10 -top-10 h-40 w-40 rounded-full border border-accent-200/60 dark:border-accent-500/20" />
      <div className="absolute -bottom-14 -start-10 h-48 w-48 rounded-full border border-cyanaccent-400/30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(14,139,250,0.12),transparent_55%)]" />
      <Icon className="relative h-20 w-20 text-accent-500/70 dark:text-accent-400/70" />
    </div>
  );
}
