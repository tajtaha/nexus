export type ProjectileField = "velocity" | "angle" | "gravity";

export type ProjectileInputs = {
  velocity: number; // m/s
  angle: number; // degrees
  gravity: number; // m/s^2
};

export interface ProjectileResults {
  flightTime: number; // seconds
  maxHeight: number; // meters
  range: number; // meters
}

export interface TrajectoryPoint {
  x: number; // meters
  y: number; // meters
  t: number; // seconds
}

export type ProjectileInputError = "invalid" | "range" | null;

export const DEFAULT_INPUTS: ProjectileInputs = {
  velocity: 40,
  angle: 45,
  gravity: 9.81,
};

export const INPUT_LIMITS: Record<
  ProjectileField,
  { min: number; max: number; step: number; unit: string }
> = {
  velocity: { min: 1, max: 100, step: 1, unit: "m/s" },
  angle: { min: 1, max: 90, step: 1, unit: "\u00b0" },
  gravity: { min: 0.5, max: 30, step: 0.01, unit: "m/s\u00b2" },
};

export const GRAVITY_PRESETS: {
  id: string;
  label: string;
  value: number;
}[] = [
  { id: "earth", label: "Earth", value: 9.81 },
  { id: "moon", label: "Moon", value: 1.62 },
  { id: "mars", label: "Mars", value: 3.71 },
];

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function validateProjectileInput(
  field: ProjectileField,
  value: number,
): ProjectileInputError {
  if (!Number.isFinite(value)) return "invalid";
  const limits = INPUT_LIMITS[field];
  if (value < limits.min || value > limits.max) return "range";
  return null;
}

/**
 * Projectile motion with no air resistance, launched from ground level.
 *
 * T = 2 * v * sin(theta) / g
 * H = (v * sin(theta))^2 / (2 * g)
 * R = v^2 * sin(2 * theta) / g
 */
export function calculateProjectile(inputs: ProjectileInputs): {
  points: TrajectoryPoint[];
  results: ProjectileResults;
} {
  const { velocity, angle, gravity } = inputs;
  const theta = (angle * Math.PI) / 180;
  const vx = velocity * Math.cos(theta);
  const vy = velocity * Math.sin(theta);

  const flightTime = (2 * velocity * Math.sin(theta)) / gravity;
  const maxHeight = vy ** 2 / (2 * gravity);
  const range = (velocity ** 2 * Math.sin(2 * theta)) / gravity;

  const points: TrajectoryPoint[] = [];
  const steps = 200;
  for (let i = 0; i <= steps; i += 1) {
    const t = (flightTime / steps) * i;
    const x = vx * t;
    const y = vy * t - 0.5 * gravity * t * t;
    points.push({ x, y, t });
  }

  return {
    points,
    results: {
      flightTime,
      maxHeight,
      range,
    },
  };
}

/** Position of the projectile at a given instant, in meters. */
export function positionAtTime(
  inputs: ProjectileInputs,
  t: number,
): { x: number; y: number } {
  const { velocity, angle, gravity } = inputs;
  const theta = (angle * Math.PI) / 180;
  const vx = velocity * Math.cos(theta);
  const vy = velocity * Math.sin(theta);
  const safeT = Math.max(0, t);
  const x = vx * safeT;
  const y = Math.max(0, vy * safeT - 0.5 * gravity * safeT * safeT);
  return { x, y };
}

/**
 * Produces human-friendly tick marks for a chart axis. The last tick is
 * guaranteed to be at or above the supplied maximum value.
 */
export function buildTicks(maxValue: number, targetCount = 5): number[] {
  if (!Number.isFinite(maxValue) || maxValue <= 0) return [0];

  const roughStep = maxValue / Math.max(1, targetCount);
  const magnitude = 10 ** Math.floor(Math.log10(roughStep));
  const normalized = roughStep / magnitude;
  const niceStep =
    (normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10) *
    magnitude;

  const ticks: number[] = [];
  for (let value = 0; value <= maxValue + niceStep * 1e-9; value += niceStep) {
    ticks.push(Number(value.toFixed(10)));
  }
  if (ticks[ticks.length - 1] < maxValue) {
    ticks.push(Number((ticks[ticks.length - 1] + niceStep).toFixed(10)));
  }
  return ticks;
}

export function formatNumber(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return "\u2014";
  return value.toFixed(decimals);
}
