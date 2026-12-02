import { AlertCircle, BookOpen, RefreshCw } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function LoadingState() {
  return (
    <section className="container-nexus py-20">
      <div role="status" aria-label="Loading topics" className="flex flex-col items-center gap-3">
        <span
          className="flex h-8 w-8 rounded-full border-3 border-accent-200 border-t-accent-500 animate-spin"
          aria-hidden="true"
        />
        <p className="text-sm text-ink-500 dark:text-ink-400">Loading topics</p>
      </div>
    </section>
  );
}

export interface EmptyStateProps {
  title: string;
  description: string;
  action?: { label: string; onClick: () => void };
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <section className="container-nexus py-20">
      <div className="card p-10 text-center max-w-md mx-auto">
        <div className="flex items-center justify-center gap-2 mb-4">
          <BookOpen className="w-10 h-10 text-ink-200 dark:text-ink-700" aria-hidden="true" />
        </div>
        <h3 className="text-heading text-lg font-display text-ink-900 dark:text-ink-100 mb-2">
          {title}
        </h3>
        <p className="text-sm text-ink-500 dark:text-ink-400 mb-6">{description}</p>
        {action && (
          <button onClick={action.onClick} className="btn-primary">
            {action.label}
          </button>
        )}
      </div>
    </section>
  );
}

export interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  const { t } = useI18n();
  return (
    <section className="container-nexus py-20">
      <div className="card p-10 text-center max-w-md mx-auto">
        <AlertCircle className="mx-auto w-10 h-10 text-accent-500 mb-4" aria-hidden="true" />
        <h3 className="text-heading text-lg font-display text-ink-900 dark:text-ink-100 mb-2">
          {t("knowledge.errorTitle")}
        </h3>
        <p className="text-sm text-ink-500 dark:text-ink-400 mb-6">{message}</p>
        <button onClick={onRetry} className="btn-primary">
          <RefreshCw className="w-4 h-4 mr-2" aria-hidden="true" />
          {t("knowledge.retry")}
        </button>
      </div>
    </section>
  );
}