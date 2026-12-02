import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import { Atom, Code, Dna, FlaskConical, GraduationCap, Telescope } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import type { Discipline, Difficulty, KnowledgeTopic } from "@/data/knowledge";

const DISCIPLINE_ICONS: Record<Discipline, ComponentType<SVGProps<SVGSVGElement>>> = {
  physics: Atom,
  chemistry: FlaskConical,
  mathematics: GraduationCap,
  astronomy: Telescope,
  biology: Dna,
  "computer-science": Code,
};

const DISCIPLINE_LABELS: Record<Discipline, string> = {
  physics: "Physics",
  chemistry: "Chemistry",
  mathematics: "Mathematics",
  astronomy: "Astronomy",
  biology: "Biology",
  "computer-science": "Computer Science",
};

const DIFFICULTY_VARIANTS: Record<Difficulty, string> = {
  beginner:
    "inline-flex items-center gap-1 rounded-full border border-cyanaccent-200 bg-cyanaccent-50 px-2 py-0.5 text-[10px] font-semibold text-cyanaccent-700 dark:border-cyanaccent-500/30 dark:bg-cyanaccent-900/10 dark:text-cyanaccent-300",
  intermediate:
    "inline-flex items-center gap-1 rounded-full border border-accent-200 bg-accent-50 px-2 py-0.5 text-[10px] font-semibold text-accent-700 dark:border-accent-500/30 dark:bg-accent-900/10 dark:text-accent-300",
  advanced:
    "inline-flex items-center gap-1 rounded-full border border-ink-200 bg-ink-50 px-2 py-0.5 text-[10px] font-semibold text-ink-700 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-300",
};

export interface ArticleCardProps {
  topic: KnowledgeTopic;
}

export default function ArticleCard({ topic }: ArticleCardProps) {
  const Icon = DISCIPLINE_ICONS[topic.discipline];
  return (
    <article className="card flex flex-col h-full overflow-hidden group">
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center gap-3">
          <div className="shrink-0 flex w-8 h-8 items-center justify-center rounded-xl bg-accent-50 dark:bg-accent-900/20 text-accent-600 dark:text-accent-400">
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="text-[10px] font-semibold tracking-wider text-ink-500 dark:text-ink-400 uppercase">
            {DISCIPLINE_LABELS[topic.discipline]}
          </span>
          {topic.featured && (
            <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-accent-200 bg-accent-50 px-2 py-0.5 text-[10px] font-semibold text-accent-700 dark:border-accent-500/30 dark:bg-accent-500/10 dark:text-accent-300">
              Featured
            </span>
          )}
        </div>
        <h3 className="text-heading text-lg font-display leading-tight text-ink-900 dark:text-ink-100 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
          {topic.title}
        </h3>
        <p className="mt-3 text-sm text-ink-500 dark:text-ink-400 line-clamp-2">
          {topic.excerpt}
        </p>
        <div className="mt-auto">
          <div className="flex items-center gap-2">
            <span className={DIFFICULTY_VARIANTS[topic.difficulty]} aria-label={`Difficulty: ${topic.difficulty}`}>
              {topic.difficulty.charAt(0).toUpperCase() + topic.difficulty.slice(1)}
            </span>
            <span className="ml-auto flex items-center gap-1 text-xs text-ink-400 dark:text-ink-500">
              <Clock className="w-3 h-3" aria-hidden="true" />
              {topic.estimatedTime}
            </span>
          </div>
        </div>
      </div>
      <Link
        to={`/knowledge/${topic.slug}`}
        className="block px-5 py-4 border-t border-ink-50 dark:border-ink-800 text-sm font-semibold text-accent-600 dark:text-accent-400 hover:text-accent-700 dark:hover:text-accent-300 hover:bg-accent-50 dark:hover:bg-accent-900/30 transition-colors"
      >
        Read article <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </Link>
    </article>
  );
}