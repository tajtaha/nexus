import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";

export default function ContactPage() {
  const { t } = useI18n();
  return (
    <section className="py-20 lg:py-32">
      <div className="container-nexus">
        <header className="mb-12">
          <h1 className="text-heading text-3xl lg:text-4xl font-display text-ink-900 dark:text-ink-100 mb-4">
            {t("contact.title")}
          </h1>
          <p className="text-lg text-ink-500 dark:text-ink-400 max-w-2xl">
            {t("contact.subtitle")}
          </p>
        </header>
        <div className="card p-8 lg:p-12 max-w-2xl">
          <p className="text-sm text-ink-500 dark:text-ink-400 mb-6">
            Reach the NEXUS team through the Knowledge Hub or Virtual Labs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/knowledge" className="btn-primary">
              {t("nav.knowledge")}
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