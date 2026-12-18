import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, X } from "lucide-react";
import { todayIndex } from "@/lib/content";
import { useContent, useLanguage } from "@/lib/i18n";
import { useSessions } from "@/lib/store";
import { LocalNotice, PillarMark } from "@/components/bits";
import { cn } from "@/lib/utils";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export default function Today() {
  const { t, locale } = useLanguage();
  const { MOODS, PRACTICES, WEEK, getPractice } = useContent();
  const plan = WEEK[todayIndex()];
  const planPractice = getPractice(plan.practiceId)!;
  const [mood, setMood] = useState<string | null>(null);
  const [showWelcome, setShowWelcome] = useState(() => {
    try {
      return localStorage.getItem("microdoses.welcome.dismissed") !== "true";
    } catch {
      return true;
    }
  });
  const sessions = useSessions();
  const todayStr = new Date().toDateString();
  const todayCount = sessions.filter((s) => new Date(s.completedAt).toDateString() === todayStr).length;

  const picked = MOODS.find((m) => m.id === mood);
  const suggestion = picked ? getPractice(picked.practiceId || plan.practiceId) : undefined;
  const selectedPractice = suggestion ?? planPractice;

  return (
    <div className="space-y-10 md:space-y-12">
      <section className="rise space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          {plan.day} · {new Date().toLocaleDateString(locale, { month: "long", day: "numeric" })}
        </p>
        <h1 className="text-[2.1rem] font-light leading-[1.08] min-[380px]:text-[2.4rem] md:text-6xl">
          {t(greeting())}.
          <br />
          <span className="italic text-primary">{t("A minute is enough.")}</span>
        </h1>
        <p className="text-sm text-muted-foreground" data-testid="text-today-count">
          {todayCount === 0
            ? t("Nothing to catch up on. Start whenever it suits you.")
            : t(todayCount === 1 ? "{count} microdose taken today on this device." : "{count} microdoses taken today on this device.", { count: todayCount })}
        </p>
      </section>

      {showWelcome && (
        <section className="rise rounded-3xl border border-card-border bg-card/85 p-5 sm:p-6" aria-labelledby="welcome-title" data-testid="section-welcome">
          <div className="flex items-start gap-4">
            <div className="min-w-0 flex-1 space-y-2">
              <h2 id="welcome-title" className="font-display text-2xl font-light">{t("Welcome to Microdoses")}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t("Short practices for everyday wellbeing—on good days and hard days alike.")}
              </p>
              <Link href="/about" className="inline-flex min-h-11 items-center py-2 text-sm text-primary underline underline-offset-4" data-testid="link-welcome-about">
                {t("Learn how it works")}
              </Link>
            </div>
            <button
              type="button"
              aria-label={t("Dismiss introduction")}
              className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
              onClick={() => {
                setShowWelcome(false);
                try { localStorage.setItem("microdoses.welcome.dismissed", "true"); } catch { /* Keep this visit uncluttered. */ }
              }}
              data-testid="button-dismiss-welcome"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      <section className="rise rise-1 space-y-4" aria-labelledby="mood-h">
        <div className="space-y-1">
          <h2 id="mood-h" className="text-2xl font-light">{t("How are you arriving?")}</h2>
          <p className="text-sm text-muted-foreground">{t("Choose a feeling to change the practice below, or skip this and use today's practice.")}</p>
        </div>
        <div role="radiogroup" aria-labelledby="mood-h" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {MOODS.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={mood === m.id}
              onClick={() => setMood(mood === m.id ? null : m.id)}
              data-testid={`button-mood-${m.id}`}
              className={cn(
                "min-h-14 min-w-0 rounded-2xl border px-3.5 py-3 text-left transition-colors duration-200",
                mood === m.id
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-card-border bg-card/70 hover:bg-card",
              )}
            >
              <span className="block text-[15px] font-medium">{m.label}</span>
              <span className={cn("block text-xs", mood === m.id ? "text-foreground/70" : "text-muted-foreground")}>{m.hint}</span>
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">{t("Your choice only picks a practice. It isn't saved.")}</p>
      </section>

      <section className="rise rise-2 space-y-4" aria-labelledby="plan-h">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="plan-h" className="text-2xl font-light">{t("Choose a practice")}</h2>
          <Link href="/week" className="-my-2 py-2 text-sm text-muted-foreground underline-offset-4 hover:underline" data-testid="link-see-week">
            {t("Weekly plan")}
          </Link>
        </div>
        <div className={`pillar-${selectedPractice.pillars[0]} rounded-3xl border border-card-border p-5 sm:p-6`} style={{ background: "hsl(var(--ps))" }}>
          <div className="flex items-start gap-4">
            <PillarMark pillars={selectedPractice.pillars} size={44} />
            <div className="min-w-0 flex-1 space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[hsl(var(--p))]">
                {picked ? t("A practice for your choice") : t("Today's optional practice")}
              </p>
              <h3 className="font-display text-2xl font-light" data-testid="text-today-plan">{selectedPractice.name}</h3>
              <p className="text-sm leading-relaxed text-foreground/75">{selectedPractice.summary}</p>
              <p className="text-xs text-foreground/65">{selectedPractice.minutes}</p>
            </div>
          </div>
          <Link
            href={`/practice/${selectedPractice.id}`}
            data-testid={picked ? "link-suggested-practice" : "link-start-plan"}
            className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
          >
            {t("Start this practice")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <Link href="/practices" data-testid="link-browse-practices" className="inline-flex min-h-11 items-center gap-2 py-2 text-sm font-medium text-primary underline underline-offset-4">
          {t("Browse all {count} practices", { count: PRACTICES.length })} <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <LocalNotice className="rise rise-3 max-w-xl" />
    </div>
  );
}
