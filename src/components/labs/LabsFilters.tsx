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
      role="checkbox"
      aria-checked={active}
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
  difficulty: string | "all";
  onToggleDiscipline: (slug: string) => void;
  onSetDifficulty: (value: string | "all") => void;
  onReset: () => void;
}

export function LabsFilters({
  disciplines,
  difficulties,
  selectedDisciplines,
  difficulty,
  onToggleDiscipline,
  onSetDifficulty,
  onReset,
}: LabsFiltersProps) {
  const { t } = useI18n();
  const allDisciplinesSelected = selectedDisciplines.length === 0;

  return (
    <div className="flex flex-wrap gap-3 items-start lg:items-center mb-8">
      <div role="group" aria-label={t("labs.filter.disciplines")} className="flex flex-wrap gap-2">
        <FilterChip
          label={t("labs.filter.allDisciplines")}
          active={allDisciplinesSelected}
          onClick={onReset}
        />
        {disciplines.map((d) => (
          <FilterChip
            key={d.value}
            label={t(d.labelKey)}
            active={selectedDisciplines.includes(d.value)}
            onClick={() => onToggleDiscipline(d.value)}
          />
        ))}
      </div>
      <div role="group" aria-label={t("labs.filter.difficulty")} className="flex flex-wrap gap-2 ml-auto lg:ml-0">
        {difficulties.map((d) => (
          <FilterChip
            key={d.value}
            label={t(d.labelKey)}
            active={difficulty === d.value}
            onClick={() => onSetDifficulty(d.value)}
          />
        ))}
      </div>
    </div>
  );
}