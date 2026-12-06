import { useCallback, useMemo, useState } from "react";
import { Atom, Droplets, Waves, Zap } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import LabCard from "@/components/labs/LabCard";
import { LabsFilters } from "@/components/labs/LabsFilters";

const LABS = [
  {
    id: "projectile",
    icon: Atom,
    titleKey: "labs.projectile.title",
    disciplineKey: "labs.discipline.physics",
    disciplineValue: "physics",
    difficultyKey: "beginner",
    descKey: "labs.projectile.desc",
    href: "/labs/projectile-motion",
  },
  {
    id: "electric",
    icon: Zap,
    titleKey: "labs.electric.title",
    disciplineKey: "labs.discipline.physics",
    disciplineValue: "physics",
    difficultyKey: "intermediate",
    descKey: "labs.electric.desc",
    href: "/labs/electric-fields",
  },
  {
    id: "wave",
    icon: Waves,
    titleKey: "labs.wave.title",
    disciplineKey: "labs.discipline.physics",
    disciplineValue: "physics",
    difficultyKey: "intermediate",
    descKey: "labs.wave.desc",
    href: "/labs/wave-interference",
  },
  {
    id: "ph",
    icon: Droplets,
    titleKey: "labs.ph.title",
    disciplineKey: "labs.discipline.chemistry",
    disciplineValue: "chemistry",
    difficultyKey: "beginner",
    descKey: "labs.ph.desc",
    href: "/labs/ph-explorer",
  },
];

const DISCIPLINES = [
  { value: "physics", labelKey: "labs.discipline.physics" },
  { value: "chemistry", labelKey: "labs.discipline.chemistry" },
];

const DIFFICULTIES = [
  { value: "all", labelKey: "labs.difficulty.all" },
  { value: "beginner", labelKey: "labs.difficulty.beginner" },
  { value: "intermediate", labelKey: "labs.difficulty.intermediate" },
  { value: "advanced", labelKey: "labs.difficulty.advanced" },
];

export default function LabsPage() {
  const { t } = useI18n();
  const [selectedDisciplines, setSelectedDisciplines] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState("all");

  const toggleDiscipline = useCallback((slug: string) => {
    setSelectedDisciplines((previous) =>
      previous.includes(slug)
        ? previous.filter((item) => item !== slug)
        : [...previous, slug],
    );
  }, []);

  const resetFilters = useCallback(() => {
    setSelectedDisciplines([]);
    setDifficulty("all");
  }, []);

  const filtered = useMemo(() => {
    return LABS.filter((lab) => {
      const matchesDiscipline =
        selectedDisciplines.length === 0 ||
        selectedDisciplines.includes(lab.disciplineValue);
      const matchesDifficulty =
        difficulty === "all" || lab.difficultyKey === difficulty;
      return matchesDiscipline && matchesDifficulty;
    });
  }, [selectedDisciplines, difficulty]);

  return (
    <section className="py-20 lg:py-32">
      <div className="container-nexus">
        <header className="mb-10">
          <h1 className="text-heading mb-4 text-3xl font-display text-ink-900 dark:text-ink-100 lg:text-4xl">
            {t("labs.title")}
          </h1>
          <p className="max-w-2xl text-lg text-ink-500 dark:text-ink-400">
            {t("labs.subtitle")}
          </p>
        </header>

        <LabsFilters
          disciplines={DISCIPLINES}
          difficulties={DIFFICULTIES}
          selectedDisciplines={selectedDisciplines}
          difficulty={difficulty}
          onToggleDiscipline={toggleDiscipline}
          onClearDisciplines={() => setSelectedDisciplines([])}
          onSetDifficulty={setDifficulty}
          onReset={resetFilters}
        />

        <div
          id="labs-results"
          aria-label={t("labs.results")}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((lab) => (
            <LabCard key={lab.id} {...lab} />
          ))}
          {filtered.length === 0 && (
            <div className="card col-span-full p-10 text-center">
              <p className="mb-5 text-ink-500 dark:text-ink-400">
                {t("labs.noResults")}
              </p>
              <button type="button" onClick={resetFilters} className="btn-secondary">
                {t("labs.filter.clear")}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
