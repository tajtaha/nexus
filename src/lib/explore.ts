/* Pure, testable helpers for the Explore visualizations. */

export type OrbitMode = "true" | "scaled";

export interface OrbitPlanet {
  id: string;
  name: string;
  color: string;
  orbitalPeriodYears: number;
  semiMajorAxisAu: number;
  displayRadius: number;
  initialAngle: number;
  displaySize: number;
}

/**
 * Display radii are intentionally compressed and are NOT proportional to
 * real distances. Actual semi-major axes are included for the legend.
 */
export const ORBIT_PLANETS: OrbitPlanet[] = [
  {
    id: "mercury",
    name: "Mercury",
    color: "#a8a29e",
    orbitalPeriodYears: 0.241,
    semiMajorAxisAu: 0.39,
    displayRadius: 0.18,
    initialAngle: 0.4,
    displaySize: 3.2,
  },
  {
    id: "venus",
    name: "Venus",
    color: "#fbbf24",
    orbitalPeriodYears: 0.615,
    semiMajorAxisAu: 0.72,
    displayRadius: 0.27,
    initialAngle: 2.1,
    displaySize: 4.3,
  },
  {
    id: "earth",
    name: "Earth",
    color: "#38bdf8",
    orbitalPeriodYears: 1,
    semiMajorAxisAu: 1,
    displayRadius: 0.36,
    initialAngle: 4.2,
    displaySize: 4.5,
  },
  {
    id: "mars",
    name: "Mars",
    color: "#f97316",
    orbitalPeriodYears: 1.881,
    semiMajorAxisAu: 1.52,
    displayRadius: 0.45,
    initialAngle: 5.5,
    displaySize: 3.9,
  },
  {
    id: "jupiter",
    name: "Jupiter",
    color: "#eab308",
    orbitalPeriodYears: 11.86,
    semiMajorAxisAu: 5.2,
    displayRadius: 0.59,
    initialAngle: 1.2,
    displaySize: 7.2,
  },
  {
    id: "saturn",
    name: "Saturn",
    color: "#fde68a",
    orbitalPeriodYears: 29.46,
    semiMajorAxisAu: 9.58,
    displayRadius: 0.72,
    initialAngle: 3.4,
    displaySize: 6.4,
  },
  {
    id: "uranus",
    name: "Uranus",
    color: "#67e8f9",
    orbitalPeriodYears: 84.01,
    semiMajorAxisAu: 19.2,
    displayRadius: 0.86,
    initialAngle: 5.1,
    displaySize: 5.3,
  },
  {
    id: "neptune",
    name: "Neptune",
    color: "#818cf8",
    orbitalPeriodYears: 164.8,
    semiMajorAxisAu: 30.05,
    displayRadius: 1,
    initialAngle: 0.9,
    displaySize: 5.1,
  },
];

/** In scaled mode, compress outer periods so every planet stays visible. */
export function effectiveOrbitalPeriod(
  periodYears: number,
  mode: OrbitMode,
): number {
  if (mode === "true") return periodYears;
  return Math.pow(periodYears, 0.3);
}

export function planetAngle(
  initialAngle: number,
  periodYears: number,
  elapsedYears: number,
  speedMultiplier: number,
  mode: OrbitMode,
): number {
  const period = effectiveOrbitalPeriod(periodYears, mode);
  if (!Number.isFinite(period) || period <= 0) return initialAngle;
  return (
    initialAngle +
    (2 * Math.PI * Math.max(0, elapsedYears) * speedMultiplier) / period
  );
}

export function polarToCartesian(
  angle: number,
  radius: number,
): { x: number; y: number } {
  return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
}

export function formatOrbitalPeriod(years: number): string {
  if (years < 1) return `${(years * 365.25).toFixed(0)} days`;
  if (years < 10) return `${years.toFixed(2)} years`;
  return `${years.toFixed(1)} years`;
}

/* ------------------------------------------------------------------ */
/* Molecules                                                          */
/* ------------------------------------------------------------------ */

export type MoleculeKey = "water" | "carbon-dioxide" | "methane" | "ammonia";

export interface MoleculeAtom {
  id: string;
  element: "H" | "C" | "N" | "O";
  label: string;
  x: number;
  y: number;
}

export interface MoleculeBond {
  from: string;
  to: string;
  order: 1 | 2;
}

export interface MoleculeGeometry {
  key: MoleculeKey;
  name: string;
  formula: string;
  bondAngle: number;
  bondAngleLabel: string;
  centralAtomId: string;
  atoms: MoleculeAtom[];
  bonds: MoleculeBond[];
  note: string;
}

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

function polarAtom(
  id: string,
  element: MoleculeAtom["element"],
  angleDegrees: number,
  length = 1,
): MoleculeAtom {
  const angle = toRadians(angleDegrees);
  return {
    id,
    element,
    label: element,
    x: Math.cos(angle) * length,
    y: Math.sin(angle) * length,
  };
}

function tetrahedralAtom(id: string, x: number, y: number, z: number): MoleculeAtom {
  const length = Math.sqrt(x * x + y * y + z * z) || 1;
  return {
    id,
    element: "H",
    label: "H",
    x: x / length,
    y: y / length,
  };
}

export const MOLECULES: Record<MoleculeKey, MoleculeGeometry> = {
  water: {
    key: "water",
    name: "Water",
    formula: "H\u2082O",
    bondAngle: 104.5,
    bondAngleLabel: "H\u2013O\u2013H \u2248 104.5\u00b0",
    centralAtomId: "O",
    atoms: [
      { id: "O", element: "O", label: "O", x: 0, y: 0 },
      polarAtom("H1", "H", 142.25),
      polarAtom("H2", "H", 37.75),
    ],
    bonds: [
      { from: "O", to: "H1", order: 1 },
      { from: "O", to: "H2", order: 1 },
    ],
    note: "Water is bent because the oxygen atom has two lone pairs that push the O\u2013H bonds together.",
  },
  "carbon-dioxide": {
    key: "carbon-dioxide",
    name: "Carbon dioxide",
    formula: "CO\u2082",
    bondAngle: 180,
    bondAngleLabel: "O\u2013C\u2013O = 180\u00b0",
    centralAtomId: "C",
    atoms: [
      { id: "C", element: "C", label: "C", x: 0, y: 0 },
      polarAtom("O1", "O", 180),
      polarAtom("O2", "O", 0),
    ],
    bonds: [
      { from: "C", to: "O1", order: 2 },
      { from: "C", to: "O2", order: 2 },
    ],
    note: "Carbon dioxide is linear: two double bonds point in opposite directions.",
  },
  methane: {
    key: "methane",
    name: "Methane",
    formula: "CH\u2084",
    bondAngle: 109.5,
    bondAngleLabel: "H\u2013C\u2013H \u2248 109.5\u00b0",
    centralAtomId: "C",
    atoms: [
      { id: "C", element: "C", label: "C", x: 0, y: 0 },
      tetrahedralAtom("H1", 1, 1, 1),
      tetrahedralAtom("H2", 1, -1, -1),
      tetrahedralAtom("H3", -1, 1, -1),
      tetrahedralAtom("H4", -1, -1, 1),
    ],
    bonds: [
      { from: "C", to: "H1", order: 1 },
      { from: "C", to: "H2", order: 1 },
      { from: "C", to: "H3", order: 1 },
      { from: "C", to: "H4", order: 1 },
    ],
    note: "Methane has a tetrahedral shape. The drawing is a 2D projection of that 3D geometry.",
  },
  ammonia: {
    key: "ammonia",
    name: "Ammonia",
    formula: "NH\u2083",
    bondAngle: 107,
    bondAngleLabel: "H\u2013N\u2013H \u2248 107\u00b0",
    centralAtomId: "N",
    atoms: [
      { id: "N", element: "N", label: "N", x: 0, y: 0 },
      polarAtom("H1", "H", 90),
      polarAtom("H2", "H", 210),
      polarAtom("H3", "H", 330),
    ],
    bonds: [
      { from: "N", to: "H1", order: 1 },
      { from: "N", to: "H2", order: 1 },
      { from: "N", to: "H3", order: 1 },
    ],
    note: "Ammonia has a trigonal-pyramidal shape. The 2D drawing shows the three N\u2013H bonds projected onto a plane.",
  },
};

export const MOLECULE_KEYS: MoleculeKey[] = [
  "water",
  "carbon-dioxide",
  "methane",
  "ammonia",
];

/* ------------------------------------------------------------------ */
/* Function grapher                                                   */
/* ------------------------------------------------------------------ */

export type FunctionKind = "sin" | "cos" | "quadratic";

export interface FunctionParams {
  amplitude: number;
  frequency: number;
  phase: number;
  a: number;
  b: number;
  c: number;
}

export const DEFAULT_FUNCTION_PARAMS: FunctionParams = {
  amplitude: 1,
  frequency: 1,
  phase: 0,
  a: 1,
  b: 0,
  c: 0,
};

export const FUNCTION_DOMAIN: Record<FunctionKind, [number, number]> = {
  sin: [-2 * Math.PI, 2 * Math.PI],
  cos: [-2 * Math.PI, 2 * Math.PI],
  quadratic: [-5, 5],
};

export function evaluateFunction(
  kind: FunctionKind,
  x: number,
  params: FunctionParams,
): number {
  if (kind === "quadratic") {
    return params.a * x * x + params.b * x + params.c;
  }
  const angle = params.frequency * x + params.phase;
  return params.amplitude * (kind === "sin" ? Math.sin(angle) : Math.cos(angle));
}

export function formatPi(value: number): string {
  if (Math.abs(value) < 1e-9) return "0";
  const ratio = Math.round((value / Math.PI) * 100) / 100;
  if (Math.abs(ratio - 1) < 1e-9) return "\u03c0";
  if (Math.abs(ratio + 1) < 1e-9) return "-\u03c0";
  return `${ratio}\u03c0`;
}

function signedTerm(value: number, variable: string): string {
  const sign = value < 0 ? "\u2212" : "+";
  return `${sign} ${Math.abs(value).toFixed(1)}${variable}`;
}

export function formatFunctionEquation(
  kind: FunctionKind,
  params: FunctionParams,
): string {
  if (kind === "quadratic") {
    return `y = ${params.a.toFixed(1)}x\u00b2 ${signedTerm(params.b, "x")} ${
      params.c < 0 ? "\u2212" : "+"
    } ${Math.abs(params.c).toFixed(1)}`;
  }

  const phaseTerm =
    params.phase < 0
      ? `\u2212 ${formatPi(Math.abs(params.phase))}`
      : `+ ${formatPi(params.phase)}`;

  return `y = ${params.amplitude.toFixed(1)} ${kind}(${params.frequency.toFixed(
    1,
  )}x ${phaseTerm})`;
}

/* ------------------------------------------------------------------ */
/* Wave superposition                                                 */
/* ------------------------------------------------------------------ */

export interface WaveSettings {
  amplitude: number;
  wavelength: number;
  phase: number;
}

export const DEFAULT_WAVE_A: WaveSettings = {
  amplitude: 1,
  wavelength: 4 * Math.PI,
  phase: 0,
};

export const DEFAULT_WAVE_B: WaveSettings = {
  amplitude: 1,
  wavelength: 4 * Math.PI,
  phase: 0,
};

export function waveValue(x: number, wave: WaveSettings): number {
  return (
    wave.amplitude *
    Math.sin((2 * Math.PI * x) / Math.max(wave.wavelength, 0.001) + wave.phase)
  );
}

export function superpositionValue(
  x: number,
  waveA: WaveSettings,
  waveB: WaveSettings,
): number {
  return waveValue(x, waveA) + waveValue(x, waveB);
}

export type InterferenceKind = "constructive" | "destructive" | "partial";

function normalizedPhaseDifference(a: number, b: number): number {
  const twoPi = 2 * Math.PI;
  const raw = ((a - b) % twoPi + twoPi) % twoPi;
  return Math.min(raw, twoPi - raw);
}

export function interferenceKind(
  waveA: WaveSettings,
  waveB: WaveSettings,
): InterferenceKind {
  if (Math.abs(waveA.wavelength - waveB.wavelength) > 0.05) return "partial";
  const difference = normalizedPhaseDifference(waveA.phase, waveB.phase);
  if (difference < 0.15) return "constructive";
  if (Math.abs(difference - Math.PI) < 0.15) return "destructive";
  return "partial";
}
