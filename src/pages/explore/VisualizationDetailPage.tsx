import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import {
  getExploreItem,
  getRelatedExploreItems,
} from "@/data/explore";
import { useI18n } from "@/lib/i18n";
import Tag from "@/components/shared/Tag";
import { EmptyPanel } from "@/components/shared/States";
import VisualizationRenderer from "@/components/explore/VisualizationRenderer";

export default function VisualizationDetailPage() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();
  const item = slug ? getExploreItem(slug) : undefined;

  if (!item) {
    return (
      <section className="container-nexus py-20">
        <EmptyPanel
          title={t("explore.detail.notFound")}
          description={t("explore.detail.notFoundDesc")}
          actionLabel={t("explore.detail.back")}
          onAction={() => navigate("/explore")}
        />
      </section>
    );
  }

  const related = getRelatedExploreItems(item);
  const comingSoon = item.kind === "coming-soon";

  return (
    <section className="py-10 lg:py-16">
      <div className="container-nexus">
        <nav
          className="mb-2 text-xs text-ink-400 dark:text-ink-500"
          aria-label="Breadcrumb"
        >
          <Link
            to="/explore"
            className="text-accent-600 hover:underline dark:text-accent-400"
          >
            {t("nav.explore")}
          </Link>
          <span className="mx-1" aria-hidden="true">
            /
          </span>
          <span>{t(`explore.category.${item.category}`)}</span>
          <span className="mx-1" aria-hidden="true">
            /
          </span>
          <span aria-current="page" className="text-ink-900 dark:text-ink-100">
            {item.title}
          </span>
        </nav>

        <Link
          to="/explore"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-accent-600 hover:text-accent-700 dark:text-accent-400 dark:hover:text-accent-300"
        >
          <ArrowLeft className="h-4 w-4 flip-rtl" aria-hidden="true" />
          {t("explore.detail.back")}
        </Link>

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Tag variant="accent">{t(`explore.category.${item.category}`)}</Tag>
          <Tag variant="neutral">
            {t(`knowledge.difficulty.${item.difficulty}`)}
          </Tag>
          {comingSoon && (
            <Tag variant="warning">{t("common.comingSoon")}</Tag>
          )}
        </div>

        <h1
          dir="auto"
          className="text-heading mb-3 text-3xl font-display text-ink-900 dark:text-ink-100 lg:text-4xl"
        >
          {item.title}
        </h1>
        <p
          dir="auto"
          className="max-w-3xl text-lg leading-relaxed text-ink-500 dark:text-ink-400"
        >
          {item.description}
        </p>

        <div className="mt-8">
          <VisualizationRenderer kind={item.kind} />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-8">
            <section>
              <h2 className="text-heading mb-3 text-xl font-display text-ink-900 dark:text-ink-100">
                {t("explore.detail.whatYouSee")}
              </h2>
              <p
                dir="auto"
                className="leading-relaxed text-ink-600 dark:text-ink-300"
              >
                {item.whatYouSee}
              </p>
            </section>

            <section>
              <h2 className="text-heading mb-3 text-xl font-display text-ink-900 dark:text-ink-100">
                {t("explore.detail.keyTerms")}
              </h2>
              <dl className="grid gap-4 sm:grid-cols-2">
                {item.keyTerms.map((term) => (
                  <div key={term.term} className="card p-4">
                    <dt
                      dir="auto"
                      className="text-sm font-semibold text-ink-900 dark:text-ink-100"
                    >
                      {term.term}
                    </dt>
                    <dd
                      dir="auto"
                      className="mt-1 text-sm leading-relaxed text-ink-500 dark:text-ink-400"
                    >
                      {term.definition}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="card border-accent-200/70 bg-accent-50/50 p-5 dark:border-accent-500/20 dark:bg-accent-900/10">
              <h2 className="text-heading mb-2 text-sm font-display uppercase tracking-widest text-accent-700 dark:text-accent-300">
                {t("explore.detail.tryThis")}
              </h2>
              <p
                dir="auto"
                className="leading-relaxed text-ink-700 dark:text-ink-300"
              >
                {item.tryThis}
              </p>
            </section>
          </div>

          <aside>
            <h2 className="text-heading mb-4 text-sm font-display uppercase tracking-widest text-ink-500 dark:text-ink-400">
              {t("explore.detail.related")}
            </h2>
            {related.length > 0 ? (
              <ul className="space-y-3">
                {related.map((relatedItem) => (
                  <li key={relatedItem.id}>
                    <Link
                      to={`/explore/${relatedItem.slug}`}
                      className="card block p-4 transition-colors hover:border-accent-300 dark:hover:border-accent-500"
                    >
                      <span
                        dir="auto"
                        className="flex items-center gap-2 text-sm font-semibold text-ink-900 dark:text-ink-100"
                      >
                        <Compass
                          className="h-4 w-4 shrink-0 text-accent-500"
                          aria-hidden="true"
                        />
                        {relatedItem.title}
                      </span>
                      <span
                        dir="auto"
                        className="mt-1 block text-xs leading-relaxed text-ink-500 dark:text-ink-400"
                      >
                        {relatedItem.summary}
                      </span>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-accent-600 dark:text-accent-400">
                        {t("explore.open")}
                        <ArrowRight
                          className="h-3 w-3 flip-rtl"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-ink-500 dark:text-ink-400">
                {t("explore.emptyDesc")}
              </p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
