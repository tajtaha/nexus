import { Link } from "react-router-dom";
import { FlaskConical } from "lucide-react";
import { useI18n } from "@/lib/i18n";

interface ComingSoonProps {
  titleKey: string;
  descKey: string;
}

export default function ComingSoon({ titleKey, descKey }: ComingSoonProps) {
  const { t } = useI18n();
  return (
    <section className="py-20 lg:py-32">
      <div className="container-nexus">
        <div className="card p-12 text-center max-w-2xl mx-auto">
          <div className="w-16 h-16 shrink-0 rounded-2xl bg-accent-50 dark:bg-accent-900/20 text-accent-600 dark:text-accent-400 flex items-center justify-center mx-auto mb-6">
            <FlaskConical className="w-8 h-8" aria-hidden="true" />
          </div>
          <h2 className="text-heading text-2xl font-display text-ink-900 dark:text-ink-100 mb-3">
            {t(titleKey)}
          </h2>
          <p className="text-lg text-ink-500 dark:text-ink-400 mb-8">
            {t(descKey)}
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