import { useEffect, useMemo, useRef } from "react";
import {
  buildTicks,
  calculateProjectile,
  positionAtTime,
  type ProjectileInputs,
  type ProjectileResults,
} from "@/lib/physics";
import { useTheme } from "@/lib/theme";

interface TrajectoryGraphProps {
  inputs: ProjectileInputs;
  results: ProjectileResults;
  elapsed: number;
  xLabel: string;
  yLabel: string;
  ariaLabel: string;
}

const WIDTH = 720;
const HEIGHT = 320;
const PADDING = { top: 28, right: 28, bottom: 52, left: 68 };

const PALETTE = {
  light: {
    grid: "#e6eaf4",
    axis: "#9dabc9",
    text: "#48587f",
    line: "#0e8bfa",
    fillTop: "rgba(14, 139, 250, 0.16)",
    fillBottom: "rgba(14, 139, 250, 0.01)",
    marker: "#0270d8",
    guide: "#b8ddff",
  },
  dark: {
    grid: "#1a2340",
    axis: "#35436a",
    text: "#9dabc9",
    line: "#38a8ff",
    fillTop: "rgba(56, 168, 255, 0.2)",
    fillBottom: "rgba(56, 168, 255, 0.01)",
    marker: "#76f2f4",
    guide: "#064c8e",
  },
};

export default function TrajectoryGraph({
  inputs,
  results,
  elapsed,
  xLabel,
  yLabel,
  ariaLabel,
}: TrajectoryGraphProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const points = useMemo(() => calculateProjectile(inputs).points, [inputs]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(WIDTH * dpr);
    canvas.height = Math.round(HEIGHT * dpr);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = PALETTE[theme];
    const plotWidth = WIDTH - PADDING.left - PADDING.right;
    const plotHeight = HEIGHT - PADDING.top - PADDING.bottom;
    const plotBottom = PADDING.top + plotHeight;

    const xTicks = buildTicks(Math.max(results.range, 0.001), 6);
    const yTicks = buildTicks(Math.max(results.maxHeight, 0.001), 4);
    const axisMaxX = xTicks[xTicks.length - 1] || 1;
    const axisMaxY = yTicks[yTicks.length - 1] || 1;

    const plotX = (x: number) => PADDING.left + (x / axisMaxX) * plotWidth;
    const plotY = (y: number) =>
      plotBottom - (Math.max(0, y) / axisMaxY) * plotHeight;

    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    // Grid
    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 1;
    ctx.font = "12px Inter, system-ui, sans-serif";
    ctx.fillStyle = colors.text;

    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (const tick of xTicks) {
      const x = plotX(tick);
      ctx.beginPath();
      ctx.moveTo(x, PADDING.top);
      ctx.lineTo(x, plotBottom);
      ctx.stroke();
      ctx.fillText(String(tick), x, plotBottom + 8);
    }

    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (const tick of yTicks) {
      const y = plotY(tick);
      ctx.beginPath();
      ctx.moveTo(PADDING.left, y);
      ctx.lineTo(PADDING.left + plotWidth, y);
      ctx.stroke();
      ctx.fillText(String(tick), PADDING.left - 10, y);
    }

    // Axes
    ctx.strokeStyle = colors.axis;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(PADDING.left, PADDING.top);
    ctx.lineTo(PADDING.left, plotBottom);
    ctx.lineTo(PADDING.left + plotWidth, plotBottom);
    ctx.stroke();

    // Filled area under the curve
    if (points.length > 1) {
      const gradient = ctx.createLinearGradient(0, PADDING.top, 0, plotBottom);
      gradient.addColorStop(0, colors.fillTop);
      gradient.addColorStop(1, colors.fillBottom);

      ctx.beginPath();
      ctx.moveTo(plotX(points[0].x), plotBottom);
      for (const point of points) {
        ctx.lineTo(plotX(point.x), plotY(point.y));
      }
      ctx.lineTo(plotX(points[points.length - 1].x), plotBottom);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();

      // Curve
      ctx.beginPath();
      ctx.moveTo(plotX(points[0].x), plotY(points[0].y));
      for (let index = 1; index < points.length; index += 1) {
        ctx.lineTo(plotX(points[index].x), plotY(points[index].y));
      }
      ctx.strokeStyle = colors.line;
      ctx.lineWidth = 2.5;
      ctx.lineJoin = "round";
      ctx.stroke();
    }

    // Peak guide and labels
    const peak = points.reduce(
      (best, point) => (point.y > best.y ? point : best),
      points[0] ?? { x: 0, y: 0, t: 0 },
    );
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = colors.guide;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(PADDING.left, plotY(peak.y));
    ctx.lineTo(plotX(peak.x), plotY(peak.y));
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = colors.text;
    ctx.font = "600 11px Inter, system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText(
      `H = ${results.maxHeight.toFixed(1)} m`,
      Math.min(plotX(peak.x) + 6, PADDING.left + plotWidth - 72),
      Math.max(plotY(peak.y) - 5, PADDING.top + 12),
    );

    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillText(
      `R = ${results.range.toFixed(1)} m`,
      Math.min(plotX(results.range), PADDING.left + plotWidth),
      Math.max(plotY(0) - 18, PADDING.top),
    );

    // Current position marker
    const clampedElapsed = Math.min(Math.max(elapsed, 0), results.flightTime);
    const current = positionAtTime(inputs, clampedElapsed);
    ctx.fillStyle = colors.marker;
    ctx.beginPath();
    ctx.arc(plotX(current.x), plotY(current.y), 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Axis labels
    ctx.fillStyle = colors.text;
    ctx.font = "600 12px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(`${xLabel} (m)`, PADDING.left + plotWidth / 2, HEIGHT - 8);

    ctx.save();
    ctx.translate(16, PADDING.top + plotHeight / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textBaseline = "top";
    ctx.fillText(`${yLabel} (m)`, 0, 0);
    ctx.restore();
  }, [elapsed, inputs, points, results, theme, xLabel, yLabel]);

  return (
    <canvas
      ref={canvasRef}
      width={WIDTH}
      height={HEIGHT}
      className="block h-auto w-full"
      role="img"
      aria-label={ariaLabel}
    >
      {ariaLabel}
    </canvas>
  );
}
