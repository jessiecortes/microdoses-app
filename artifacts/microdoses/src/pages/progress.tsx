import { useMemo } from "react";
import { Link } from "wouter";
import { Trash2 } from "lucide-react";
import { type Pillar } from "@/lib/content";
import { useContent, useLanguage } from "@/lib/i18n";
import { clearSessions, useSessions } from "@/lib/store";
import { LocalNotice, PageHeader, PillarMark } from "@/components/bits";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { SavedJournal } from "@/components/journal";
import { EmailJournals } from "@/components/email-journals";

export default function Progress() {
  const { t, locale } = useLanguage();
  const { CHECKIN_SCALE, PILLARS, getPractice } = useContent();
  const label = (v?: number) => CHECKIN_SCALE.find((s) => s.value === v)?.label;
  const sessions = useSessions();
  const { toast } = useToast();

  const stats = useMemo(() => {
    const weekAgo = Date.now() - 7 * 864e5;
    const byPillar: Record<Pillar, number> = { calm: 0, perspective: 0, flow: 0 };
    sessions.forEach((s) => getPractice(s.practiceId)?.pillars.forEach((p) => byPillar[p]++));
    const days = new Set(sessions.map((s) => new Date(s.completedAt).toDateString())).size;
    return {
      total: sessions.length,
      week: sessions.filter((s) => new Date(s.completedAt).getTime() > weekAgo).length,
      days,
      byPillar,
      checked: sessions.filter((s) => s.before && s.after).length,
    };
  }, [sessions, getPractice]);

  if (sessions.length === 0) {
    return (
      <div>
        <PageHeader eyebrow={t("Progress")} title={t("A quiet record, just for you.")} />
        <div className="rise rise-1 relative overflow-hidden rounded-[2rem] border border-card-border bg-card/80 p-8 text-center md:p-14" data-testid="state-empty-progress">
          <div className="mx-auto mb-6 flex justify-center gap-[-8px]">
            <PillarMark pillars={["calm", "perspective"]} size={72} />
            <PillarMark pillars={["flow"]} size={56} />
          </div>
          <h2 className="text-3xl font-light">{t("Nothing here yet, and that's fine.")}</h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            {t("When you finish a microdose, it appears here: what you practiced, when, and any optional check-ins. No streaks, no targets.")}
          </p>
          <Link href="/" data-testid="link-empty-start" className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground">
            {t("Take a first microdose")}
          </Link>
        </div>
        <LocalNotice className="mt-8 max-w-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <PageHeader eyebrow={t("Progress")} title={t("A quiet record, just for you.")}>
        {t("Counts from this browser only. Gaps are normal; nothing here is a score.")}
      </PageHeader>

      <div className="rise rise-1 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          ["Microdoses", stats.total, "total"],
          ["Last 7 days", stats.week, "week"],
          ["Different days", stats.days, "days"],
          ["With both check-ins", stats.checked, "checked"],
        ].map(([l, v, k]) => (
          <div key={k as string} className="rounded-3xl border border-card-border bg-card/80 p-5">
            <p className="font-display text-4xl font-light" data-testid={`text-stat-${k}`}>{v}</p>
            <p className="mt-1 text-xs text-muted-foreground">{t(l as string)}</p>
          </div>
        ))}
      </div>

      <section className="rise rise-2 space-y-3">
        <h2 className="text-2xl font-light">{t("By pillar")}</h2>
        <div className="grid gap-2 sm:grid-cols-3">
          {(Object.keys(PILLARS) as Pillar[]).map((p) => (
            <div key={p} className={`pillar-${p} flex items-center justify-between rounded-2xl px-5 py-4`} style={{ background: "hsl(var(--ps))" }}>
              <span className="text-sm text-[hsl(var(--p))]">{PILLARS[p].label}</span>
              <span className="font-display text-2xl" data-testid={`text-pillar-count-${p}`}>{stats.byPillar[p]}</span>
            </div>
          ))}
        </div>
      </section>

      <EmailJournals sessions={sessions} />

      <section className="rise rise-3 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-light">{t("History")}</h2>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button type="button" data-testid="button-clear-history" className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-2 text-sm text-muted-foreground hover:text-destructive">
                <Trash2 className="h-4 w-4" /> {t("Clear local history")}
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent className="rounded-3xl bg-card">
              <AlertDialogHeader>
                <AlertDialogTitle className="font-display text-2xl font-light">{t("Clear this device's history?")}</AlertDialogTitle>
                <AlertDialogDescription>
                  {t("All {count} saved microdoses, check-ins and journal notes will be removed from this browser. This can't be undone.", { count: stats.total })}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="rounded-full" data-testid="button-clear-cancel">{t("Keep it")}</AlertDialogCancel>
                <AlertDialogAction
                  className="rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  data-testid="button-clear-confirm"
                  onClick={(event) => {
                    try {
                      clearSessions();
                      toast({ title: t("Local history cleared") });
                    } catch {
                      event.preventDefault();
                      toast({ title: t("Couldn't clear history. Please try again."), variant: "destructive" });
                    }
                  }}
                >
                  {t("Clear history")}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
        <ol className="divide-y divide-border overflow-hidden rounded-3xl border border-card-border bg-card/80">
          {sessions.map((s) => {
            const p = getPractice(s.practiceId);
            const d = new Date(s.completedAt);
            return (
              <li key={s.id} className="px-5 py-4" data-testid={`row-session-${s.id}`}>
                <div className="flex items-center gap-4">
                <PillarMark pillars={p?.pillars ?? ["calm"]} size={30} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{p?.name ?? t("Practice")}</p>
                  <p className="text-xs text-muted-foreground">
                    {d.toLocaleDateString(locale, { weekday: "short", month: "short", day: "numeric" })} ·{" "}
                    {d.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" })}
                  </p>
                </div>
                {(s.before || s.after) && (
                  <p className="text-right text-xs text-muted-foreground">
                    {label(s.before) ?? t("skipped")} <span aria-label={t("to")}>→</span> {label(s.after) ?? t("skipped")}
                  </p>
                )}
                </div>
                <SavedJournal session={s} />
              </li>
            );
          })}
        </ol>
        <p className="text-xs text-muted-foreground">{t("Check-ins describe a moment, not a result. Feeling the same afterward is a perfectly valid outcome.")}</p>
      </section>
      <LocalNotice className="max-w-xl" />
    </div>
  );
}
