import { Lock } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function ComingSoonPanel() {
  const { t } = useI18n();

  return (
    <div className="card flex min-h-[320px] flex-col items-center justify-center border-dashed border-ink-300 bg-ink-50/50 p-10 text-center dark:border-ink-700 dark:bg-ink-900/40">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-100 text-ink-500 dark:bg-ink-800 dark:text-ink-400">
        <Lock className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-heading mb-2 text-lg font-display text-ink-900 dark:text-ink-100">
        {t("explore.detail.comingSoon")}
      </h3>
      <p className="max-w-md text-sm text-ink-500 dark:text-ink-400">
        {t("explore.detail.comingSoonDesc")}
      </p>
    </div>
  );
}
