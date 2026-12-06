import { useEffect, useId, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import {
  ORBIT_PLANETS,
  formatOrbitalPeriod,
  planetAngle,
  polarToCartesian,
  type OrbitMode,
} from "@/lib/explore";
import { useI18n } from "@/lib/i18n";
import { useReducedMotion } from "@/lib/useReducedMotion";
import ControlPanel from "@/components/shared/ControlPanel";
import RangeControl from "../RangeControl";

const SIZE = 640;
const CENTER = SIZE / 2;
const MAX_RADIUS = 276;
const YEARS_PER_SECOND = 0.25;

export default function SolarSystemOrbits() {
  const { t } = useI18n();
  const reducedMotion = useReducedMotion();
  const gradientId = useId();
  const [mode, setMode] = useState<OrbitMode>("true");
  const [speed, setSpeed] = useState(1);
  const [userPlaying, setUserPlaying] = useState<boolean | null>(null);
  const [elapsedYears, setElapsedYears] = useState(0);
  const playing = userPlaying ?? !reducedMotion;

  useEffect(() => {
    if (!playing) return;

    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.1);
      last = now;
      setElapsedYears((value) => value + delta * speed * YEARS_PER_SECOND);
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, speed]);

  const changeMode = (next: OrbitMode) => {
    setMode(next);
    setElapsedYears(0);
  };

  const reset = () => {
    setElapsedYears(0);
    setUserPlaying(!reducedMotion);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-3">
        <div className="card overflow-hidden p-2 sm:p-4">
          <svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="mx-auto h-auto w-full max-w-[640px]"
            role="img"
            aria-label={t("explore.orbit.canvasLabel")}
          >
            <defs>
              <radialGradient id={gradientId}>
                <stop offset="0%" stopColor="#fde68a" stopOpacity="0.95" />
                <stop offset="60%" stopColor="#fbbf24" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
              </radialGradient>
            </defs>

            {ORBIT_PLANETS.map((planet) => (
              <circle
                key={planet.id}
                cx={CENTER}
                cy={CENTER}
                r={planet.displayRadius * MAX_RADIUS}
                fill="none"
                strokeWidth="1"
                className="stroke-ink-200 dark:stroke-ink-700"
              />
            ))}

            <circle cx={CENTER} cy={CENTER} r="58" fill={`url(#${gradientId})`} />
            <circle cx={CENTER} cy={CENTER} r="15" className="fill-amber-400" />
            <text
              x={CENTER}
              y={CENTER + 46}
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              className="fill-ink-500 dark:fill-ink-400"
            >
              {t("explore.orbit.sun")}
            </text>

            {ORBIT_PLANETS.map((planet) => {
              const angle = planetAngle(
                planet.initialAngle,
                planet.orbitalPeriodYears,
                elapsedYears,
                1,
                mode,
              );
              const { x, y } = polarToCartesian(
                angle,
                planet.displayRadius * MAX_RADIUS,
              );

              return (
                <g key={planet.id}>
                  <circle
                    cx={CENTER + x}
                    cy={CENTER + y}
                    r={planet.displaySize}
                    fill={planet.color}
                    className="stroke-white dark:stroke-ink-950"
                    strokeWidth="1"
                  >
                    <title>{planet.name}</title>
                  </circle>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="card p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="text-heading text-xs font-display uppercase tracking-widest text-ink-500 dark:text-ink-400">
              {t("explore.orbit.legend")}
            </h3>
            <p className="text-xs text-ink-500 dark:text-ink-400">
              {t("explore.orbit.elapsed")}:{" "}
              <span className="font-mono font-semibold text-ink-900 dark:text-ink-100">
                {elapsedYears.toFixed(2)}
              </span>{" "}
              {t("explore.orbit.years")}
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
            {ORBIT_PLANETS.map((planet) => (
              <li key={planet.id} className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: planet.color }}
                  aria-hidden="true"
                />
                <span className="font-medium text-ink-700 dark:text-ink-300">
                  {planet.name}
                </span>
                <span className="text-ink-400 dark:text-ink-500">
                  {formatOrbitalPeriod(planet.orbitalPeriodYears)}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11px] leading-relaxed text-ink-500 dark:text-ink-400">
            {t("explore.orbit.scaleNote")}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <ControlPanel title={t("labs.controls")}>
          <RangeControl
            label={t("explore.orbit.speed")}
            value={speed}
            min={0.25}
            max={10}
            step={0.25}
            onChange={setSpeed}
            formatValue={(value) => `${value.toFixed(2)}×`}
          />

          <div>
            <p className="mb-1.5 text-xs font-semibold text-ink-700 dark:text-ink-300">
              {t("explore.orbit.mode")}
            </p>
            <div
              role="group"
              aria-label={t("explore.orbit.mode")}
              className="grid grid-cols-2 gap-2"
            >
              <button
                type="button"
                aria-pressed={mode === "true"}
                onClick={() => changeMode("true")}
                className={`rounded-lg border px-2 py-2 text-xs font-semibold transition-colors ${
                  mode === "true"
                    ? "border-accent-200 bg-accent-50 text-accent-700 dark:border-accent-500/30 dark:bg-accent-900/30 dark:text-accent-300"
                    : "border-ink-200 bg-white text-ink-600 hover:border-accent-400 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:border-accent-400"
                }`}
              >
                {t("explore.orbit.true")}
              </button>
              <button
                type="button"
                aria-pressed={mode === "scaled"}
                onClick={() => changeMode("scaled")}
                className={`rounded-lg border px-2 py-2 text-xs font-semibold transition-colors ${
                  mode === "scaled"
                    ? "border-accent-200 bg-accent-50 text-accent-700 dark:border-accent-500/30 dark:bg-accent-900/30 dark:text-accent-300"
                    : "border-ink-200 bg-white text-ink-600 hover:border-accent-400 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:border-accent-400"
                }`}
              >
                {t("explore.orbit.scaled")}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setUserPlaying(!playing)}
              className="btn-primary px-2"
              aria-label={playing ? t("explore.orbit.pause") : t("explore.orbit.play")}
            >
              {playing ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {playing ? t("explore.orbit.pause") : t("explore.orbit.play")}
              </span>
            </button>
            <button type="button" onClick={reset} className="btn-secondary px-2">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">
                {t("explore.orbit.reset")}
              </span>
            </button>
          </div>
        </ControlPanel>

        <div className="card p-4 text-xs leading-relaxed text-ink-500 dark:text-ink-400">
          {mode === "true"
            ? t("explore.orbit.trueNote")
            : t("explore.orbit.scaledNote")}
        </div>
      </div>
    </div>
  );
}
