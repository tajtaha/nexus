import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUp,
  Clock,
  Info,
  MoveHorizontal,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import {
  calculateProjectile,
  DEFAULT_INPUTS,
  GRAVITY_PRESETS,
  positionAtTime,
  type ProjectileField,
  type ProjectileInputs,
} from "@/lib/physics";
import { useI18n } from "@/lib/i18n";
import ProjectileInputField from "@/components/labs/ProjectileInputField";
import ProjectileCanvas from "@/components/labs/ProjectileCanvas";
import TrajectoryGraph from "@/components/labs/TrajectoryGraph";

const STATUS_STYLES: Record<string, string> = {
  ready:
    "border-ink-200 bg-ink-50 text-ink-600 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-300",
  flying:
    "border-accent-200 bg-accent-50 text-accent-700 dark:border-accent-500/30 dark:bg-accent-900/20 dark:text-accent-300",
  paused:
    "border-ink-300 bg-white text-ink-700 dark:border-ink-600 dark:bg-ink-900 dark:text-ink-200",
  landed:
    "border-cyanaccent-400/40 bg-cyanaccent-300/10 text-cyanaccent-600 dark:border-cyanaccent-500/30 dark:text-cyanaccent-300",
};

export default function ProjectileMotionPage() {
  const { t } = useI18n();
  const [inputs, setInputs] = useState<ProjectileInputs>(DEFAULT_INPUTS);
  const [elapsed, setElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [invalidInputs, setInvalidInputs] = useState<
    Partial<Record<ProjectileField, boolean>>
  >({});
  const elapsedRef = useRef(0);

  const { results } = useMemo(() => calculateProjectile(inputs), [inputs]);
  const currentPosition = useMemo(
    () => positionAtTime(inputs, elapsed),
    [inputs, elapsed],
  );

  const resetAnimation = useCallback(() => {
    setIsPlaying(false);
    elapsedRef.current = 0;
    setElapsed(0);
  }, []);

  const updateInput = useCallback(
    (field: ProjectileField, value: number) => {
      resetAnimation();
      setInputs((previous) =>
        previous[field] === value ? previous : { ...previous, [field]: value },
      );
    },
    [resetAnimation],
  );

  const applyPreset = useCallback(
    (value: number) => {
      resetAnimation();
      setInputs((previous) => ({ ...previous, gravity: value }));
    },
    [resetAnimation],
  );

  const handleValidityChange = useCallback(
    (field: ProjectileField, valid: boolean) => {
      setInvalidInputs((previous) =>
        previous[field] === !valid ? previous : { ...previous, [field]: !valid },
      );
    },
    [],
  );

  const hasInvalidInput = Object.values(invalidInputs).some(Boolean);

  const launch = useCallback(() => {
    if (results.flightTime <= 0) return;
    if (elapsedRef.current >= results.flightTime - 1e-6) {
      elapsedRef.current = 0;
      setElapsed(0);
    }
    setIsPlaying(true);
  }, [results.flightTime]);

  const pause = useCallback(() => setIsPlaying(false), []);

  useEffect(() => {
    if (!isPlaying) return;

    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const delta = (now - last) / 1000;
      last = now;

      const next = Math.min(elapsedRef.current + delta, results.flightTime);
      elapsedRef.current = next;
      setElapsed(next);

      if (next < results.flightTime) {
        frame = requestAnimationFrame(tick);
      } else {
        setIsPlaying(false);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isPlaying, results.flightTime]);

  const isLanded = elapsed >= results.flightTime - 1e-6 && results.flightTime > 0;
  const status = isPlaying
    ? "flying"
    : isLanded
      ? "landed"
      : elapsed > 0
        ? "paused"
        : "ready";
  const progress =
    results.flightTime > 0
      ? Math.min(Math.max(elapsed / results.flightTime, 0), 1)
      : 0;

  const formulas = [
    {
      formula: "T = 2 \u00b7 v \u00b7 sin(\u03b8) / g",
      labelKey: "labs.explanation.flightTime",
      value: `${results.flightTime.toFixed(2)} s`,
    },
    {
      formula: "H = (v \u00b7 sin(\u03b8))\u00b2 / (2g)",
      labelKey: "labs.explanation.maxHeight",
      value: `${results.maxHeight.toFixed(2)} m`,
    },
    {
      formula: "R = v\u00b2 \u00b7 sin(2\u03b8) / g",
      labelKey: "labs.explanation.range",
      value: `${results.range.toFixed(2)} m`,
    },
  ];

  return (
    <section className="py-10 lg:py-16">
      <div className="container-nexus">
        <nav
          className="mb-6 text-xs text-ink-400 dark:text-ink-500"
          aria-label="Breadcrumb"
        >
          <Link
            to="/labs"
            className="text-accent-600 hover:underline dark:text-accent-400"
          >
            {t("nav.labs")}
          </Link>
          <span className="mx-1" aria-hidden="true">
            /
          </span>
          <span aria-current="page" className="text-ink-900 dark:text-ink-100">
            {t("labs.projectile.title")}
          </span>
        </nav>

        <header className="mb-8 lg:mb-10">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="section-label">{t("labs.discipline.physics")}</span>
            <span className="inline-flex items-center rounded-full border border-ink-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-ink-600 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300">
              {t("labs.difficulty.beginner")}
            </span>
          </div>
          <h1 className="text-heading mb-3 text-3xl font-display text-ink-900 dark:text-ink-100 lg:text-4xl">
            {t("labs.projectile.title")}
          </h1>
          <p className="max-w-2xl text-lg text-ink-500 dark:text-ink-400">
            {t("labs.projectile.desc")}
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <aside className="space-y-6 lg:col-span-4 xl:col-span-3">
            <div className="card p-5">
              <h2 className="text-heading mb-5 text-lg font-display text-ink-900 dark:text-ink-100">
                {t("labs.controls")}
              </h2>

              <div className="space-y-5">
                <ProjectileInputField
                  field="velocity"
                  label={t("labs.input.velocity")}
                  value={inputs.velocity}
                  onChange={(value) => updateInput("velocity", value)}
                  onValidityChange={handleValidityChange}
                />
                <ProjectileInputField
                  field="angle"
                  label={t("labs.input.angle")}
                  value={inputs.angle}
                  onChange={(value) => updateInput("angle", value)}
                  onValidityChange={handleValidityChange}
                />
                <ProjectileInputField
                  field="gravity"
                  label={t("labs.input.gravity")}
                  value={inputs.gravity}
                  onChange={(value) => updateInput("gravity", value)}
                  onValidityChange={handleValidityChange}
                />
              </div>

              <div className="mt-5 border-t border-ink-100 pt-5 dark:border-ink-800">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                  {t("labs.gravityPreset")}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {GRAVITY_PRESETS.map((preset) => {
                    const active = Math.abs(inputs.gravity - preset.value) < 1e-9;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => applyPreset(preset.value)}
                        className={`rounded-lg border px-2 py-2 text-sm font-semibold transition-colors ${
                          active
                            ? "border-accent-200 bg-accent-50 text-accent-700 dark:border-accent-500/30 dark:bg-accent-900/30 dark:text-accent-300"
                            : "border-ink-200 bg-white text-ink-600 hover:border-accent-400 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:border-accent-400"
                        }`}
                      >
                        {t(`labs.preset.${preset.id}`)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-ink-100 pt-5 dark:border-ink-800">
                <button
                  type="button"
                  onClick={launch}
                  disabled={isPlaying || hasInvalidInput}
                  className="btn-primary px-2"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  {t("labs.launch")}
                </button>
                <button
                  type="button"
                  onClick={pause}
                  disabled={!isPlaying}
                  className="btn-secondary px-2"
                >
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  {t("labs.pause")}
                </button>
                <button
                  type="button"
                  onClick={resetAnimation}
                  disabled={!isPlaying && elapsed === 0}
                  className="btn-secondary px-2"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  {t("labs.reset")}
                </button>
              </div>

              {hasInvalidInput && (
                <p
                  role="status"
                  className="mt-3 text-xs font-medium text-red-600 dark:text-red-400"
                >
                  {t("labs.validation.fix")}
                </p>
              )}
            </div>

            <div className="card p-5">
              <h2 className="text-heading mb-4 text-lg font-display text-ink-900 dark:text-ink-100">
                {t("labs.results")}
              </h2>
              <dl className="space-y-3">
                <div className="flex items-center gap-3 rounded-xl border border-ink-100 bg-ink-50/70 p-3 dark:border-ink-800 dark:bg-ink-800/40">
                  <Clock
                    className="h-5 w-5 shrink-0 text-accent-500"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="text-xs text-ink-500 dark:text-ink-400">
                      {t("labs.result.flightTime")}
                    </dt>
                    <dd className="font-mono text-lg font-semibold text-ink-900 dark:text-ink-100">
                      {results.flightTime.toFixed(2)} s
                    </dd>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-ink-100 bg-ink-50/70 p-3 dark:border-ink-800 dark:bg-ink-800/40">
                  <ArrowUp
                    className="h-5 w-5 shrink-0 text-accent-500"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="text-xs text-ink-500 dark:text-ink-400">
                      {t("labs.result.maxHeight")}
                    </dt>
                    <dd className="font-mono text-lg font-semibold text-ink-900 dark:text-ink-100">
                      {results.maxHeight.toFixed(2)} m
                    </dd>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-ink-100 bg-ink-50/70 p-3 dark:border-ink-800 dark:bg-ink-800/40">
                  <MoveHorizontal
                    className="h-5 w-5 shrink-0 text-accent-500"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="text-xs text-ink-500 dark:text-ink-400">
                      {t("labs.result.range")}
                    </dt>
                    <dd className="font-mono text-lg font-semibold text-ink-900 dark:text-ink-100">
                      {results.range.toFixed(2)} m
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </aside>

          <div className="space-y-6 lg:col-span-8 xl:col-span-9">
            <div className="card overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-100 p-5 dark:border-ink-800">
                <div>
                  <h2 className="text-heading text-lg font-display text-ink-900 dark:text-ink-100">
                    {t("labs.canvas.title")}
                  </h2>
                  <p className="font-mono text-xs text-ink-500 dark:text-ink-400">
                    {t("labs.currentPosition")}: x ={" "}
                    {currentPosition.x.toFixed(1)} m · y ={" "}
                    {currentPosition.y.toFixed(1)} m
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[status]}`}
                    role="status"
                    aria-live="polite"
                  >
                    {t(`labs.status.${status}`)}
                  </span>
                  <span className="font-mono text-xs text-ink-500 dark:text-ink-400">
                    {t("labs.elapsed")}: {elapsed.toFixed(2)} s /{" "}
                    {results.flightTime.toFixed(2)} s
                  </span>
                </div>
              </div>

              <div className="bg-gradient-to-b from-accent-50/40 to-white p-3 dark:from-accent-900/10 dark:to-ink-950 sm:p-5">
                <div className="overflow-hidden rounded-xl border border-ink-100 dark:border-ink-800">
                  <ProjectileCanvas
                    inputs={inputs}
                    results={results}
                    elapsed={elapsed}
                    xLabel={t("labs.graph.xAxis")}
                    yLabel={t("labs.graph.yAxis")}
                    ariaLabel={t("labs.canvas.description")}
                  />
                </div>

                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink-100 dark:bg-ink-800">
                  <div
                    className="h-full rounded-full bg-accent-500 transition-[width] duration-75"
                    style={{ width: `${progress * 100}%` }}
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-500 dark:text-ink-400">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-accent-500" />
                    {t("labs.legend.traveled")}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-0.5 w-5 rounded bg-accent-200 dark:bg-accent-800" />
                    {t("labs.legend.fullPath")}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-accent-600 dark:bg-cyanaccent-300" />
                    {t("labs.legend.projectile")}
                  </span>
                  <span className="ml-auto hidden sm:inline">
                    {t("labs.canvasHint")}
                  </span>
                </div>
              </div>
            </div>

            <div className="card p-5">
              <h2 className="text-heading mb-4 text-lg font-display text-ink-900 dark:text-ink-100">
                {t("labs.graph.title")}
              </h2>
              <div className="overflow-hidden rounded-xl border border-ink-100 dark:border-ink-800">
                <TrajectoryGraph
                  inputs={inputs}
                  results={results}
                  elapsed={elapsed}
                  xLabel={t("labs.graph.xAxis")}
                  yLabel={t("labs.graph.yAxis")}
                  ariaLabel={t("labs.graph.description")}
                />
              </div>
            </div>

            <div className="card p-6">
              <div className="mb-4 flex items-center gap-2">
                <Info className="h-4 w-4 text-accent-500" aria-hidden="true" />
                <h2 className="text-heading text-lg font-display text-ink-900 dark:text-ink-100">
                  {t("labs.explanation.title")}
                </h2>
              </div>
              <p className="mb-5 text-sm text-ink-600 dark:text-ink-400">
                {t("labs.explanation.intro")}
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                {formulas.map((item) => (
                  <div
                    key={item.formula}
                    className="rounded-xl border border-accent-100 bg-accent-50/70 p-4 dark:border-accent-500/20 dark:bg-accent-900/10"
                  >
                    <p className="font-mono text-sm font-semibold text-ink-900 dark:text-ink-100">
                      {item.formula}
                    </p>
                    <p className="mt-2 text-xs text-ink-600 dark:text-ink-400">
                      {t(item.labelKey)}
                    </p>
                    <p className="mt-2 font-mono text-xs font-semibold text-accent-700 dark:text-accent-300">
                      = {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-ink-100 bg-ink-50/70 p-4 dark:border-ink-800 dark:bg-ink-800/40">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                  {t("labs.explanation.variables")}
                </h3>
                <ul className="grid gap-1.5 text-sm text-ink-600 dark:text-ink-400 sm:grid-cols-2">
                  <li>
                    <strong className="text-ink-900 dark:text-ink-100">v:</strong>{" "}
                    {t("labs.explanation.varVelocity")}
                  </li>
                  <li>
                    <strong className="text-ink-900 dark:text-ink-100">
                      ?:
                    </strong>{" "}
                    {t("labs.explanation.varAngle")}
                  </li>
                  <li>
                    <strong className="text-ink-900 dark:text-ink-100">g:</strong>{" "}
                    {t("labs.explanation.varGravity")}
                  </li>
                  <li>
                    <strong className="text-ink-900 dark:text-ink-100">T:</strong>{" "}
                    {t("labs.explanation.varFlightTime")}
                  </li>
                  <li>
                    <strong className="text-ink-900 dark:text-ink-100">H:</strong>{" "}
                    {t("labs.explanation.varMaxHeight")}
                  </li>
                  <li>
                    <strong className="text-ink-900 dark:text-ink-100">R:</strong>{" "}
                    {t("labs.explanation.varRange")}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
