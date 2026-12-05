export type ProjectileInputs = {
  velocity: number; // m/s
  angle: number; // degrees
  gravity: number; // m/s^2
};

export const DEFAULT_INPUTS: ProjectileInputs = {
  velocity: 40,
  angle: 45,
  gravity: 9.81,
};

export const GRAVITY_PRESETS: { label: string; value: number }[] = [
  { label: "Earth", value: 9.81 },
  { label: "Moon", value: 1.62 },
  { label: "Mars", value: 3.71 },
];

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

export function calculateProjectile(
  inputs: ProjectileInputs,
): { points: TrajectoryPoint[]; results: ProjectileResults } {
  const { velocity, angle, gravity } = inputs;
  const theta = (angle * Math.PI) / 180;
  const vx = velocity * Math.cos(theta);
  const vy = velocity * Math.sin(theta);

  const flightTime = (2 * velocity * Math.sin(theta)) / gravity;
  const maxHeight = (velocity * Math.sin(theta)) ** 2 / (2 * gravity);
  const range = (velocity ** 2 * Math.sin(2 * theta)) / gravity;

  const points: TrajectoryPoint[] = [];
  const steps = 200;
  for (let i = 0; i <= steps; i++) {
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

export function positionAtTime(
  inputs: ProjectileInputs,
  t: number,
): { x: number; y: number } {
  const { velocity, angle, gravity } = inputs;
  const theta = (angle * Math.PI) / 180;
  const vx = velocity * Math.cos(theta);
  const vy = velocity * Math.sin(theta);
  const x = vx * t;
  const y = vy * t - 0.5 * gravity * t * t;
  return { x, y };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function formatNumber(value: number, decimals: number = 2): string {
  return value.toFixed(decimals);
}

export const INPUT_LIMITS = {
  velocity: { min: 1, max: 200, step: 1 },
  angle: { min: 0, max: 90, step: 1 },
  gravity: { min: 0.1, max: 50, step: 0.1 },
};