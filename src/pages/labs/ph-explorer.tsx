import { Droplets } from "lucide-react";
import ComingSoon from "@/components/labs/ComingSoon";

export default function PhExplorerPage() {
  return (
    <ComingSoon
      titleKey="labs.ph.title"
      descKey="labs.ph.desc"
      aboutKey="labs.ph.about"
      disciplineKey="labs.discipline.chemistry"
      difficultyKey="beginner"
      icon={Droplets}
    />
  );
}
