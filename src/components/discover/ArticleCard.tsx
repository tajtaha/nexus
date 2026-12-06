import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import type { DiscoverArticle, DiscoverCategory } from "@/data/discover";
import { estimateReadingMinutes, formatArticleDate } from "@/lib/discover";
import { useI18n } from "@/lib/i18n";
import Tag, { type TagVariant } from "@/components/shared/Tag";
import SampleContentBadge from "@/components/shared/SampleContentBadge";

const CATEGORY_VARIANTS: Record<DiscoverCategory, TagVariant> = {
  science: "accent",
  technology: "cyan",
  space: "neutral",
  discoveries: "warning",
};

interface ArticleCardProps {
  article: DiscoverArticle;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const { t, lang } = useI18n();
  const minutes = estimateReadingMinutes(article);

  return (
    <article className="card group flex h-full flex-col transition-colors hover:border-accent-300 dark:hover:border-accent-500">
      <Link
        to={`/discover/${article.slug}`}
        className="flex h-full flex-col p-5"
        aria-label={article.title}
      >
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Tag variant={CATEGORY_VARIANTS[article.category]}>
            {t(`discover.category.${article.category}`)}
          </Tag>
          <SampleContentBadge />
        </div>

        <h3
          dir="auto"
          className="text-heading mb-2 text-base font-display text-ink-900 transition-colors group-hover:text-accent-600 dark:text-ink-100 dark:group-hover:text-accent-400"
        >
          {article.title}
        </h3>
        <p
          dir="auto"
          className="mb-5 text-sm leading-relaxed text-ink-500 dark:text-ink-400"
        >
          {article.standfirst}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink-100 pt-4 text-xs text-ink-500 dark:border-ink-800 dark:text-ink-400">
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            {formatArticleDate(article.date, lang)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {minutes} {t("discover.minRead")}
          </span>
          <span className="ms-auto inline-flex items-center gap-1 font-semibold text-accent-600 dark:text-accent-400">
            {t("common.readMore")}
            <ArrowRight className="h-3.5 w-3.5 flip-rtl" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
