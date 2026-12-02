import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ChevronRight, Clock } from "lucide-react";
import {
  TOPICS,
  type Difficulty,
  type KnowledgeTopic,
} from "@/data/knowledge";
import { EmptyState } from "@/components/knowledge/states";
import { useI18n } from "@/lib/i18n";

const DIFFICULTY_BADGES: Record<Difficulty, string> = {
  beginner:
    "rounded-full border border-cyanaccent-200 bg-cyanaccent-50 px-2 py-0.5 text-[10px] font-semibold text-cyanaccent-700 dark:border-cyanaccent-500/30 dark:bg-cyanaccent-900/10 dark:text-cyanaccent-300",
  intermediate:
    "rounded-full border border-accent-200 bg-accent-50 px-2 py-0.5 text-[10px] font-semibold text-accent-700 dark:border-accent-500/30 dark:bg-accent-900/10 dark:text-accent-300",
  advanced:
    "rounded-full border border-ink-200 bg-ink-50 px-2 py-0.5 text-[10px] font-semibold text-ink-700 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-300",
};

export default function TopicDetailPage() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();
  const topic = TOPICS.find((item) => item.slug === slug);

  if (!topic) {
    return (
      <section className="container-nexus py-20">
        <EmptyState
          title={t("knowledge.notFound")}
          description={t("knowledge.notFoundDesc")}
          action={{ label: t("knowledge.back"), onClick: () => navigate("/knowledge") }}
        />
      </section>
    );
  }

  const renderBlock = (block: KnowledgeTopic["blocks"][number], index: number) => {
    switch (block.type) {
      case "heading":
        return (
          <h2 key={index} className="text-heading text-xl font-display text-ink-900 dark:text-ink-100">
            {block.text}
          </h2>
        );
      case "text":
        return <p key={index}>{block.text}</p>;
      case "list":
        return (
          <ul key={index} className="list-disc pl-7 space-y-2 text-ink-600 dark:text-ink-400">
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>{item}</li>
            ))}
          </ul>
        );
      case "callout":
        return (
          <div
            key={index}
            className={
              block.variant === "info"
                ? "rounded-lg border-l-4 border-accent-400 bg-accent-50 p-4 text-sm text-accent-900 dark:border-accent-400 dark:bg-accent-900/30 dark:text-accent-200"
                : "rounded-lg border-l-4 border-ink-400 bg-ink-50 p-4 text-sm text-ink-800 dark:border-ink-500 dark:bg-ink-800 dark:text-ink-200"
            }
          >
            {block.text}
          </div>
        );
    }
  };

  return (
    <section className="py-10 lg:py-16">
      <div className="container-nexus">
        <nav className="mb-2 text-xs text-ink-400 dark:text-ink-500" aria-label="Breadcrumb">
          <Link to="/knowledge" className="text-accent-600 dark:text-accent-400 hover:underline">
            {t("nav.knowledge")}
          </Link>
          <span className="mx-1" aria-hidden="true">
            /
          </span>
          <span className="text-ink-500">
            {t(`knowledge.discipline.${topic.discipline}`)}
          </span>
          <span className="mx-1" aria-hidden="true">
            /
          </span>
          <span aria-current="page" className="text-ink-900 dark:text-ink-100">
            {topic.title}
          </span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          <article className="flex-none w-full lg:w-3/5">
            <Link
              to="/knowledge"
              className="inline-flex items-center gap-2 mb-6 text-sm font-medium text-accent-600 dark:text-accent-400 hover:text-accent-700 dark:hover:text-accent-300"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              {t("knowledge.back")}
            </Link>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className="section-label">
                {t(`knowledge.discipline.${topic.discipline}`)}
              </span>
              <span className="section-label border-ink-200 bg-ink-50 text-ink-700 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-300">
                {topic.category}
              </span>
              <span className={DIFFICULTY_BADGES[topic.difficulty]}>
                {topic.difficulty.charAt(0).toUpperCase() + topic.difficulty.slice(1)}
              </span>
              {topic.featured && (
                <span className="section-label border-accent-200 bg-accent-50 text-accent-700 dark:border-accent-500/30 dark:bg-accent-500/10 dark:text-accent-300">
                  {t("common.featured")}
                </span>
              )}
            </div>

            <h1 className="text-heading text-3xl lg:text-4xl font-display text-ink-900 dark:text-ink-100 mb-4">
              {topic.title}
            </h1>

            <div className="flex items-center gap-4 mb-8 text-sm text-ink-500 dark:text-ink-400 border-b pb-4">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" aria-hidden="true" />
                {topic.estimatedTime}
              </span>
              <span>
                {t("knowledge.last-updated")}: {topic.lastUpdated}
              </span>
            </div>

            <div className="space-y-6 text-ink-600 dark:text-ink-300 leading-relaxed">
              {topic.blocks.map((block, index) => renderBlock(block, index))}
            </div>
          </article>

          <aside className="flex-none w-full lg:w-2/5">
            {topic.prerequisites?.length ? (
              <div className="card p-5 mb-8">
                <h3 className="text-heading text-sm font-display uppercase tracking-widest text-ink-500 dark:text-ink-400 mb-4">
                  {t("knowledge.prerequisites")}
                </h3>
                <ul className="space-y-3 text-sm text-ink-600 dark:text-ink-400">
                  {topic.prerequisites.map((prereq) => {
                    const prereqTopic = TOPICS.find((t) => t.slug === prereq);
                    return (
                      <li key={prereq} className="flex items-center justify-between">
                        {prereqTopic ? (
                          <Link
                            to={`/knowledge/${prereqTopic.slug}`}
                            className="text-accent-600 dark:text-accent-400 hover:underline"
                          >
                            {prereqTopic.title}
                          </Link>
                        ) : (
                          <span>{prereq}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}

            <div className="card p-5">
              <h3 className="text-heading text-sm font-display uppercase tracking-widest text-ink-500 dark:text-ink-400 mb-4">
                {t("knowledge.related")}
              </h3>
              <ul className="space-y-3">
                {(topic.related ?? []).map((relatedSlug) => {
                  const related = TOPICS.find((t) => t.slug === relatedSlug);
                  if (!related) return null;
                  return (
                    <li key={relatedSlug} className="flex items-center justify-between p-3 rounded-lg border border-ink-100 hover:border-accent-300 dark:border-ink-800 dark:hover:border-accent-500 dark:bg-ink-900/50 transition-colors">
                      <Link
                        to={`/knowledge/${related.slug}`}
                        className="flex-1 text-sm font-medium text-ink-900 dark:text-ink-100 hover:text-accent-600 dark:hover:text-accent-400"
                      >
                        {related.title}
                      </Link>
                      <ChevronRight className="w-3.5 h-3.5 text-ink-400" aria-hidden="true" />
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}