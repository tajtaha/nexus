import type { ElementType } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, FlaskConical } from "lucide-react";
import { useI18n } from "@/lib/i18n";

interface ComingSoonProps {
  titleKey: string;
  descKey: string;
  aboutKey: string;
  disciplineKey: string;
  difficultyKey: string;
  icon: ElementType;
}

export default function ComingSoon({
  titleKey,
  descKey,
  aboutKey,
  disciplineKey,
  difficultyKey,
  icon: Icon,
}: ComingSoonProps) {
  const { t } = useI18n();

  return (
    <section className="py-10 lg:py-16">
      <div className="container-nexus">
        <nav
          className="mb-6 text-xs text-ink-400 dark:text-ink-500"
          aria-label="Breadcrumb"
        >
          <Link
            to="/labs"
            className="text-accent-600 hover:underline dark:text-accent-400"
          >
            {t("nav.labs")}
          </Link>
          <span className="mx-1" aria-hidden="true">
            /
          </span>
          <span aria-current="page" className="text-ink-900 dark:text-ink-100">
            {t(titleKey)}
          </span>
        </nav>

        <div className="card mx-auto max-w-3xl overflow-hidden">
          <div className="border-b border-ink-100 p-6 dark:border-ink-800 sm:p-8">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="section-label">{t(disciplineKey)}</span>
              <span className="inline-flex items-center rounded-full border border-ink-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-ink-600 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300">
                {t(`labs.difficulty.${difficultyKey}`)}
              </span>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-50 text-accent-600 dark:bg-accent-900/20 dark:text-accent-400">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-heading mb-2 text-2xl font-display text-ink-900 dark:text-ink-100 sm:text-3xl">
                  {t(titleKey)}
                </h1>
                <p className="text-ink-500 dark:text-ink-400">{t(descKey)}</p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <h2 className="text-heading mb-2 text-base font-display text-ink-900 dark:text-ink-100">
              {t("labs.aboutLab")}
            </h2>
            <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-400">
              {t(aboutKey)}
            </p>

            <div className="mt-6 rounded-2xl border-2 border-dashed border-ink-200 bg-ink-50/60 p-8 text-center dark:border-ink-700 dark:bg-ink-800/30">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink-400 shadow-card dark:bg-ink-900 dark:text-ink-500">
                <FlaskConical className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="text-heading text-base font-display text-ink-900 dark:text-ink-100">
                {t("labs.comingSoon")}
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink-500 dark:text-ink-400">
                {t("labs.comingSoonDesc")}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link to="/labs" className="btn-primary">
                <ArrowLeft className="h-4 w-4 flip-rtl" aria-hidden="true" />
                {t("labs.backToLabs")}
              </Link>
              <Link to="/" className="btn-secondary">
                {t("nav.home")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
