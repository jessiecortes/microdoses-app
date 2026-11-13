import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { todayIndex } from "@/lib/content";
import { useContent, useLanguage } from "@/lib/i18n";
import { PageHeader, PillarMark, PillarTag } from "@/components/bits";
import { cn } from "@/lib/utils";

export default function Week() {
  const { t } = useLanguage();
  const { WEEK, getPractice } = useContent();
  const today = todayIndex();
  const [sel, setSel] = useState(today);
  const d = WEEK[sel];
  const p = getPractice(d.practiceId)!;
  return (
    <div>
      <PageHeader eyebrow={t("Weekly plan")} title={t("One gentle theme for each day.")}>
        {t("A rhythm suggested by Raul Rojas. Follow it, skip around, or ignore it entirely. Missed days don't count against anything.")}
      </PageHeader>

      <div role="tablist" aria-label={t("Days of the week")} className="rise rise-1 mb-6 grid grid-cols-7 gap-1.5">
        {WEEK.map((w, i) => (
          <button
            key={i}
            role="tab"
            type="button"
            id={`tab-${i}`}
            aria-selected={sel === i}
            aria-controls="day-panel"
            tabIndex={sel === i ? 0 : -1}
            onClick={() => setSel(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                const n = (i + (e.key === "ArrowRight" ? 1 : 6)) % 7;
                setSel(n);
                document.getElementById(`tab-${n}`)?.focus();
              }
            }}
            data-testid={`button-day-${["mon", "tue", "wed", "thu", "fri", "sat", "sun"][i]}`}
            className={cn(
              "relative flex flex-col items-center gap-1.5 rounded-2xl border py-3 text-xs transition-all",
              sel === i ? "border-primary bg-primary text-primary-foreground shadow-md" : "border-card-border bg-card/70 hover:bg-card",
            )}
          >
            <span className="font-medium">{w.short}</span>
            <PillarMark pillars={w.pillars} size={16} />
            {i === today && (
              <span className={cn("text-[9px] uppercase tracking-[0.14em]", sel === i ? "text-primary-foreground/80" : "text-[hsl(var(--flow))]")}>{t("Today")}</span>
            )}
          </button>
        ))}
      </div>

      <div id="day-panel" role="tabpanel" aria-labelledby={`tab-${sel}`} key={sel} className="rise rounded-[2rem] border border-card-border bg-card/80 p-6 shadow-sm md:p-9">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-lg space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {d.day}
              {sel === today && t(" · today")}
            </p>
            <h2 className="text-4xl font-light" data-testid="text-day-title">{d.title}</h2>
            <p className="font-display text-lg italic text-foreground/80">{d.focus}</p>
            <p className="leading-relaxed text-muted-foreground">{d.how}</p>
            <div className="flex gap-1.5 pt-1">{d.pillars.map((x) => <PillarTag key={x} pillar={x} />)}</div>
          </div>
          <PillarMark pillars={d.pillars} size={88} />
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium">{p.name}</p>
            <p className="text-xs text-muted-foreground">{t("{count} steps · {minutes}", { count: p.steps.length, minutes: p.minutes })}</p>
          </div>
          <Link
            href={`/practice/${p.id}`}
            data-testid="link-start-day-practice"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground"
          >
            {t("Start practice")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
