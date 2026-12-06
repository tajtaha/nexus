import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";
import {
  getArticle,
  getRelatedArticles,
  type ArticleBlock,
} from "@/data/discover";
import {
  estimateReadingMinutes,
  formatArticleDate,
} from "@/lib/discover";
import { useI18n } from "@/lib/i18n";
import Tag from "@/components/shared/Tag";
import SampleContentBadge from "@/components/shared/SampleContentBadge";
import KeyTakeaways from "@/components/shared/KeyTakeaways";
import { EmptyPanel } from "@/components/shared/States";
import ArticleCard from "@/components/discover/ArticleCard";

function renderBlock(block: ArticleBlock, index: number) {
  switch (block.type) {
    case "heading":
      return (
        <h2
          key={index}
          dir="auto"
          className="text-heading mb-3 mt-8 text-xl font-display text-ink-900 dark:text-ink-100"
        >
          {block.text}
        </h2>
      );
    case "paragraph":
      return (
        <p
          key={index}
          dir="auto"
          className="mb-5 leading-relaxed text-ink-600 dark:text-ink-300"
        >
          {block.text}
        </p>
      );
    case "list":
      return (
        <ul
          key={index}
          dir="auto"
          className="mb-5 list-disc space-y-2 pl-6 leading-relaxed text-ink-600 dark:text-ink-300"
        >
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex}>{item}</li>
          ))}
        </ul>
      );
    case "pullquote":
      return (
        <blockquote
          key={index}
          dir="auto"
          className="my-8 border-l-4 border-accent-400 bg-accent-50/60 px-5 py-4 text-lg font-medium italic leading-relaxed text-ink-800 dark:border-accent-500 dark:bg-accent-900/20 dark:text-ink-200"
        >
          {block.text}
        </blockquote>
      );
  }
}

export default function ArticlePage() {
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticle(slug) : undefined;

  if (!article) {
    return (
      <section className="container-nexus py-20">
        <EmptyPanel
          title={t("discover.notFound")}
          description={t("discover.notFoundDesc")}
          actionLabel={t("discover.back")}
          onAction={() => navigate("/discover")}
        />
      </section>
    );
  }

  const related = getRelatedArticles(article);
  const minutes = estimateReadingMinutes(article);

  return (
    <section className="py-10 lg:py-16">
      <div className="container-nexus">
        <nav
          className="mb-2 text-xs text-ink-400 dark:text-ink-500"
          aria-label="Breadcrumb"
        >
          <Link
            to="/discover"
            className="text-accent-600 hover:underline dark:text-accent-400"
          >
            {t("nav.discover")}
          </Link>
          <span className="mx-1" aria-hidden="true">
            /
          </span>
          <span>{t(`discover.category.${article.category}`)}</span>
          <span className="mx-1" aria-hidden="true">
            /
          </span>
          <span aria-current="page" className="text-ink-900 dark:text-ink-100">
            {article.title}
          </span>
        </nav>

        <Link
          to="/discover"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-accent-600 hover:text-accent-700 dark:text-accent-400 dark:hover:text-accent-300"
        >
          <ArrowLeft className="h-4 w-4 flip-rtl" aria-hidden="true" />
          {t("discover.back")}
        </Link>

        <article className="mx-auto max-w-3xl">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Tag variant="accent">
              {t(`discover.category.${article.category}`)}
            </Tag>
            <SampleContentBadge />
          </div>

          <h1
            dir="auto"
            className="text-heading mb-4 text-3xl font-display text-ink-900 dark:text-ink-100 lg:text-4xl"
          >
            {article.title}
          </h1>
          <p
            dir="auto"
            className="text-xl leading-relaxed text-ink-500 dark:text-ink-400"
          >
            {article.standfirst}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-ink-100 py-4 text-sm text-ink-500 dark:border-ink-800 dark:text-ink-400">
            <span>
              {t("discover.byline")} {article.byline}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              {formatArticleDate(article.date, lang)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {minutes} {t("discover.minRead")}
            </span>
            <span className="text-xs uppercase tracking-wider">
              {t("discover.sampleEdition")}
            </span>
          </div>

          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
            <p className="font-semibold">{t("discover.sampleBadge")}</p>
            <p className="mt-1 leading-relaxed">{t("discover.sampleNote")}</p>
          </div>

          <div className="mt-8">{article.body.map(renderBlock)}</div>

          <div className="mt-10">
            <KeyTakeaways
              title={t("discover.keyTakeaways")}
              items={article.keyTakeaways}
            />
          </div>

          <section className="mt-10">
            <h2 className="text-heading mb-2 text-xl font-display text-ink-900 dark:text-ink-100">
              {t("discover.sources")}
            </h2>
            <p className="mb-3 text-sm text-ink-500 dark:text-ink-400">
              {t("discover.sourcesTodo")}
            </p>
            <ul
              dir="auto"
              className="list-disc space-y-2 pl-6 text-sm leading-relaxed text-ink-600 dark:text-ink-300"
            >
              {article.sources.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
          </section>

          {related.length > 0 && (
            <section className="mt-12">
              <h2 className="text-heading mb-4 text-xl font-display text-ink-900 dark:text-ink-100">
                {t("discover.related")}
              </h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {related.map((relatedArticle) => (
                  <ArticleCard
                    key={relatedArticle.id}
                    article={relatedArticle}
                  />
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </section>
  );
}
