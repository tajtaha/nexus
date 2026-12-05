import { Link } from "react-router-dom";
import { FlaskConical } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function ElectricFieldsPage() {
  const { t } = useI18n();
  return (
    <section className="py-20 lg:py-32" id="main-content">
      <div className="container-nexus">
        <nav className="mb-6 text-xs text-ink-400 dark:text-ink-500" aria-label="Breadcrumb">
          <Link to="/labs" className="text-accent-600 dark:text-accent-400 hover:underline">
            {t("nav.labs")}
          </Link>
          <span className="mx-1" aria-hidden="true">
            /
          </span>
          <span aria-current="page" className="text-ink-900 dark:text-ink-100">
            {t("labs.electric.title")}
          </span>
        </nav>

        <div className="card p-12 text-center max-w-2xl mx-auto">
          <div className="w-16 h-16 shrink-0 rounded-2xl bg-accent-50 dark:bg-accent-900/20 text-accent-600 dark:text-accent-400 flex items-center justify-center mx-auto mb-6">
            <FlaskConical className="w-8 h-8" aria-hidden="true" />
          </div>
          <h1 className="text-heading text-3xl font-display text-ink-900 dark:text-ink-100 mb-4">
            {t("labs.electric.title")}
          </h1>
          <p className="text-lg text-ink-500 dark:text-ink-400 mb-8">
            {t("labs.electric.desc")}
          </p>
          <p className="text-sm text-ink-500 dark:text-ink-400 mb-8">
            {t("labs.comingSoon")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/labs" className="btn-primary">
              {t("common.back")}
            </Link>
            <Link to="/" className="btn-secondary">
              {t("nav.home")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}