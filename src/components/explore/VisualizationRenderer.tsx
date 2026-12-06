import {
  Component,
  Suspense,
  lazy,
  type ComponentType,
  type ErrorInfo,
  type LazyExoticComponent,
  type ReactNode,
} from "react";
import type { VisualizationKind } from "@/data/explore";
import { useI18n } from "@/lib/i18n";
import { ErrorPanel, LoadingPanel } from "@/components/shared/States";
import ComingSoonPanel from "./ComingSoonPanel";

const SolarSystemOrbits = lazy(
  () => import("./visualizations/SolarSystemOrbits"),
);
const MoleculeViewer = lazy(() => import("./visualizations/MoleculeViewer"));
const FunctionGrapher = lazy(() => import("./visualizations/FunctionGrapher"));
const WaveSuperposition = lazy(
  () => import("./visualizations/WaveSuperposition"),
);

type LoadedKind = Exclude<VisualizationKind, "coming-soon">;

const VISUALIZATIONS: Record<
  LoadedKind,
  LazyExoticComponent<ComponentType>
> = {
  "solar-system": SolarSystemOrbits,
  "molecule-viewer": MoleculeViewer,
  "function-grapher": FunctionGrapher,
  "wave-superposition": WaveSuperposition,
};

class VisualizationErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Visualization failed to load", error, info);
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export default function VisualizationRenderer({
  kind,
}: {
  kind: VisualizationKind;
}) {
  const { t } = useI18n();

  if (kind === "coming-soon") {
    return <ComingSoonPanel />;
  }

  const Visualization = VISUALIZATIONS[kind];

  return (
    <VisualizationErrorBoundary
      key={kind}
      fallback={
        <ErrorPanel
          message={t("common.visualizationError")}
          onRetry={() => window.location.reload()}
        />
      }
    >
      <Suspense
        fallback={<LoadingPanel label={t("common.loadingVisualization")} />}
      >
        <Visualization />
      </Suspense>
    </VisualizationErrorBoundary>
  );
}
