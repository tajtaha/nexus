import { useI18n } from "@/lib/i18n";
import type { Discipline, Difficulty } from "@/data/knowledge";

interface ChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
  checked: boolean;
}

function Chip({ label, active, checked, onClick }: ChipProps) {
  const base = "px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors";
  const activeClasses =
    "bg-accent-50 border-accent-200 text-accent-700 hover:bg-accent-100 dark:bg-accent-900/30 dark:border-accent-500/30 dark:text-accent-300 dark:hover:bg-accent-900/20";
  const inactiveClasses =
    "border-ink-200 bg-white text-ink-600 hover:border-accent-400 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:border-accent-400";
  return (
    <button
      role="checkbox"
      aria-checked={checked}
      onClick={onClick}
      className={`${base} ${active ? activeClasses : inactiveClasses}`}
    >
      {label}
    </button>
  );
}

interface KnowledgeFiltersProps {
  disciplines: { value: Discipline; labelKey: string }[];
  difficultyOptions: { value: Difficulty | "all"; labelKey: string }[];
  categories: string[];
  selectedDisciplines: Discipline[];
  difficulty: Difficulty | "all";
  category: string;
  featured: boolean;
  onToggleDiscipline: (slug: Discipline) => void;
  onResetDisciplines: () => void;
  onSetDifficulty: (value: Difficulty | "all") => void;
  onSetCategory: (value: string) => void;
  onToggleFeatured: () => void;
  onReset: () => void;
}

export function KnowledgeFilters({
  disciplines,
  difficultyOptions,
  categories,
  selectedDisciplines,
  difficulty,
  category,
  featured,
  onToggleDiscipline,
  onResetDisciplines,
  onSetDifficulty,
  onSetCategory,
  onToggleFeatured,
  onReset,
}: KnowledgeFiltersProps) {
  const { t } = useI18n();
  const allSelected = selectedDisciplines.length === 0;

  return (
    <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center w-full">
      <form role="group" aria-label={t("knowledge.filter.group")} className="flex flex-wrap gap-3 items-end">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t("knowledge.filter.disciplines")}>
          <Chip
            label={t("knowledge.discipline.all")}
            active={allSelected}
            onClick={onResetDisciplines}
            checked={allSelected}
          />
          {disciplines.map((d) => (
            <Chip
              key={d.value}
              label={t(d.labelKey)}
              active={selectedDisciplines.includes(d.value)}
              onClick={() => onToggleDiscipline(d.value)}
              checked={selectedDisciplines.includes(d.value)}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label={t("knowledge.filter.difficulty")}>
          {difficultyOptions.map((d) => (
            <Chip
              key={d.value}
              label={t(d.labelKey)}
              active={difficulty === d.value}
              onClick={() => onSetDifficulty(d.value)}
              checked={difficulty === d.value}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label={t("knowledge.filter.topics")}>
          <Chip
            label={t("knowledge.topic.all")}
            active={category === "all"}
            onClick={() => onSetCategory("all")}
            checked={category === "all"}
          />
          {categories.map((c) => (
            <Chip
              key={c}
              label={c}
              active={category === c}
              onClick={() => onSetCategory(c)}
              checked={category === c}
            />
          ))}
        </div>
      </form>
      <div className="flex items-center gap-4 ml-auto lg:ml-0">
        <button
          role="switch"
          aria-checked={featured}
          onClick={onToggleFeatured}
          className="inline-flex items-center gap-2 rounded-lg border border-ink-200 bg-white px-3 py-2 text-sm font-semibold text-ink-600 hover:border-accent-400 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:border-accent-400 transition-colors"
        >
          {featured ? t("knowledge.filter.featuredOff") : t("knowledge.filter.featured")}
        </button>
        <button onClick={onReset} className="btn-secondary">
          {t("knowledge.filter.reset")}
        </button>
      </div>
    </div>
  );
}