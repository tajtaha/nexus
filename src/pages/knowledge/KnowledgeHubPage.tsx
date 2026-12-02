import { useCallback, useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import {
  DISCIPLINES,
  DIFFICULTIES,
  TOPICS,
  type Discipline,
  type Difficulty,
} from "@/data/knowledge";
import ArticleCard from "@/components/knowledge/ArticleCard";
import { EmptyState, ErrorState, LoadingState } from "@/components/knowledge/states";
import { KnowledgeFilters } from "@/components/knowledge/KnowledgeFilters";
import { useI18n } from "@/lib/i18n";

const CATEGORIES = Array.from(new Set(TOPICS.map((topic) => topic.category)));

export default function KnowledgeHubPage() {
  const { t } = useI18n();
  const [searchParams] = useSearchParams();
  const fail = searchParams.get("fail") === "1";

  const [query, setQuery] = useState("");
  const [selectedDisciplines, setSelectedDisciplines] = useState<Discipline[]>([]);
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [category, setCategory] = useState("all");
  const [featured, setFeatured] = useState(false);
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus(fail ? "error" : "success");
    }, 600);
    return () => clearTimeout(timer);
  }, [fail]);

  const toggleDiscipline = useCallback((slug: Discipline) => {
    setSelectedDisciplines((prev) =>
      prev.includes(slug) ? prev.filter((d) => d !== slug) : [...prev, slug]
    );
  }, []);

  const resetFilters = useCallback(() => {
    setSelectedDisciplines([]);
    setDifficulty("all");
    setCategory("all");
    setFeatured(false);
    setQuery("");
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return TOPICS.filter((topic) => {
      const matchesQuery =
        !q ||
        topic.title.toLowerCase().includes(q) ||
        topic.excerpt.toLowerCase().includes(q) ||
        topic.category.toLowerCase().includes(q) ||
        topic.discipline.toLowerCase().includes(q);
      return (
        matchesQuery &&
        (selectedDisciplines.length === 0 ||
          selectedDisciplines.includes(topic.discipline)) &&
        (difficulty === "all" || topic.difficulty === difficulty) &&
        (category === "all" || topic.category === category) &&
        (!featured || topic.featured)
      );
    });
  }, [query, selectedDisciplines, difficulty, category, featured]);

  const difficultyOptions: { value: Difficulty | "all"; labelKey: string }[] = [
    { value: "all", labelKey: "knowledge.difficulty.all" },
    ...DIFFICULTIES.map((d) => ({
      value: d.value,
      labelKey: `knowledge.difficulty.${d.value}`,
    })),
  ];

  return (
    <section className="py-10 lg:py-16">
      <div className="container-nexus">
        <header className="mb-10">
          <h2 className="text-heading text-3xl lg:text-4xl font-display text-ink-900 dark:text-ink-100 mb-2">
            {t("knowledge.title")}
          </h2>
          <p className="text-lg text-ink-500 dark:text-ink-400">
            {t("knowledge.subtitle")}
          </p>
        </header>

        <div className="card p-6 lg:p-8 mb-10">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">
            <div className="flex w-full flex-col lg:flex-1 lg:flex-row gap-4">
              <div className="relative w-full min-w-0">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400"
                  aria-hidden="true"
                />
                <input
                  id="knowledge-search"
                  role="search"
                  aria-label={t("knowledge.search")}
                  className="block w-full pl-10 pr-4 py-2.5 rounded-lg border border-ink-200 bg-white text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus-visible:ring-2 focus-visible:ring-accent-500 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 dark:placeholder:text-ink-500"
                  defaultValue={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t("knowledge.search")}
                />
              </div>
            </div>
            <KnowledgeFilters
              disciplines={DISCIPLINES.map((d) => ({
                value: d.value,
                labelKey: `knowledge.discipline.${d.value}`,
              }))}
              difficultyOptions={difficultyOptions}
              categories={CATEGORIES}
              selectedDisciplines={selectedDisciplines}
              difficulty={difficulty}
              category={category}
              featured={featured}
              onToggleDiscipline={toggleDiscipline}
              onResetDisciplines={() => setSelectedDisciplines([])}
              onSetDifficulty={setDifficulty}
              onSetCategory={setCategory}
              onToggleFeatured={() => setFeatured((f) => !f)}
              onReset={resetFilters}
            />
          </div>
        </div>

        <div id="knowledge-results" aria-label={t("knowledge.results")}>
          <p
            id="results-count"
            className="mb-6 text-sm font-medium text-ink-600 dark:text-ink-300"
            aria-live="polite"
          >
            {filtered.length}{" "}
            {filtered.length === 1 ? t("knowledge.topic") : t("knowledge.topics")}{" "}
            {t("knowledge.found")}
          </p>
          {status === "loading" ? (
            <LoadingState />
          ) : status === "error" ? (
            <ErrorState
              message={t("knowledge.error")}
              onRetry={() => {
                setStatus("loading");
                setTimeout(() => setStatus("success"), 600);
              }}
            />
          ) : filtered.length === 0 ? (
            <EmptyState
              title={query ? t("knowledge.emptySearch") : t("knowledge.empty")}
              description={
                query ? t("knowledge.emptySearchDesc") : t("knowledge.emptyDesc")
              }
              action={{
                label: t("knowledge.filter.reset"),
                onClick: resetFilters,
              }}
            />
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filtered.map((topic) => (
                  <motion.div key={topic.slug} layout>
                    <ArticleCard topic={topic} />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}