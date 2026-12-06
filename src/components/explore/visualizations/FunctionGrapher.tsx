import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  DEFAULT_FUNCTION_PARAMS,
  FUNCTION_DOMAIN,
  evaluateFunction,
  formatFunctionEquation,
  formatPi,
  type FunctionKind,
  type FunctionParams,
} from "@/lib/explore";
import { useI18n } from "@/lib/i18n";
import ControlPanel from "@/components/shared/ControlPanel";
import RangeControl from "../RangeControl";

const WIDTH = 640;
const HEIGHT = 420;
const PADDING = { top: 24, right: 24, bottom: 48, left: 60 };
const PLOT_WIDTH = WIDTH - PADDING.left - PADDING.right;
const PLOT_HEIGHT = HEIGHT - PADDING.top - PADDING.bottom;
const PLOT_BOTTOM = PADDING.top + PLOT_HEIGHT;
const SAMPLES = 240;

const FUNCTION_KEYS: FunctionKind[] = ["sin", "cos", "quadratic"];

function linearTicks(min: number, max: number, count: number): number[] {
  const step = (max - min) / count;
  return Array.from({ length: count + 1 }, (_, index) => min + step * index);
}

function formatTick(value: number): string {
  if (Math.abs(value) < 1e-9) return "0";
  const rounded = Math.round(value * 10) / 10;
  return String(rounded);
}

export default function FunctionGrapher() {
  const { t } = useI18n();
  const [kind, setKind] = useState<FunctionKind>("sin");
  const [params, setParams] = useState<FunctionParams>(DEFAULT_FUNCTION_PARAMS);

  const [xMin, xMax] = FUNCTION_DOMAIN[kind];
  const equation = formatFunctionEquation(kind, params);

  const samples = useMemo(() => {
    return Array.from({ length: SAMPLES + 1 }, (_, index) => {
      const x = xMin + (index / SAMPLES) * (xMax - xMin);
      return { x, y: evaluateFunction(kind, x, params) };
    });
  }, [kind, params, xMax, xMin]);

  const { yMin, yMax } = useMemo(() => {
    const values = samples.map((point) => point.y);
    let low = Math.min(0, ...values);
    let high = Math.max(0, ...values);

    if (!Number.isFinite(low) || !Number.isFinite(high) || high - low < 1e-6) {
      low -= 1;
      high += 1;
    }

    const padding = (high - low) * 0.12;
    return { yMin: low - padding, yMax: high + padding };
  }, [samples]);

  const plotX = (x: number) =>
    PADDING.left + ((x - xMin) / (xMax - xMin)) * PLOT_WIDTH;
  const plotY = (y: number) =>
    PLOT_BOTTOM - ((y - yMin) / (yMax - yMin)) * PLOT_HEIGHT;

  const xTicks =
    kind === "quadratic"
      ? linearTicks(xMin, xMax, 4)
      : [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2].map(
          (value) => value * Math.PI,
        );
  const yTicks = linearTicks(yMin, yMax, 4);

  const path = samples
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${plotX(point.x).toFixed(2)} ${plotY(
          point.y,
        ).toFixed(2)}`,
    )
    .join(" ");

  const axisY = yMin <= 0 && yMax >= 0 ? plotY(0) : PLOT_BOTTOM;
  const axisX = xMin <= 0 && xMax >= 0 ? plotX(0) : PADDING.left;

  const updateParam = (key: keyof FunctionParams, value: number) => {
    setParams((previous) => ({ ...previous, [key]: value }));
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-3">
        <div className="card overflow-hidden p-2 sm:p-4">
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="h-auto w-full"
            role="img"
            aria-label={`${t("explore.graph.diagramLabel")}: ${equation}`}
          >
            <rect
              x={PADDING.left}
              y={PADDING.top}
              width={PLOT_WIDTH}
              height={PLOT_HEIGHT}
              className="fill-ink-50 dark:fill-ink-900"
            />

            {xTicks.map((tick) => {
              const x = plotX(tick);
              return (
                <g key={`x-${tick}`}>
                  <line
                    x1={x}
                    y1={PADDING.top}
                    x2={x}
                    y2={PLOT_BOTTOM}
                    strokeWidth="1"
                    className="stroke-ink-200 dark:stroke-ink-700"
                  />
                  <text
                    x={x}
                    y={PLOT_BOTTOM + 18}
                    textAnchor="middle"
                    fontSize="11"
                    className="fill-ink-500 dark:fill-ink-400"
                  >
                    {kind === "quadratic" ? formatTick(tick) : formatPi(tick)}
                  </text>
                </g>
              );
            })}

            {yTicks.map((tick) => {
              const y = plotY(tick);
              return (
                <g key={`y-${tick}`}>
                  <line
                    x1={PADDING.left}
                    y1={y}
                    x2={PADDING.left + PLOT_WIDTH}
                    y2={y}
                    strokeWidth="1"
                    className="stroke-ink-200 dark:stroke-ink-700"
                  />
                  <text
                    x={PADDING.left - 10}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="11"
                    className="fill-ink-500 dark:fill-ink-400"
                  >
                    {formatTick(tick)}
                  </text>
                </g>
              );
            })}

            <line
              x1={PADDING.left}
              y1={axisY}
              x2={PADDING.left + PLOT_WIDTH}
              y2={axisY}
              strokeWidth="1.5"
              className="stroke-ink-400 dark:stroke-ink-500"
            />
            <line
              x1={axisX}
              y1={PADDING.top}
              x2={axisX}
              y2={PLOT_BOTTOM}
              strokeWidth="1.5"
              className="stroke-ink-400 dark:stroke-ink-500"
            />

            <path
              d={path}
              fill="none"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="stroke-accent-500"
            />

            <text
              x={PADDING.left + PLOT_WIDTH / 2}
              y={HEIGHT - 10}
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              className="fill-ink-600 dark:fill-ink-300"
            >
              x
            </text>
            <text
              x={16}
              y={PADDING.top + PLOT_HEIGHT / 2}
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              transform={`rotate(-90 16 ${PADDING.top + PLOT_HEIGHT / 2})`}
              className="fill-ink-600 dark:fill-ink-300"
            >
              y
            </text>
          </svg>
        </div>

        <div className="card p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
            {t("explore.graph.equation")}
          </p>
          <p className="mt-1 overflow-x-auto font-mono text-base font-semibold text-accent-600 dark:text-accent-400">
            {equation}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <ControlPanel title={t("explore.graph.function")}>
          <div
            role="group"
            aria-label={t("explore.graph.function")}
            className="grid grid-cols-3 gap-2"
          >
            {FUNCTION_KEYS.map((key) => {
              const active = key === kind;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setKind(key)}
                  className={`rounded-lg border px-2 py-2 text-xs font-semibold capitalize transition-colors ${
                    active
                      ? "border-accent-200 bg-accent-50 text-accent-700 dark:border-accent-500/30 dark:bg-accent-900/30 dark:text-accent-300"
                      : "border-ink-200 bg-white text-ink-600 hover:border-accent-400 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:border-accent-400"
                  }`}
                >
                  {t(`explore.graph.${key}`)}
                </button>
              );
            })}
          </div>

          {kind === "quadratic" ? (
            <>
              <RangeControl
                label={t("explore.graph.a")}
                value={params.a}
                min={-2}
                max={2}
                step={0.1}
                onChange={(value) => updateParam("a", value)}
                formatValue={(value) => value.toFixed(1)}
              />
              <RangeControl
                label={t("explore.graph.b")}
                value={params.b}
                min={-5}
                max={5}
                step={0.1}
                onChange={(value) => updateParam("b", value)}
                formatValue={(value) => value.toFixed(1)}
              />
              <RangeControl
                label={t("explore.graph.c")}
                value={params.c}
                min={-5}
                max={5}
                step={0.1}
                onChange={(value) => updateParam("c", value)}
                formatValue={(value) => value.toFixed(1)}
              />
            </>
          ) : (
            <>
              <RangeControl
                label={t("explore.graph.amplitude")}
                value={params.amplitude}
                min={0.1}
                max={5}
                step={0.1}
                onChange={(value) => updateParam("amplitude", value)}
                formatValue={(value) => value.toFixed(1)}
              />
              <RangeControl
                label={t("explore.graph.frequency")}
                value={params.frequency}
                min={0.1}
                max={5}
                step={0.1}
                onChange={(value) => updateParam("frequency", value)}
                formatValue={(value) => value.toFixed(1)}
              />
              <RangeControl
                label={t("explore.graph.phase")}
                value={params.phase}
                min={-Math.PI}
                max={Math.PI}
                step={Math.PI / 12}
                onChange={(value) => updateParam("phase", value)}
                formatValue={(value) => formatPi(value)}
              />
            </>
          )}

          <button
            type="button"
            onClick={() => setParams(DEFAULT_FUNCTION_PARAMS)}
            className="btn-secondary w-full"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {t("explore.graph.reset")}
          </button>
        </ControlPanel>
      </div>
    </div>
  );
}
