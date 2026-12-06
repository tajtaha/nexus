import { useId } from "react";
import { Search, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export interface FilterOption {
  value: string;
  label: string;
}

interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  searchLabel: string;
  searchPlaceholder: string;
  options: FilterOption[];
  active: string;
  onCategoryChange: (value: string) => void;
  groupLabel: string;
  resultCount: number;
  resultNoun: string;
  foundLabel: string;
  onReset?: () => void;
  resetLabel?: string;
}

export default function FilterBar({
  search,
  onSearchChange,
  searchLabel,
  searchPlaceholder,
  options,
  active,
  onCategoryChange,
  groupLabel,
  resultCount,
  resultNoun,
  foundLabel,
  onReset,
  resetLabel,
}: FilterBarProps) {
  const { t } = useI18n();
  const inputId = useId();

  return (
    <div className="card mb-8 p-4 sm:p-5">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <label htmlFor={inputId} className="sr-only">
              {searchLabel}
            </label>
            <Search
              className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400"
              aria-hidden="true"
            />
            <input
              id={inputId}
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded-lg border border-ink-200 bg-white py-2.5 pe-9 ps-9 text-sm text-ink-900 placeholder:text-ink-400 focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-200 dark:border-ink-700 dark:bg-ink-950 dark:text-ink-100 dark:placeholder:text-ink-500 dark:focus:ring-accent-500/30"
            />
            {search && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label={t("common.clearSearch")}
                className="absolute end-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-ink-400 hover:bg-ink-100 hover:text-ink-700 dark:hover:bg-ink-800 dark:hover:text-ink-200"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
          <p
            role="status"
            aria-live="polite"
            className="shrink-0 text-sm text-ink-500 dark:text-ink-400"
          >
            <span className="font-semibold text-ink-900 dark:text-ink-100">
              {resultCount}
            </span>{" "}
            {resultNoun} {foundLabel}
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label={groupLabel}
        >
          {options.map((option) => {
            const isActive = option.value === active;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => onCategoryChange(option.value)}
                className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-accent-200 bg-accent-50 text-accent-700 dark:border-accent-500/30 dark:bg-accent-900/30 dark:text-accent-300"
                    : "border-ink-200 bg-white text-ink-600 hover:border-accent-400 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:border-accent-400"
                }`}
              >
                {option.label}
              </button>
            );
          })}
          {onReset && resetLabel && (
            <button
              type="button"
              onClick={onReset}
              className="ms-auto text-sm font-semibold text-accent-600 hover:text-accent-700 dark:text-accent-400 dark:hover:text-accent-300"
            >
              {resetLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
