import type { ReactNode } from "react";

export type TagVariant = "accent" | "neutral" | "cyan" | "warning";

const VARIANTS: Record<TagVariant, string> = {
  accent:
    "border-accent-200 bg-accent-50 text-accent-700 dark:border-accent-500/30 dark:bg-accent-900/20 dark:text-accent-300",
  neutral:
    "border-ink-200 bg-ink-50 text-ink-700 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-300",
  cyan:
    "border-cyanaccent-400/40 bg-cyanaccent-300/10 text-cyanaccent-600 dark:border-cyanaccent-500/30 dark:text-cyanaccent-300",
  warning:
    "border-amber-300/70 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300",
};

interface TagProps {
  children: ReactNode;
  variant?: TagVariant;
  className?: string;
}

export default function Tag({
  children,
  variant = "neutral",
  className = "",
}: TagProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
