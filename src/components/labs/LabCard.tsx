import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";

interface LabCardProps {
  titleKey: string;
  disciplineKey: string;
  difficultyKey: string;
  difficultyValue: string;
  descKey: string;
  icon: React.ElementType;
  href: string;
}

export default function LabCard({
  titleKey,
  disciplineKey,
  difficultyKey,
  difficultyValue,
  descKey,
  icon: Icon,
  href,
}: LabCardProps) {
  const { t } = useI18n();
  return (
    <article className="card p-6">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 shrink-0 rounded-xl bg-accent-50 dark:bg-accent-900/20 text-accent-600 dark:text-accent-400 flex items-center justify-center">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="text-[10px] font-semibold tracking-wider text-ink-500 dark:text-ink-400 uppercase">
          {t(disciplineKey)}
        </span>
      </div>
      <h3 className="text-heading text-base font-display text-ink-900 dark:text-ink-100 mb-2">
        {t(titleKey)}
      </h3>
      <p className="text-sm text-ink-500 dark:text-ink-400 mb-5 line-clamp-2">
        {t(descKey)}
      </p>
      <div className="flex items-center gap-2 text-xs">
        <span
          className="inline-flex items-center gap-1 rounded-full border border-ink-200 bg-white px-2.5 py-0.5 text-ink-600 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300"
          aria-label={t(difficultyKey)}
        >
          {t(difficultyValue)}
        </span>
      </div>
      <Link
        to={href}
        className="mt-5 block w-full inline-flex items-center justify-center gap-2 btn-primary"
      >
        Launch <span aria-hidden="true">›</span>
      </Link>
    </article>
  );
}