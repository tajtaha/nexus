import { useState } from "react";
import {
  MOLECULES,
  MOLECULE_KEYS,
  type MoleculeAtom,
  type MoleculeBond,
  type MoleculeKey,
} from "@/lib/explore";
import { useI18n } from "@/lib/i18n";
import ControlPanel from "@/components/shared/ControlPanel";

const VIEW = 480;
const CENTER = VIEW / 2;
const SCALE = 118;

const ATOM_COLORS: Record<
  MoleculeAtom["element"],
  { fill: string; text: string; stroke: string }
> = {
  H: { fill: "#e2e8f0", text: "#101729", stroke: "#94a3b8" },
  C: { fill: "#334155", text: "#ffffff", stroke: "#1e293b" },
  N: { fill: "#3b82f6", text: "#ffffff", stroke: "#1d4ed8" },
  O: { fill: "#ef4444", text: "#ffffff", stroke: "#b91c1c" },
};

const ATOM_RADIUS: Record<MoleculeAtom["element"], number> = {
  H: 17,
  C: 27,
  N: 27,
  O: 27,
};

function toSvg(atom: MoleculeAtom) {
  return { x: CENTER + atom.x * SCALE, y: CENTER + atom.y * SCALE };
}

function BondLine({
  from,
  to,
  order,
}: {
  from: MoleculeAtom;
  to: MoleculeAtom;
  order: MoleculeBond["order"];
}) {
  const start = toSvg(from);
  const end = toSvg(to);
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = Math.hypot(dx, dy) || 1;
  const nx = -dy / length;
  const ny = dx / length;
  const offsets = order === 2 ? [-5, 5] : [0];

  return (
    <g
      strokeWidth="7"
      strokeLinecap="round"
      className="stroke-ink-300 dark:stroke-ink-600"
    >
      {offsets.map((offset) => (
        <line
          key={offset}
          x1={start.x + nx * offset}
          y1={start.y + ny * offset}
          x2={end.x + nx * offset}
          y2={end.y + ny * offset}
        />
      ))}
    </g>
  );
}

export default function MoleculeViewer() {
  const { t } = useI18n();
  const [selected, setSelected] = useState<MoleculeKey>("water");
  const molecule = MOLECULES[selected];
  const atomById = new Map(molecule.atoms.map((atom) => [atom.id, atom]));

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-3">
        <div className="card overflow-hidden p-2 sm:p-4">
          <svg
            viewBox={`0 0 ${VIEW} ${VIEW}`}
            className="mx-auto h-auto w-full max-w-[480px]"
            role="img"
            aria-label={`${molecule.name}, ${molecule.formula}, ${molecule.bondAngleLabel}`}
          >
            <circle
              cx={CENTER}
              cy={CENTER}
              r={SCALE * 1.35}
              className="fill-ink-50 dark:fill-ink-900"
            />

            {molecule.bonds.map((bond) => {
              const from = atomById.get(bond.from);
              const to = atomById.get(bond.to);
              if (!from || !to) return null;
              return (
                <BondLine
                  key={`${bond.from}-${bond.to}`}
                  from={from}
                  to={to}
                  order={bond.order}
                />
              );
            })}

            {molecule.atoms.map((atom) => {
              const { x, y } = toSvg(atom);
              const radius = ATOM_RADIUS[atom.element];
              const colors = ATOM_COLORS[atom.element];

              return (
                <g key={atom.id}>
                  <circle
                    cx={x}
                    cy={y}
                    r={radius}
                    fill={colors.fill}
                    stroke={colors.stroke}
                    strokeWidth="2"
                  >
                    <title>{atom.element}</title>
                  </circle>
                  <text
                    x={x}
                    y={y + 5}
                    textAnchor="middle"
                    fontSize={atom.element === "H" ? 13 : 15}
                    fontWeight="700"
                    fill={colors.text}
                  >
                    {atom.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="card p-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                {t("explore.molecule.formula")}
              </p>
              <p className="mt-1 font-mono text-lg font-semibold text-ink-900 dark:text-ink-100">
                {molecule.formula}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                {t("explore.molecule.bondAngle")}
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-accent-600 dark:text-accent-400">
                {molecule.bondAngleLabel}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                {t("explore.molecule.atoms")}
              </p>
              <ul className="mt-1 flex flex-wrap gap-2 text-xs">
                {(["H", "C", "N", "O"] as const).map((element) => (
                  <li key={element} className="inline-flex items-center gap-1">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: ATOM_COLORS[element].fill }}
                      aria-hidden="true"
                    />
                    <span className="text-ink-700 dark:text-ink-300">
                      {element}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-4 border-t border-ink-100 pt-3 text-xs leading-relaxed text-ink-500 dark:border-ink-800 dark:text-ink-400">
            {molecule.note}
          </p>
        </div>
      </div>

      <ControlPanel title={t("explore.molecule.choose")}>
        <div className="grid grid-cols-2 gap-2">
          {MOLECULE_KEYS.map((key) => {
            const item = MOLECULES[key];
            const active = key === selected;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(key)}
                className={`rounded-lg border px-2 py-2 text-left text-xs font-semibold transition-colors ${
                  active
                    ? "border-accent-200 bg-accent-50 text-accent-700 dark:border-accent-500/30 dark:bg-accent-900/30 dark:text-accent-300"
                    : "border-ink-200 bg-white text-ink-600 hover:border-accent-400 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:border-accent-400"
                }`}
              >
                <span className="block">{item.name}</span>
                <span className="mt-0.5 block font-mono text-[10px] font-normal text-ink-500 dark:text-ink-400">
                  {item.formula}
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-[11px] leading-relaxed text-ink-500 dark:text-ink-400">
          {t("explore.molecule.note")}
        </p>
      </ControlPanel>
    </div>
  );
}
