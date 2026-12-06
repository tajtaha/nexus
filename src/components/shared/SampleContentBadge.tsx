import { Info } from "lucide-react";
import { useI18n } from "@/lib/i18n";

interface SampleContentBadgeProps {
  className?: string;
}

export default function SampleContentBadge({
  className = "",
}: SampleContentBadgeProps) {
  const { t } = useI18n();

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-amber-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300 ${className}`}
    >
      <Info className="h-3 w-3" aria-hidden="true" />
      {t("discover.sampleBadge")}
    </span>
  );
}
