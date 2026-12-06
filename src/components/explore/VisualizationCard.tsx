import { Link } from "react-router-dom";
import { ArrowRight, Lock } from "lucide-react";
import type { ExploreItem } from "@/data/explore";
import { useI18n } from "@/lib/i18n";
import Tag from "@/components/shared/Tag";
import ExploreThumbnail from "./ExploreThumbnail";

interface VisualizationCardProps {
  item: ExploreItem;
}

export default function VisualizationCard({ item }: VisualizationCardProps) {
  const { t } = useI18n();
  const comingSoon = item.kind === "coming-soon";
  const href = `/explore/${item.slug}`;

  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-colors hover:border-accent-300 dark:hover:border-accent-500">
      <div className="relative border-b border-ink-100 bg-ink-50/60 dark:border-ink-800 dark:bg-ink-800/40">
        <ExploreThumbnail kind={item.thumbnail} className="h-40 w-full" />
        {comingSoon && (
          <span className="absolute end-3 top-3 inline-flex items-center gap-1 rounded-full border border-amber-300/70 bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-800 backdrop-blur dark:border-amber-500/30 dark:bg-ink-900/90 dark:text-amber-300">
            <Lock className="h-3 w-3" aria-hidden="true" />
            {t("common.comingSoon")}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Tag variant="accent">{t(`explore.category.${item.category}`)}</Tag>
          <Tag variant="neutral">
            {t(`knowledge.difficulty.${item.difficulty}`)}
          </Tag>
        </div>

        <h3
          dir="auto"
          className="text-heading mb-2 text-base font-display text-ink-900 dark:text-ink-100"
        >
          <Link
            to={href}
            className="transition-colors hover:text-accent-600 dark:hover:text-accent-400"
          >
            {item.title}
          </Link>
        </h3>
        <p
          dir="auto"
          className="mb-5 text-sm leading-relaxed text-ink-500 dark:text-ink-400"
        >
          {item.summary}
        </p>

        <Link
          to={href}
          className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-accent-600 transition-colors hover:text-accent-700 dark:text-accent-400 dark:hover:text-accent-300"
        >
          {comingSoon
            ? t("explore.detail.viewDetails")
            : t("explore.open")}
          <ArrowRight className="h-4 w-4 flip-rtl" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
