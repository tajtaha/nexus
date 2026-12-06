import type { ElementType } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";

interface LabCardProps {
  titleKey: string;
  disciplineKey: string;
  difficultyKey: string;
  descKey: string;
  icon: ElementType;
  href: string;
}

const DIFFICULTY_STYLES: Record<string, string> = {
  beginner:
    "border-cyanaccent-400/40 bg-cyanaccent-300/10 text-cyanaccent-600 dark:border-cyanaccent-500/30 dark:text-cyanaccent-300",
  intermediate:
    "border-accent-200 bg-accent-50 text-accent-700 dark:border-accent-500/30 dark:bg-accent-900/20 dark:text-accent-300",
  advanced:
    "border-ink-200 bg-ink-50 text-ink-700 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-300",
};

export default function LabCard({
  titleKey,
  disciplineKey,
  difficultyKey,
  descKey,
  icon: Icon,
  href,
}: LabCardProps) {
  const { t } = useI18n();
  const difficultyClass =
    DIFFICULTY_STYLES[difficultyKey] ?? DIFFICULTY_STYLES.advanced;

  return (
    <article className="card p-6 flex h-full flex-col transition-colors hover:border-accent-300 dark:hover:border-accent-500">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:bg-accent-900/20 dark:text-accent-400">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
          {t(disciplineKey)}
        </span>
      </div>

      <h3 className="text-heading mb-2 text-base font-display text-ink-900 dark:text-ink-100">
        {t(titleKey)}
      </h3>
      <p className="mb-5 line-clamp-2 text-sm text-ink-500 dark:text-ink-400">
        {t(descKey)}
      </p>

      <div className="mb-5 flex items-center gap-2 text-xs">
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold ${difficultyClass}`}
        >
          {t(`labs.difficulty.${difficultyKey}`)}
        </span>
      </div>

      <Link
        to={href}
        className="btn-primary mt-auto w-full"
        aria-label={`${t("labs.launch")} ${t(titleKey)}`}
      >
        {t("labs.launch")}
        <ArrowRight className="h-4 w-4 flip-rtl" aria-hidden="true" />
      </Link>
    </article>
  );
}
