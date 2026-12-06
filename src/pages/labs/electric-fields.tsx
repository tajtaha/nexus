import { Zap } from "lucide-react";
import ComingSoon from "@/components/labs/ComingSoon";

export default function ElectricFieldsPage() {
  return (
    <ComingSoon
      titleKey="labs.electric.title"
      descKey="labs.electric.desc"
      aboutKey="labs.electric.about"
      disciplineKey="labs.discipline.physics"
      difficultyKey="intermediate"
      icon={Zap}
    />
  );
}
