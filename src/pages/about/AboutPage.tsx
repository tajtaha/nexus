import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";

export default function AboutPage() {
  const { t } = useI18n();
  return (
    <section className="py-20 lg:py-32">
      <div className="container-nexus">
        <header className="mb-12">
          <h1 className="text-heading text-3xl lg:text-4xl font-display text-ink-900 dark:text-ink-100 mb-4">
            {t("about.title")}
          </h1>
          <p className="text-lg text-ink-500 dark:text-ink-400 max-w-2xl">
            {t("about.subtitle")}
          </p>
        </header>
        <div className="card p-8 lg:p-12 max-w-3xl">
          <p className="text-lg text-ink-600 dark:text-ink-300 leading-relaxed mb-8">
            {t("about.desc")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/" className="btn-primary">
              {t("common.back")}
            </Link>
            <Link to="/knowledge" className="btn-secondary">
              {t("nav.knowledge")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}