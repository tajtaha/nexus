import { Waves } from "lucide-react";
import ComingSoon from "@/components/labs/ComingSoon";

export default function WaveInterferencePage() {
  return (
    <ComingSoon
      titleKey="labs.wave.title"
      descKey="labs.wave.desc"
      aboutKey="labs.wave.about"
      disciplineKey="labs.discipline.physics"
      difficultyKey="intermediate"
      icon={Waves}
    />
  );
}
