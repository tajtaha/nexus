import { useState } from "react";
import {
  INPUT_LIMITS,
  validateProjectileInput,
  type ProjectileField,
} from "@/lib/physics";
import { useI18n } from "@/lib/i18n";

interface ProjectileInputFieldProps {
  field: ProjectileField;
  label: string;
  value: number;
  onChange: (value: number) => void;
  onValidityChange?: (field: ProjectileField, valid: boolean) => void;
}

function decimalsForStep(step: number): number {
  const text = String(step);
  if (!text.includes(".")) return 0;
  return Math.min(3, text.split(".")[1].length);
}

export default function ProjectileInputField({
  field,
  label,
  value,
  onChange,
  onValidityChange,
}: ProjectileInputFieldProps) {
  const { t } = useI18n();
  const { min, max, step, unit } = INPUT_LIMITS[field];
  const decimals = Math.max(1, decimalsForStep(step));
  const fieldId = `projectile-${field}`;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;

  const [draft, setDraft] = useState(() => value.toFixed(decimals));
  const [error, setError] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);

  const displayedValue = focused ? draft : value.toFixed(decimals);

  const commit = (next: number) => {
    setDraft(next.toFixed(decimals));
    setError(null);
    onValidityChange?.(field, true);
    onChange(next);
  };

  const handleNumberChange = (raw: string) => {
    setDraft(raw);

    if (raw.trim() === "") {
      setError(t("labs.validation.number"));
      onValidityChange?.(field, false);
      return;
    }

    const parsed = Number(raw);
    const validation = validateProjectileInput(field, parsed);
    if (validation === "invalid") {
      setError(t("labs.validation.number"));
      onValidityChange?.(field, false);
      return;
    }
    if (validation === "range") {
      setError(t("labs.validation.range"));
      onValidityChange?.(field, false);
      return;
    }

    setError(null);
    onValidityChange?.(field, true);
    onChange(parsed);
  };

  const handleBlur = () => {
    setFocused(false);
    const parsed = Number(draft);

    if (draft.trim() === "" || !Number.isFinite(parsed)) {
      setDraft(value.toFixed(decimals));
      setError(null);
      onValidityChange?.(field, true);
      return;
    }

    const clamped = Math.min(Math.max(parsed, min), max);
    if (clamped !== value) onChange(clamped);
    setDraft(clamped.toFixed(decimals));
    setError(null);
    onValidityChange?.(field, true);
  };

  const describedBy = error ? `${hintId} ${errorId}` : hintId;

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={`${fieldId}-number`}
          className="text-sm font-medium text-ink-600 dark:text-ink-300"
        >
          {label}
        </label>
        <span className="text-xs font-medium text-ink-400 dark:text-ink-500">
          {unit}
        </span>
      </div>

      <input
        id={`${fieldId}-range`}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => commit(Number(event.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-ink-100 accent-accent-500 dark:bg-ink-700 dark:accent-accent-400"
        aria-label={`${label} (${unit})`}
        aria-valuetext={`${value.toFixed(decimals)} ${unit}`}
        aria-describedby={describedBy}
      />

      <div className="flex items-center gap-2">
        <input
          id={`${fieldId}-number`}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={displayedValue}
          onChange={(event) => handleNumberChange(event.target.value)}
          onFocus={() => {
            setFocused(true);
            setDraft(value.toFixed(decimals));
            setError(null);
            onValidityChange?.(field, true);
          }}
          onBlur={handleBlur}
          className="w-24 rounded-lg border border-ink-200 bg-white px-2.5 py-1.5 text-sm text-ink-900 transition-colors focus-visible:ring-2 focus-visible:ring-accent-500 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-100"
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        />
        <span className="text-xs text-ink-400 dark:text-ink-500">{unit}</span>
        <span
          id={hintId}
          className="ml-auto text-[11px] text-ink-400 dark:text-ink-500"
        >
          {t("labs.rangeHint")}: {min}–{max} {unit}
        </span>
      </div>

      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
