import { AlertTriangle, Loader2, SearchX } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function LoadingPanel({ label }: { label?: string }) {
  const { t } = useI18n();
  return (
    <div
      role="status"
      aria-live="polite"
      className="card flex min-h-[240px] flex-col items-center justify-center gap-3 p-8 text-center"
    >
      <Loader2
        className="h-7 w-7 animate-spin text-accent-500 motion-reduce:animate-none"
        aria-hidden="true"
      />
      <p className="text-sm text-ink-500 dark:text-ink-400">
        {label ?? t("common.loading")}
      </p>
    </div>
  );
}

interface EmptyPanelProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyPanel({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyPanelProps) {
  return (
    <div className="card mx-auto flex max-w-md flex-col items-center p-10 text-center">
      <SearchX
        className="mb-4 h-10 w-10 text-ink-200 dark:text-ink-700"
        aria-hidden="true"
      />
      <h2 className="text-heading mb-2 text-lg font-display text-ink-900 dark:text-ink-100">
        {title}
      </h2>
      <p className="mb-6 text-sm text-ink-500 dark:text-ink-400">{description}</p>
      {actionLabel && onAction && (
        <button type="button" onClick={onAction} className="btn-primary">
          {actionLabel}
        </button>
      )}
    </div>
  );
}

interface ErrorPanelProps {
  message: string;
  onRetry: () => void;
}

export function ErrorPanel({ message, onRetry }: ErrorPanelProps) {
  const { t } = useI18n();
  return (
    <div
      role="alert"
      className="card flex min-h-[240px] flex-col items-center justify-center p-8 text-center"
    >
      <AlertTriangle
        className="mb-4 h-9 w-9 text-accent-500"
        aria-hidden="true"
      />
      <h2 className="text-heading mb-2 text-lg font-display text-ink-900 dark:text-ink-100">
        {t("common.error")}
      </h2>
      <p className="mb-5 max-w-sm text-sm text-ink-500 dark:text-ink-400">
        {message}
      </p>
      <button type="button" onClick={onRetry} className="btn-secondary">
        {t("common.retry")}
      </button>
    </div>
  );
}
