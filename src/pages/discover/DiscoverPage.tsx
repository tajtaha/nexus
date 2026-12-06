import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Clock, Sparkles } from "lucide-react";
import {
  BIG_QUESTIONS,
  DISCOVER_ARTICLES,
  DISCOVER_CATEGORIES,
  getFeaturedArticle,
  type DiscoverCategory,
} from "@/data/discover";
import {
  estimateReadingMinutes,
  filterArticles,
  formatArticleDate,
} from "@/lib/discover";
import { useI18n } from "@/lib/i18n";
import FilterBar from "@/components/shared/FilterBar";
import SectionHeader from "@/components/shared/SectionHeader";
import SampleContentBadge from "@/components/shared/SampleContentBadge";
import Tag from "@/components/shared/Tag";
import { EmptyPanel } from "@/components/shared/States";
import ArticleCard from "@/components/discover/ArticleCard";
import ArticleIllustration from "@/components/discover/ArticleIllustration";

export default function DiscoverPage() {
  const { t, lang } = useI18n();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<DiscoverCategory | "all">("all");

  const filtered = useMemo(
    () => filterArticles(DISCOVER_ARTICLES, search, category),
    [search, category],
  );

  const featured = getFeaturedArticle();
  const showFeatured = !search.trim() && category === "all";
  const gridArticles = showFeatured
    ? filtered.filter((article) => article.id !== featured.id)
    : filtered;

  const categoryOptions = useMemo(
    () => [
      { value: "all", label: t("discover.category.all") },
      ...DISCOVER_CATEGORIES.map((option) => ({
        value: option.value,
        label: t(option.labelKey),
      })),
    ],
    [t],
  );

  const resetFilters = () => {
    setSearch("");
    setCategory("all");
  };

  const resultNoun =
    filtered.length === 1
      ? t("discover.result.one")
      : t("discover.result.many");

  return (
    <section className="py-20 lg:py-32">
      <div className="container-nexus">
        <header className="mb-10 max-w-3xl">
          <p className="section-label mb-4">{t("nav.discover")}</p>
          <h1 className="text-heading mb-4 text-3xl font-display text-ink-900 dark:text-ink-100 lg:text-4xl">
            {t("discover.title")}
          </h1>
          <p className="text-lg text-ink-500 dark:text-ink-400">
            {t("discover.subtitle")}
          </p>
        </header>

        {showFeatured && (
          <section className="card mb-10 overflow-hidden">
            <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="section-label">
                    {t("discover.featured")}
                  </span>
                  <Tag variant="accent">
                    {t(`discover.category.${featured.category}`)}
                  </Tag>
                  <SampleContentBadge />
                </div>

                <h2
                  dir="auto"
                  className="text-heading mb-3 text-2xl font-display text-ink-900 dark:text-ink-100 lg:text-3xl"
                >
                  <Link
                    to={`/discover/${featured.slug}`}
                    className="transition-colors hover:text-accent-600 dark:hover:text-accent-400"
                  >
                    {featured.title}
                  </Link>
                </h2>
                <p
                  dir="auto"
                  className="mb-5 text-ink-500 dark:text-ink-400"
                >
                  {featured.standfirst}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-500 dark:text-ink-400">
                  <span>
                    {t("discover.byline")} {featured.byline}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    {formatArticleDate(featured.date, lang)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {estimateReadingMinutes(featured)}{" "}
                    {t("discover.minRead")}
                  </span>
                </div>

                <Link
                  to={`/discover/${featured.slug}`}
                  className="btn-primary mt-6"
                >
                  {t("common.readMore")}
                  <ArrowRight className="h-4 w-4 flip-rtl" aria-hidden="true" />
                </Link>
              </div>

              <ArticleIllustration
                category={featured.category}
                className="border-t border-ink-100 dark:border-ink-800 lg:border-l lg:border-t-0"
              />
            </div>
          </section>
        )}

        <FilterBar
          search={search}
          onSearchChange={setSearch}
          searchLabel={t("discover.searchPlaceholder")}
          searchPlaceholder={t("discover.searchPlaceholder")}
          options={categoryOptions}
          active={category}
          onCategoryChange={(value) =>
            setCategory(value as DiscoverCategory | "all")
          }
          groupLabel={t("discover.category.all")}
          resultCount={filtered.length}
          resultNoun={resultNoun}
          foundLabel={t("discover.found")}
          onReset={resetFilters}
          resetLabel={t("discover.clearFilters")}
        />

        <SectionHeader
          title={t("discover.latest")}
          description={t("discover.latestDesc")}
        />

        {gridArticles.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gridArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <EmptyPanel
            title={t("discover.empty")}
            description={t("discover.emptyDesc")}
            actionLabel={t("discover.clearFilters")}
            onAction={resetFilters}
          />
        )}

        <section className="mt-14 rounded-2xl border border-ink-100 bg-ink-50/70 p-6 dark:border-ink-800 dark:bg-ink-900/40 lg:p-8">
          <div className="mb-2 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent-500" aria-hidden="true" />
            <h2 className="text-heading text-2xl font-display text-ink-900 dark:text-ink-100">
              {t("discover.bigQuestions")}
            </h2>
          </div>
          <p className="mb-6 text-sm text-ink-500 dark:text-ink-400">
            {t("discover.bigQuestionsDesc")}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {BIG_QUESTIONS.map((question) => (
              <Link
                key={question.id}
                to={`/discover/${question.slug}`}
                className="group flex items-center justify-between gap-3 rounded-xl border border-ink-200 bg-white p-4 text-sm font-medium text-ink-700 transition-colors hover:border-accent-300 hover:text-accent-700 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:border-accent-500 dark:hover:text-accent-300"
              >
                <span dir="auto">{question.question}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 flip-rtl text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:text-accent-500 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
