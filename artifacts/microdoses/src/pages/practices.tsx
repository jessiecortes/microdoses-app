import { useState } from "react";
import { type Pillar } from "@/lib/content";
import { useContent, useLanguage } from "@/lib/i18n";
import { PageHeader, PracticeCard } from "@/components/bits";
import { cn } from "@/lib/utils";

const FILTERS: (Pillar | "all")[] = ["all", "calm", "perspective", "flow"];

export default function Practices() {
  const { t } = useLanguage();
  const { PILLARS, PRACTICES } = useContent();
  const [f, setF] = useState<Pillar | "all">("all");
  const list = f === "all" ? PRACTICES : PRACTICES.filter((p) => p.pillars.includes(f));
  return (
    <div>
      <PageHeader eyebrow={t("Library")} title={t("Small practices, one to two minutes.")}>
        {t("Each microdose is a brief wellbeing practice built from three pillars. Shorter variations recombine the same steps; nothing extra is added.")}
      </PageHeader>
      <div role="group" aria-label={t("Filter by pillar")} className="rise rise-1 mb-4 flex flex-wrap gap-2">
        {FILTERS.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={f === k}
            onClick={() => setF(k)}
            data-testid={`button-filter-${k}`}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              k !== "all" && `pillar-${k}`,
              f === k ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card/70 hover:bg-card",
            )}
          >
            {k === "all" ? t("All") : PILLARS[k].label}
          </button>
        ))}
      </div>
      {f !== "all" && <p className="mb-6 font-display text-lg italic text-muted-foreground">{PILLARS[f].line}</p>}
      <p className="sr-only" aria-live="polite">{t("{count} practices shown", { count: list.length })}</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <div key={p.id} className="rise" style={{ animationDelay: `${i * 40}ms` }}>
            <PracticeCard practice={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
