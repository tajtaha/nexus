import type { ThumbnailKind } from "@/data/explore";

interface ExploreThumbnailProps {
  kind: ThumbnailKind;
  className?: string;
}

function OrbitArt() {
  const planets = [
    { radius: 30, angle: -0.4, color: "#38bdf8", size: 3.4 },
    { radius: 48, angle: 1.1, color: "#fbbf24", size: 4 },
    { radius: 66, angle: 2.6, color: "#f97316", size: 3.8 },
    { radius: 84, angle: 4.1, color: "#818cf8", size: 4.4 },
  ];

  return (
    <>
      <rect
        width="320"
        height="180"
        className="fill-ink-50 dark:fill-ink-900"
      />
      {planets.map((planet) => (
        <circle
          key={planet.radius}
          cx="160"
          cy="90"
          r={planet.radius}
          fill="none"
          strokeWidth="1"
          className="stroke-ink-200 dark:stroke-ink-700"
        />
      ))}
      <circle cx="160" cy="90" r="18" className="fill-amber-400/20" />
      <circle cx="160" cy="90" r="9" className="fill-amber-400" />
      {planets.map((planet) => {
        const x = 160 + Math.cos(planet.angle) * planet.radius;
        const y = 90 + Math.sin(planet.angle) * planet.radius;
        return (
          <circle
            key={`${planet.radius}-planet`}
            cx={x}
            cy={y}
            r={planet.size}
            fill={planet.color}
          />
        );
      })}
    </>
  );
}

function MoleculeArt() {
  return (
    <>
      <rect
        width="320"
        height="180"
        className="fill-ink-50 dark:fill-ink-900"
      />
      <line
        x1="160"
        y1="90"
        x2="105"
        y2="58"
        strokeWidth="7"
        strokeLinecap="round"
        className="stroke-ink-300 dark:stroke-ink-600"
      />
      <line
        x1="160"
        y1="90"
        x2="215"
        y2="58"
        strokeWidth="7"
        strokeLinecap="round"
        className="stroke-ink-300 dark:stroke-ink-600"
      />
      <line
        x1="160"
        y1="90"
        x2="160"
        y2="140"
        strokeWidth="7"
        strokeLinecap="round"
        className="stroke-ink-300 dark:stroke-ink-600"
      />
      <circle cx="160" cy="90" r="24" fill="#ef4444" />
      <circle cx="105" cy="58" r="16" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <circle cx="215" cy="58" r="16" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <circle cx="160" cy="140" r="16" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <text x="160" y="95" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">
        O
      </text>
      <text x="105" y="63" textAnchor="middle" fontSize="12" fontWeight="700" fill="#101729">
        H
      </text>
      <text x="215" y="63" textAnchor="middle" fontSize="12" fontWeight="700" fill="#101729">
        H
      </text>
      <text x="160" y="145" textAnchor="middle" fontSize="12" fontWeight="700" fill="#101729">
        H
      </text>
    </>
  );
}

function GraphArt() {
  const points = Array.from({ length: 65 }, (_, index) => {
    const x = 36 + (index / 64) * 248;
    const y = 92 - Math.sin((index / 64) * Math.PI * 2) * 46;
    return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

  return (
    <>
      <rect
        width="320"
        height="180"
        className="fill-ink-50 dark:fill-ink-900"
      />
      {[45, 75, 105, 135].map((y) => (
        <line
          key={y}
          x1="36"
          y1={y}
          x2="284"
          y2={y}
          strokeWidth="1"
          className="stroke-ink-200 dark:stroke-ink-700"
        />
      ))}
      <line
        x1="36"
        y1="36"
        x2="36"
        y2="146"
        strokeWidth="1.5"
        className="stroke-ink-300 dark:stroke-ink-600"
      />
      <line
        x1="36"
        y1="92"
        x2="284"
        y2="92"
        strokeWidth="1.5"
        className="stroke-ink-300 dark:stroke-ink-600"
      />
      <path
        d={points}
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        className="stroke-accent-500"
      />
    </>
  );
}

function WaveArt() {
  const buildPath = (amplitude: number, phase: number, baseline: number) =>
    Array.from({ length: 65 }, (_, index) => {
      const x = 30 + (index / 64) * 260;
      const y = baseline - Math.sin((index / 64) * Math.PI * 4 + phase) * amplitude;
      return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(" ");

  return (
    <>
      <rect
        width="320"
        height="180"
        className="fill-ink-50 dark:fill-ink-900"
      />
      <path
        d={buildPath(22, 0, 60)}
        fill="none"
        strokeWidth="2.5"
        className="stroke-accent-500"
      />
      <path
        d={buildPath(22, Math.PI / 2, 90)}
        fill="none"
        strokeWidth="2.5"
        className="stroke-cyanaccent-500"
      />
      <path
        d={buildPath(34, Math.PI / 4, 130)}
        fill="none"
        strokeWidth="2.5"
        strokeDasharray="5 4"
        className="stroke-ink-500 dark:stroke-ink-300"
      />
    </>
  );
}

function HeartArt() {
  return (
    <>
      <rect
        width="320"
        height="180"
        className="fill-ink-50 dark:fill-ink-900"
      />
      <path
        d="M160 138 C 120 110, 92 82, 108 62 C 124 42, 148 52, 160 68 C 172 52, 196 42, 212 62 C 228 82, 200 110, 160 138 Z"
        className="fill-rose-500/20 stroke-rose-500"
        strokeWidth="3"
      />
      <path
        d="M92 92 H 126 L 136 74 L 148 110 L 158 88 L 168 92 H 228"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-rose-500"
      />
    </>
  );
}

function NeuronArt() {
  return (
    <>
      <rect
        width="320"
        height="180"
        className="fill-ink-50 dark:fill-ink-900"
      />
      <g
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="stroke-ink-300 dark:stroke-ink-600"
      >
        <path d="M120 90 L 70 58" />
        <path d="M120 90 L 64 92" />
        <path d="M120 90 L 76 126" />
        <path d="M120 90 L 96 46" />
        <path d="M120 90 L 100 136" />
        <path d="M70 58 L 54 44 M 70 58 L 52 66" />
        <path d="M64 92 L 44 84 M 64 92 L 44 100" />
        <path d="M76 126 L 58 140 M 76 126 L 60 150" />
      </g>
      <circle cx="120" cy="90" r="20" className="fill-accent-500/20 stroke-accent-500" strokeWidth="3" />
      <line
        x1="140"
        y1="90"
        x2="224"
        y2="90"
        strokeWidth="4"
        strokeLinecap="round"
        className="stroke-accent-500"
      />
      <g
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="stroke-accent-500"
      >
        <path d="M224 90 L 250 68" />
        <path d="M224 90 L 252 90" />
        <path d="M224 90 L 250 112" />
      </g>
      <circle cx="252" cy="68" r="4" className="fill-accent-500" />
      <circle cx="254" cy="90" r="4" className="fill-accent-500" />
      <circle cx="252" cy="112" r="4" className="fill-accent-500" />
    </>
  );
}

const ART: Record<ThumbnailKind, () => JSX.Element> = {
  orbit: OrbitArt,
  molecule: MoleculeArt,
  graph: GraphArt,
  wave: WaveArt,
  heart: HeartArt,
  neuron: NeuronArt,
};

export default function ExploreThumbnail({
  kind,
  className = "",
}: ExploreThumbnailProps) {
  const Art = ART[kind];
  return (
    <svg
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <Art />
    </svg>
  );
}
