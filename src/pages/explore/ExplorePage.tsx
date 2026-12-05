import { Link } from "react-router-dom";
import { Microscope, Dna, Atom } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const ITEMS = [
  {
    id: "atoms",
    icon: Atom,
    titleKey: "explore.atoms.title",
    descKey: "explore.atoms.desc",
  },
  {
    id: "dna",
    icon: Dna,
    titleKey: "explore.dna.title",
    descKey: "explore.dna.desc",
  },
  {
    id: "relativity",
    icon: Atom,
    titleKey: "explore.relativity.title",
    descKey: "explore.relativity.desc",
  },
  {
    id: "cells",
    icon: Microscope,
    titleKey: "explore.cells.title",
    descKey: "explore.cells.desc",
  },
];

export default function ExplorePage() {
  const { t } = useI18n();
  return (
    <section className="py-20 lg:py-32">
      <div className="container-nexus">
        <header className="mb-16">
          <h1 className="text-heading text-3xl lg:text-4xl font-display text-ink-900 dark:text-ink-100 mb-4">
            {t("explore.title")}
          </h1>
          <p className="text-lg text-ink-500 dark:text-ink-400 max-w-2xl">
            {t("explore.subtitle")}
          </p>
        </header>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                to="/knowledge"
                className="card p-6 hover:border-accent-300 dark:hover:border-accent-500 transition-colors"
              >
                <div className="w-10 h-10 shrink-0 rounded-xl bg-accent-50 dark:bg-accent-900/20 text-accent-600 dark:text-accent-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-heading text-base font-display text-ink-900 dark:text-ink-100 mb-2">
                  {t(item.titleKey)}
                </h3>
                <p className="text-sm text-ink-500 dark:text-ink-400">
                  {t(item.descKey)}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}