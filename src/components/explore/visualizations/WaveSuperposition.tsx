import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { RotateCcw } from "lucide-react";
import {
  DEFAULT_WAVE_A,
  DEFAULT_WAVE_B,
  interferenceKind,
  superpositionValue,
  waveValue,
  type InterferenceKind,
  type WaveSettings,
} from "@/lib/explore";
import { useI18n } from "@/lib/i18n";
import ControlPanel from "@/components/shared/ControlPanel";
import Tag, { type TagVariant } from "@/components/shared/Tag";
import RangeControl from "../RangeControl";

const WIDTH = 640;
const HEIGHT = 500;
const PADDING = { top: 18, right: 24, bottom: 18, left: 58 };
const PANEL_GAP = 14;
const PANEL_HEIGHT =
  (HEIGHT - PADDING.top - PADDING.bottom - PANEL_GAP * 2) / 3;
const SAMPLES = 240;
const X_MIN = 0;
const X_MAX = 4 * Math.PI;

const INTERFERENCE_VARIANTS: Record<InterferenceKind, TagVariant> = {
  constructive: "cyan",
  destructive: "warning",
  partial: "neutral",
};

export default function WaveSuperposition() {
  const { t } = useI18n();
  const [waveA, setWaveA] = useState<WaveSettings>(DEFAULT_WAVE_A);
  const [waveB, setWaveB] = useState<WaveSettings>(DEFAULT_WAVE_B);

  const samples = useMemo(() => {
    return Array.from({ length: SAMPLES + 1 }, (_, index) => {
      const x = X_MIN + (index / SAMPLES) * (X_MAX - X_MIN);
      return {
        x,
        a: waveValue(x, waveA),
        b: waveValue(x, waveB),
        sum: superpositionValue(x, waveA, waveB),
      };
    });
  }, [waveA, waveB]);

  const scaleMax = useMemo(() => {
    const largestSum = samples.reduce(
      (largest, point) => Math.max(largest, Math.abs(point.sum)),
      0,
    );
    return Math.max(0.5, waveA.amplitude, waveB.amplitude, largestSum);
  }, [samples, waveA.amplitude, waveB.amplitude]);

  const kind = interferenceKind(waveA, waveB);

  const plotX = (x: number) =>
    PADDING.left + ((x - X_MIN) / (X_MAX - X_MIN)) * (WIDTH - PADDING.left - PADDING.right);

  const panelTop = (index: number) =>
    PADDING.top + index * (PANEL_HEIGHT + PANEL_GAP);

  const plotY = (value: number, index: number) => {
    const center = panelTop(index) + PANEL_HEIGHT / 2;
    const halfHeight = PANEL_HEIGHT / 2 - 10;
    return center - (value / scaleMax) * halfHeight;
  };

  const pathFor = (key: "a" | "b" | "sum", index: number) =>
    samples
      .map(
        (point, pointIndex) =>
          `${pointIndex === 0 ? "M" : "L"} ${plotX(point.x).toFixed(2)} ${plotY(
            point[key],
            index,
          ).toFixed(2)}`,
      )
      .join(" ");

  const panels: {
    key: "a" | "b" | "sum";
    label: string;
    className: string;
  }[] = [
    {
      key: "a",
      label: t("explore.wave.waveA"),
      className: "stroke-accent-500",
    },
    {
      key: "b",
      label: t("explore.wave.waveB"),
      className: "stroke-cyanaccent-500",
    },
    {
      key: "sum",
      label: t("explore.wave.sum"),
      className: "stroke-ink-700 dark:stroke-ink-200",
    },
  ];

  const updateWave = (
    setter: Dispatch<SetStateAction<WaveSettings>>,
    key: keyof WaveSettings,
    value: number,
  ) => {
    setter((previous) => ({ ...previous, [key]: value }));
  };

  const reset = () => {
    setWaveA(DEFAULT_WAVE_A);
    setWaveB(DEFAULT_WAVE_B);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-3">
        <div className="card overflow-hidden p-2 sm:p-4">
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="h-auto w-full"
            role="img"
            aria-label={t("explore.wave.diagramLabel")}
          >
            {panels.map((panel, index) => {
              const center = panelTop(index) + PANEL_HEIGHT / 2;
              return (
                <g key={panel.key}>
                  <rect
                    x={PADDING.left}
                    y={panelTop(index)}
                    width={WIDTH - PADDING.left - PADDING.right}
                    height={PANEL_HEIGHT}
                    rx="6"
                    className="fill-ink-50 dark:fill-ink-900"
                  />
                  <line
                    x1={PADDING.left}
                    y1={center}
                    x2={WIDTH - PADDING.right}
                    y2={center}
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    className="stroke-ink-300 dark:stroke-ink-700"
                  />
                  <text
                    x={PADDING.left + 8}
                    y={panelTop(index) + 18}
                    fontSize="12"
                    fontWeight="700"
                    className="fill-ink-600 dark:fill-ink-300"
                  >
                    {panel.label}
                  </text>
                  <path
                    d={pathFor(panel.key, index)}
                    fill="none"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={panel.className}
                  />
                </g>
              );
            })}

            <text
              x={PADDING.left}
              y={HEIGHT - 2}
              fontSize="11"
              className="fill-ink-500 dark:fill-ink-400"
            >
              0
            </text>
            <text
              x={WIDTH - PADDING.right}
              y={HEIGHT - 2}
              textAnchor="end"
              fontSize="11"
              className="fill-ink-500 dark:fill-ink-400"
            >
              4π
            </text>
          </svg>
        </div>

        <div className="card p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-ink-500 dark:text-ink-400">
              {t("explore.wave.interference")}:
            </span>
            <Tag variant={INTERFERENCE_VARIANTS[kind]}>
              {t(`explore.wave.${kind}`)}
            </Tag>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-ink-500 dark:text-ink-400">
            {t("explore.wave.note")}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <ControlPanel title={t("explore.wave.waveA")}>
          <RangeControl
            label={t("explore.wave.amplitude")}
            value={waveA.amplitude}
            min={0}
            max={2}
            step={0.1}
            onChange={(value) => updateWave(setWaveA, "amplitude", value)}
            formatValue={(value) => value.toFixed(1)}
          />
          <RangeControl
            label={t("explore.wave.wavelength")}
            value={waveA.wavelength}
            min={1}
            max={12.6}
            step={0.1}
            onChange={(value) => updateWave(setWaveA, "wavelength", value)}
            formatValue={(value) => value.toFixed(1)}
          />
          <RangeControl
            label={t("explore.wave.phase")}
            value={waveA.phase}
            min={-Math.PI}
            max={Math.PI}
            step={Math.PI / 12}
            onChange={(value) => updateWave(setWaveA, "phase", value)}
            formatValue={(value) => value.toFixed(2)}
          />
        </ControlPanel>

        <ControlPanel title={t("explore.wave.waveB")}>
          <RangeControl
            label={t("explore.wave.amplitude")}
            value={waveB.amplitude}
            min={0}
            max={2}
            step={0.1}
            onChange={(value) => updateWave(setWaveB, "amplitude", value)}
            formatValue={(value) => value.toFixed(1)}
          />
          <RangeControl
            label={t("explore.wave.wavelength")}
            value={waveB.wavelength}
            min={1}
            max={12.6}
            step={0.1}
            onChange={(value) => updateWave(setWaveB, "wavelength", value)}
            formatValue={(value) => value.toFixed(1)}
          />
          <RangeControl
            label={t("explore.wave.phase")}
            value={waveB.phase}
            min={-Math.PI}
            max={Math.PI}
            step={Math.PI / 12}
            onChange={(value) => updateWave(setWaveB, "phase", value)}
            formatValue={(value) => value.toFixed(2)}
          />
        </ControlPanel>

        <button type="button" onClick={reset} className="btn-secondary w-full">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          {t("explore.wave.reset")}
        </button>
      </div>
    </div>
  );
}
