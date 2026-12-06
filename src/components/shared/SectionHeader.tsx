import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  id?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  id,
}: SectionHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="section-label mb-3">{eyebrow}</p>}
        <h2
          id={id}
          className="text-heading text-2xl font-display text-ink-900 dark:text-ink-100 lg:text-3xl"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-2xl text-sm text-ink-500 dark:text-ink-400">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
