import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";

const QUESTIONS = [
  { key: "discover.q1", href: "/knowledge" },
  { key: "discover.q2", href: "/knowledge" },
  { key: "discover.q3", href: "/knowledge" },
  { key: "discover.q4", href: "/knowledge" },
  { key: "discover.q5", href: "/knowledge" },
  { key: "discover.q6", href: "/knowledge" },
];

export default function DiscoverPage() {
  const { t } = useI18n();
  return (
    <section className="py-20 lg:py-32">
      <div className="container-nexus">
        <header className="mb-16">
          <h1 className="text-heading text-3xl lg:text-4xl font-display text-ink-900 dark:text-ink-100 mb-4">
            {t("discover.title")}
          </h1>
          <p className="text-lg text-ink-500 dark:text-ink-400 max-w-2xl">
            {t("discover.subtitle")}
          </p>
        </header>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {QUESTIONS.map((q, i) => (
            <Link
              key={i}
              to={q.href}
              className="card p-8 text-left hover:border-accent-300 dark:hover:border-accent-500 transition-colors"
            >
              <p className="text-sm text-ink-500 dark:text-ink-400 font-medium">
                {t(q.key)}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}