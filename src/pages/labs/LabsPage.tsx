import { useCallback, useMemo, useState } from "react";
import { Atom, Zap, Droplets } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import LabCard from "@/components/labs/LabCard";
import { LabsFilters } from "@/components/labs/LabsFilters";

const LABS = [
  {
    id: "projectile",
    icon: Atom,
    titleKey: "labs.projectile.title",
    disciplineKey: "physics",
    disciplineValue: "Physics",
    difficultyKey: "beginner",
    difficultyValue: "Beginner",
    descKey: "labs.projectile.desc",
    href: "/labs/projectile-motion",
  },
  {
    id: "electric",
    icon: Zap,
    titleKey: "labs.electric.title",
    disciplineKey: "physics",
    disciplineValue: "Physics",
    difficultyKey: "intermediate",
    difficultyValue: "Intermediate",
    descKey: "labs.electric.desc",
    href: "/labs/electric-fields",
  },
  {
    id: "wave",
    icon: Zap,
    titleKey: "labs.wave.title",
    disciplineKey: "physics",
    disciplineValue: "Physics",
    difficultyKey: "intermediate",
    difficultyValue: "Intermediate",
    descKey: "labs.wave.desc",
    href: "/labs/wave-interference",
  },
  {
    id: "ph",
    icon: Droplets,
    titleKey: "labs.ph.title",
    disciplineKey: "chemistry",
    disciplineValue: "Chemistry",
    difficultyKey: "beginner",
    difficultyValue: "Beginner",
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
  const [difficulty, setDifficulty] = useState<string | "all">("all");

  const toggleDiscipline = useCallback((slug: string) => {
    setSelectedDisciplines((prev) =>
      prev.includes(slug) ? prev.filter((d) => d !== slug) : [...prev, slug]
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
        selectedDisciplines.includes(lab.disciplineKey);
      const matchesDifficulty =
        difficulty === "all" ||
        (difficulty === "beginner" && lab.difficultyKey === "beginner") ||
        (difficulty === "intermediate" && lab.difficultyKey === "intermediate") ||
        (difficulty === "advanced" && lab.difficultyKey === "advanced");
      return matchesDiscipline && matchesDifficulty;
    });
  }, [selectedDisciplines, difficulty]);

  return (
    <section className="py-20 lg:py-32" id="main-content">
      <div className="container-nexus">
        <header className="mb-10">
          <h1 className="text-heading text-3xl lg:text-4xl font-display text-ink-900 dark:text-ink-100 mb-4">
            {t("labs.title")}
          </h1>
          <p className="text-lg text-ink-500 dark:text-ink-400 max-w-2xl">
            {t("labs.subtitle")}
          </p>
        </header>

        <LabsFilters
          disciplines={DISCIPLINES}
          difficulties={DIFFICULTIES}
          selectedDisciplines={selectedDisciplines}
          difficulty={difficulty}
          onToggleDiscipline={toggleDiscipline}
          onSetDifficulty={setDifficulty}
          onReset={resetFilters}
        />

        <div
          id="labs-results"
          aria-label={t("labs.results")}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((lab) => (
            <LabCard key={lab.id} {...lab} />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full card p-10 text-center">
              <p className="text-ink-500 dark:text-ink-400">
                {t("labs.noResults")}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}