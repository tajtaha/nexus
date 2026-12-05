import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Info } from "lucide-react";
import {
  calculateProjectile,
  DEFAULT_INPUTS,
  GRAVITY_PRESETS,
  INPUT_LIMITS,
  type ProjectileInputs,
} from "@/lib/physics";
import { useI18n } from "@/lib/i18n";

const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 350;

export default function ProjectileMotionPage() {
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  const [inputs, setInputs] = useState<ProjectileInputs>(DEFAULT_INPUTS);
  const [isPlaying, setIsPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [results, setResults] = useState<{
    flightTime: number;
    maxHeight: number;
    range: number;
  }>({ flightTime: 0, maxHeight: 0, range: 0 });
  const [points, setPoints] = useState<{ x: number; y: number; t: number }[]>([]);

  useEffect(() => {
    const { points: trajectoryPoints, results: calcResults } = calculateProjectile(
      inputs
    );
    setPoints(trajectoryPoints);
    setResults(calcResults);
    if (!isPlaying) setTime(0);
  }, [inputs, isPlaying]);

  const start = useCallback(() => setIsPlaying(true), []);
  const pause = useCallback(() => setIsPlaying(false), []);
  const reset = useCallback(() => {
    setIsPlaying(false);
    setTime(0);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const startTime = Date.now();
    animRef.current = requestAnimationFrame(function frame() {
      const elapsed = (Date.now() - startTime) / 1000;
      const newTime = Math.min(elapsed, results.flightTime);
      setTime(newTime);
      if (newTime < results.flightTime) {
        animRef.current = requestAnimationFrame(frame);
      } else {
        setIsPlaying(false);
      }
    });
    return () => cancelAnimationFrame(animRef.current);
  }, [isPlaying, results.flightTime]);

  const currentPos = useMemo(() => {
    if (points.length === 0) return { x: 0, y: 0 };
    const idx = Math.min(
      Math.floor((time / results.flightTime) * (points.length - 1)),
      points.length - 1
    );
    return points[idx];
  }, [time, points, results.flightTime]);

  const handleInputChange = useCallback(
    (field: keyof ProjectileInputs, value: string) => {
      const num = parseFloat(value);
      const limits = INPUT_LIMITS[field];
      if (isNaN(num) || num < limits.min || num > limits.max) return;
      setInputs((prev) => ({ ...prev, [field]: num }));
    },
    []
  );

  const setGravityPreset = useCallback((value: number) => {
    setInputs((prev) => ({ ...prev, gravity: value }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.strokeStyle = "#48587f";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(40, CANVAS_HEIGHT - 40);
    ctx.lineTo(CANVAS_WIDTH - 20, CANVAS_HEIGHT - 40);
    ctx.moveTo(40, CANVAS_HEIGHT - 40);
    ctx.lineTo(40, 30);
    ctx.stroke();
    ctx.fillStyle = "#48587f";
    ctx.font = "11px Inter";
    ctx.fillText("Distance (m)", CANVAS_WIDTH - 90, CANVAS_HEIGHT - 15);
    ctx.fillText("Height (m)", 8, 40);
    if (points.length > 1) {
      const maxRange = results.range || 1;
      const maxHeight = Math.max(results.maxHeight, 1);
      const plotX = (x: number) => 40 + (x / maxRange) * (CANVAS_WIDTH - 60);
      const plotY = (y: number) => CANVAS_HEIGHT - 40 - (y / maxHeight) * (CANVAS_HEIGHT - 70);
      ctx.strokeStyle = "#0e8bfa";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(plotX(points[0].x), plotY(points[0].y));
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(plotX(points[i].x), plotY(points[i].y));
      }
      ctx.stroke();
    }
    if (points.length > 0) {
      const maxRange = results.range || 1;
      const maxHeight = Math.max(results.maxHeight, 1);
      const plotX = (x: number) => 40 + (x / maxRange) * (CANVAS_WIDTH - 60);
      const plotY = (y: number) => CANVAS_HEIGHT - 40 - (y / maxHeight) * (CANVAS_HEIGHT - 70);
      ctx.fillStyle = "#0e8bfa";
      ctx.beginPath();
      ctx.arc(plotX(currentPos.x), plotY(currentPos.y), 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [points, results, currentPos]);

  return (
    <section className="py-10 lg:py-16" id="main-content">
      <div className="container-nexus">
        <nav className="mb-6 text-xs text-ink-400 dark:text-ink-500" aria-label="Breadcrumb">
          <Link to="/labs" className="text-accent-600 dark:text-accent-400 hover:underline">
            {t("nav.labs")}
          </Link>
          <span className="mx-1" aria-hidden="true">
            /
          </span>
          <span aria-current="page" className="text-ink-900 dark:text-ink-100">
            {t("labs.projectile.title")}
          </span>
        </nav>
        <header className="mb-10">
          <h1 className="text-heading text-3xl lg:text-4xl font-display text-ink-900 dark:text-ink-100 mb-3">
            {t("labs.projectile.title")}
          </h1>
          <p className="text-lg text-ink-500 dark:text-ink-400 max-w-xl">
            {t("labs.projectile.desc")}
          </p>
        </header>
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-6">
            <div className="card p-5">
              <h2 className="text-heading text-lg font-display text-ink-900 dark:text-ink-100 mb-4">
                {t("labs.controls")}
              </h2>
              <div className="space-y-5">
                {[
                  {
                    field: "velocity",
                    label: "labs.input.velocity",
                    unit: "m/s",
                    ...INPUT_LIMITS.velocity,
                  },
                  {
                    field: "angle",
                    label: "labs.input.angle",
                    unit: "Â°",
                    ...INPUT_LIMITS.angle,
                  },
                  {
                    field: "gravity",
                    label: "labs.input.gravity",
                    unit: "m/sÂ²",
                    ...INPUT_LIMITS.gravity,
                  },
                ].map(({ field, label, unit, min, max, step }) => (
                  <div key={field} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <label
                        htmlFor={`input-${field}`}
                        className="text-ink-600 dark:text-ink-400"
                      >
                        {t(label)}
                      </label>
                      <span className="text-ink-400 dark:text-ink-500">
                        {(inputs as Record<string, number>)[field].toFixed(1)}{unit}
                      </span>
                    </div>
                    <input
                      id={`input-${field}`}
                      type="range"
                      min={min}
                      max={max}
                      step={step}
                      value={(inputs as Record<string, number>)[field]}
                      onChange={(e) => handleInputChange(field as keyof ProjectileInputs, e.target.value)}
                      className="w-full h-2 bg-ink-100 rounded-lg appearance-none cursor-pointer accent-accent-500 dark:bg-ink-700 dark:accent-accent-400"
                      aria-label={t(label)}
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={(inputs as Record<string, number>)[field].toFixed(1)}
                        onChange={(e) => handleInputChange(field as keyof ProjectileInputs, e.target.value)}
                        className="w-16 rounded border border-ink-200 bg-white px-2 py-1.5 text-sm text-ink-900 focus-visible:ring-2 focus-visible:ring-accent-500 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-100"
                        aria-label={t(label)}
                      />
                      <span className="text-xs text-ink-400 dark:text-ink-500">{unit}</span>
                    </div>
                  </div>
                ))}
                <div className="pt-3 border-t border-ink-100 dark:border-ink-800">
                  <p className="text-xs text-ink-500 dark:text-ink-400 mb-2">
                    {t("labs.gravityPreset")}
                  </p>
                  <div className="flex gap-2">
                    {GRAVITY_PRESETS.map((p) => (
                      <button
                        key={p.label}
                        onClick={() => setGravityPreset(p.value)}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors ${
                          inputs.gravity === p.value
                            ? "bg-accent-50 border-accent-200 text-accent-700 dark:bg-accent-900/30 dark:border-accent-500/30 dark:text-accent-300"
                            : "border-ink-200 bg-white text-ink-600 hover:bg-accent-50 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:bg-accent-900/20"
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={start} className="flex-1 btn-primary">
                  {isPlaying ? t("labs.pause") : t("labs.launch")}
                </button>
                <button onClick={pause} className="flex-1 btn-secondary">
                  {t("labs.pause")}
                </button>
                <button onClick={reset} className="flex-1 btn-secondary">
                  {t("labs.reset")}
                </button>
              </div>
            </div>
            <div className="card p-5">
              <h2 className="text-heading text-lg font-display text-ink-900 dark:text-ink-100 mb-4">
                {t("labs.results")}
              </h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-ink-500 dark:text-ink-400">
                    {t("labs.result.flightTime")}
                  </span>
                  <span className="font-mono text-ink-900 dark:text-ink-100">
                    {results.flightTime.toFixed(2)} s
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-500 dark:text-ink-400">
                    {t("labs.result.maxHeight")}
                  </span>
                  <span className="font-mono text-ink-900 dark:text-ink-100">
                    {results.maxHeight.toFixed(2)} m
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-500 dark:text-ink-400">
                    {t("labs.result.range")}
                  </span>
                  <span className="font-mono text-ink-900 dark:text-ink-100">
                    {results.range.toFixed(2)} m
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-8 space-y-6">
            <div className="card p-5">
              <div className="relative w-full aspect-video bg-ink-50 dark:bg-ink-800 rounded-xl overflow-hidden">
                <canvas
                  ref={canvasRef}
                  width={CANVAS_WIDTH}
                  height={CANVAS_HEIGHT}
                  className="absolute inset-0 w-full h-full block"
                  aria-label="Projectile trajectory"
                />
              </div>
              <p className="mt-2 text-xs text-ink-400 dark:text-ink-500 text-center">
                {t("labs.canvasHint")}
              </p>
            </div>
            <div className="card p-5">
              <h2 className="text-heading text-lg font-display text-ink-900 dark:text-ink-100 mb-4">
                {t("labs.graph.title")}
              </h2>
              <div className="relative w-full h-64 bg-white dark:bg-ink-900 rounded-lg border border-ink-100 dark:border-ink-800 overflow-hidden">
                <canvas
                  id="trajectory-graph"
                  width={600}
                  height={300}
                  className="absolute inset-0 w-full h-full block"
                  aria-label="Trajectory graph"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-12">
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-4">
                <Info className="w-4 h-4 text-accent-500" aria-hidden="true" />
                <h2 className="text-heading text-lg font-display text-ink-900 dark:text-ink-100">
                  {t("labs.explanation.title")}
                </h2>
              </div>
              <p className="text-sm text-ink-600 dark:text-ink-400 mb-4">
                {t("labs.explanation.intro")}
              </p>
              <div className="space-y-3 text-sm text-ink-600 dark:text-ink-300">
                <p>
                  <span className="font-semibold text-ink-900 dark:text-ink-100">
                    T = 2Â·vÂ·sin(Î¸) / g
                  </span>{" "}
                  {t("labs.explanation.flightTime")}
                </p>
                <p>
                  <span className="font-semibold text-ink-900 dark:text-ink-100">
                    H = (vÂ·sin(Î¸))Â² / (2g)
                  </span>{" "}
                  {t("labs.explanation.maxHeight")}
                </p>
                <p>
                  <span className="font-semibold text-ink-900 dark:text-ink-100">
                    R = vÂ²Â·sin(2Î¸) / g
                  </span>{" "}
                  {t("labs.explanation.range")}
                </p>
              </div>
              <div className="mt-4 p-4 rounded-lg border border-accent-100 bg-accent-50 dark:border-accent-500/20 dark:bg-accent-900/10">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-accent-700 dark:text-accent-300 mb-2">
                  {t("labs.explanation.variables")}
                </h3>
                <ul className="text-sm text-ink-600 dark:text-ink-400 space-y-1 list-disc pl-5">
                  <li>
                    <strong>v:</strong> {t("labs.explanation.varVelocity")}
                  </li>
                  <li>
                    <strong>Î¸:</strong> {t("labs.explanation.varAngle")}
                  </li>
                  <li>
                    <strong>g:</strong> {t("labs.explanation.varGravity")}
                  </li>
                  <li>
                    <strong>T:</strong> {t("labs.explanation.varFlightTime")}
                  </li>
                  <li>
                    <strong>H:</strong> {t("labs.explanation.varMaxHeight")}
                  </li>
                  <li>
                    <strong>R:</strong> {t("labs.explanation.varRange")}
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
