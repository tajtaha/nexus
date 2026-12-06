import type { ReactNode } from "react";

interface ControlPanelProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export default function ControlPanel({
  title,
  description,
  children,
  className = "",
}: ControlPanelProps) {
  return (
    <section className={`card p-4 sm:p-5 ${className}`}>
      <h3 className="text-heading mb-1 text-xs font-display uppercase tracking-widest text-ink-500 dark:text-ink-400">
        {title}
      </h3>
      {description && (
        <p className="mb-4 text-xs text-ink-500 dark:text-ink-400">
          {description}
        </p>
      )}
      <div className="space-y-4">{children}</div>
    </section>
  );
}
