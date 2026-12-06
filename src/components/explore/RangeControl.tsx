import { useId } from "react";

interface RangeControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  formatValue?: (value: number) => string;
  hint?: string;
  disabled?: boolean;
}

export default function RangeControl({
  label,
  value,
  min,
  max,
  step,
  onChange,
  formatValue,
  hint,
  disabled = false,
}: RangeControlProps) {
  const id = useId();
  const display = formatValue ? formatValue(value) : String(value);

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <label
          htmlFor={id}
          className="text-xs font-semibold text-ink-700 dark:text-ink-300"
        >
          {label}
        </label>
        <output
          htmlFor={id}
          className="rounded-md bg-ink-50 px-2 py-0.5 font-mono text-xs text-ink-700 dark:bg-ink-800 dark:text-ink-200"
        >
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-valuetext={display}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-ink-200 accent-accent-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-ink-700"
      />
      {hint && (
        <p className="mt-1 text-[11px] text-ink-500 dark:text-ink-400">
          {hint}
        </p>
      )}
    </div>
  );
}
