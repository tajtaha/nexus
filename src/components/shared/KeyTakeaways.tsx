import { CheckCircle2 } from "lucide-react";

interface KeyTakeawaysProps {
  title: string;
  items: string[];
}

export default function KeyTakeaways({ title, items }: KeyTakeawaysProps) {
  return (
    <section className="card border-accent-200/70 bg-accent-50/50 p-5 dark:border-accent-500/20 dark:bg-accent-900/10">
      <h2 className="text-heading mb-3 text-sm font-display uppercase tracking-widest text-accent-700 dark:text-accent-300">
        {title}
      </h2>
      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-2.5 text-sm leading-relaxed text-ink-700 dark:text-ink-300"
          >
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-accent-500"
              aria-hidden="true"
            />
            <span dir="auto">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
