import { useI18n } from "@/lib/i18n";

interface FilterChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

function FilterChip({ label, active, onClick }: FilterChipProps) {
  const base =
    "px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors";
  const activeClasses =
    "bg-accent-50 border-accent-200 text-accent-700 hover:bg-accent-100 dark:bg-accent-900/30 dark:border-accent-500/30 dark:text-accent-300 dark:hover:bg-accent-900/20";
  const inactiveClasses =
    "border-ink-200 bg-white text-ink-600 hover:border-accent-400 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:border-accent-400";

  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`${base} ${active ? activeClasses : inactiveClasses}`}
    >
      {label}
    </button>
  );
}

interface LabsFiltersProps {
  disciplines: { value: string; labelKey: string }[];
  difficulties: { value: string; labelKey: string }[];
  selectedDisciplines: string[];
  difficulty: string;
  onToggleDiscipline: (slug: string) => void;
  onClearDisciplines: () => void;
  onSetDifficulty: (value: string) => void;
  onReset: () => void;
}

export function LabsFilters({
  disciplines,
  difficulties,
  selectedDisciplines,
  difficulty,
  onToggleDiscipline,
  onClearDisciplines,
  onSetDifficulty,
  onReset,
}: LabsFiltersProps) {
  const { t } = useI18n();
  const allDisciplinesSelected = selectedDisciplines.length === 0;
  const hasActiveFilters = !allDisciplinesSelected || difficulty !== "all";

  return (
    <div className="card mb-8 flex flex-col gap-4 p-4 sm:p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <span
          id="labs-discipline-label"
          className="w-28 shrink-0 text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400"
        >
          {t("labs.filter.disciplines")}
        </span>
        <div
          role="group"
          aria-labelledby="labs-discipline-label"
          className="flex flex-wrap gap-2"
        >
          <FilterChip
            label={t("labs.filter.allDisciplines")}
            active={allDisciplinesSelected}
            onClick={onClearDisciplines}
          />
          {disciplines.map((discipline) => (
            <FilterChip
              key={discipline.value}
              label={t(discipline.labelKey)}
              active={selectedDisciplines.includes(discipline.value)}
              onClick={() => onToggleDiscipline(discipline.value)}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-ink-100 pt-4 dark:border-ink-800 sm:flex-row sm:items-center">
        <span
          id="labs-difficulty-label"
          className="w-28 shrink-0 text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400"
        >
          {t("labs.filter.difficulty")}
        </span>
        <div
          role="group"
          aria-labelledby="labs-difficulty-label"
          className="flex flex-wrap gap-2"
        >
          {difficulties.map((item) => (
            <FilterChip
              key={item.value}
              label={t(item.labelKey)}
              active={difficulty === item.value}
              onClick={() => onSetDifficulty(item.value)}
            />
          ))}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="text-sm font-semibold text-accent-600 hover:underline dark:text-accent-400 sm:ml-auto"
          >
            {t("labs.filter.clear")}
          </button>
        )}
      </div>
    </div>
  );
}
