import { useEffect, useMemo, useRef } from "react";
import {
  buildTicks,
  calculateProjectile,
  positionAtTime,
  type ProjectileInputs,
  type ProjectileResults,
} from "@/lib/physics";
import { useTheme } from "@/lib/theme";

interface ProjectileCanvasProps {
  inputs: ProjectileInputs;
  results: ProjectileResults;
  elapsed: number;
  xLabel: string;
  yLabel: string;
  ariaLabel: string;
}

const WIDTH = 720;
const HEIGHT = 420;
const PADDING = { top: 28, right: 28, bottom: 56, left: 68 };

const PALETTE = {
  light: {
    grid: "#e6eaf4",
    axis: "#9dabc9",
    text: "#48587f",
    fullPath: "#b8ddff",
    traveled: "#0e8bfa",
    projectile: "#0270d8",
    glow: "rgba(14, 139, 250, 0.2)",
    background: "#f4f6fb",
  },
  dark: {
    grid: "#1a2340",
    axis: "#35436a",
    text: "#9dabc9",
    fullPath: "#064c8e",
    traveled: "#38a8ff",
    projectile: "#76f2f4",
    glow: "rgba(56, 168, 255, 0.28)",
    background: "#101729",
  },
};

export default function ProjectileCanvas({
  inputs,
  results,
  elapsed,
  xLabel,
  yLabel,
  ariaLabel,
}: ProjectileCanvasProps) {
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

    const xTicks = buildTicks(Math.max(results.range, 0.001), 5);
    const yTicks = buildTicks(Math.max(results.maxHeight, 0.001), 4);
    const axisMaxX = xTicks[xTicks.length - 1] || 1;
    const axisMaxY = yTicks[yTicks.length - 1] || 1;

    const plotX = (x: number) => PADDING.left + (x / axisMaxX) * plotWidth;
    const plotY = (y: number) =>
      plotBottom - (Math.max(0, y) / axisMaxY) * plotHeight;

    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    // Plot background
    ctx.fillStyle = colors.background;
    ctx.fillRect(PADDING.left, PADDING.top, plotWidth, plotHeight);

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

    // Full trajectory
    if (points.length > 1) {
      ctx.strokeStyle = colors.fullPath;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(plotX(points[0].x), plotY(points[0].y));
      for (let index = 1; index < points.length; index += 1) {
        ctx.lineTo(plotX(points[index].x), plotY(points[index].y));
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Traveled trajectory
    const clampedElapsed = Math.min(Math.max(elapsed, 0), results.flightTime);
    const current = positionAtTime(inputs, clampedElapsed);
    const traveled = points.filter((point) => point.t <= clampedElapsed);
    if (traveled.length === 0) {
      traveled.push({ x: 0, y: 0, t: 0 });
    }
    const lastPoint = traveled[traveled.length - 1];
    if (clampedElapsed > lastPoint.t) {
      traveled.push({ x: current.x, y: current.y, t: clampedElapsed });
    }

    if (traveled.length > 1) {
      ctx.strokeStyle = colors.traveled;
      ctx.lineWidth = 2.5;
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(plotX(traveled[0].x), plotY(traveled[0].y));
      for (let index = 1; index < traveled.length; index += 1) {
        ctx.lineTo(plotX(traveled[index].x), plotY(traveled[index].y));
      }
      ctx.stroke();
    }

    // Projectile marker
    const projectileX = plotX(current.x);
    const projectileY = plotY(current.y);

    ctx.fillStyle = colors.glow;
    ctx.beginPath();
    ctx.arc(projectileX, projectileY, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = colors.projectile;
    ctx.beginPath();
    ctx.arc(projectileX, projectileY, 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = colors.background;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(projectileX, projectileY, 5.5, 0, Math.PI * 2);
    ctx.stroke();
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
