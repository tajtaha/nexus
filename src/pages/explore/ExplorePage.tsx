import { useCallback, useMemo, useState } from "react";
import {
  EXPLORE_CATEGORIES,
  EXPLORE_ITEMS,
  matchesExploreQuery,
} from "@/data/explore";
import { useI18n } from "@/lib/i18n";
import FilterBar from "@/components/shared/FilterBar";
import VisualizationCard from "@/components/explore/VisualizationCard";
import { EmptyPanel } from "@/components/shared/States";

export default function ExplorePage() {
  const { t } = useI18n();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    return EXPLORE_ITEMS.filter(
      (item) =>
        (category === "all" || item.category === category) &&
        matchesExploreQuery(item, search),
    );
  }, [category, search]);

  const resetFilters = useCallback(() => {
    setSearch("");
    setCategory("all");
  }, []);

  const categoryOptions = useMemo(
    () => [
      { value: "all", label: t("explore.category.all") },
      ...EXPLORE_CATEGORIES.map((option) => ({
        value: option.value,
        label: t(option.labelKey),
      })),
    ],
    [t],
  );

  const resultNoun =
    filtered.length === 1
      ? t("explore.result.one")
      : t("explore.result.many");

  return (
    <section className="py-20 lg:py-32">
      <div className="container-nexus">
        <header className="mb-10 max-w-3xl">
          <p className="section-label mb-4">{t("nav.explore")}</p>
          <h1 className="text-heading mb-4 text-3xl font-display text-ink-900 dark:text-ink-100 lg:text-4xl">
            {t("explore.title")}
          </h1>
          <p className="text-lg text-ink-500 dark:text-ink-400">
            {t("explore.subtitle")}
          </p>
        </header>

        <FilterBar
          search={search}
          onSearchChange={setSearch}
          searchLabel={t("explore.searchPlaceholder")}
          searchPlaceholder={t("explore.searchPlaceholder")}
          options={categoryOptions}
          active={category}
          onCategoryChange={setCategory}
          groupLabel={t("explore.filter.category")}
          resultCount={filtered.length}
          resultNoun={resultNoun}
          foundLabel={t("explore.found")}
          onReset={resetFilters}
          resetLabel={t("explore.clearFilters")}
        />

        {filtered.length > 0 ? (
          <div
            id="explore-results"
            aria-label={t("explore.title")}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((item) => (
              <VisualizationCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <EmptyPanel
            title={t("explore.empty")}
            description={t("explore.emptyDesc")}
            actionLabel={t("explore.clearFilters")}
            onAction={resetFilters}
          />
        )}
      </div>
    </section>
  );
}
