import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { todayIndex } from "@/lib/content";
import { useContent, useLanguage } from "@/lib/i18n";
import { useSessions } from "@/lib/store";
import { LocalNotice, PillarMark, PillarTag, PracticeCard } from "@/components/bits";
import { cn } from "@/lib/utils";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export default function Today() {
  const { t, locale } = useLanguage();
  const { MOODS, WEEK, getPractice } = useContent();
  const plan = WEEK[todayIndex()];
  const planPractice = getPractice(plan.practiceId)!;
  const [mood, setMood] = useState<string | null>(null);
  const sessions = useSessions();
  const todayStr = new Date().toDateString();
  const todayCount = sessions.filter((s) => new Date(s.completedAt).toDateString() === todayStr).length;

  const picked = MOODS.find((m) => m.id === mood);
  const suggestion = picked ? getPractice(picked.practiceId || plan.practiceId) : undefined;

  return (
    <div className="space-y-12">
      <section className="rise space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          {plan.day} · {new Date().toLocaleDateString(locale, { month: "long", day: "numeric" })}
        </p>
        <h1 className="text-[2.6rem] font-light leading-[1.02] md:text-6xl">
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

      <section className="rise rise-1 space-y-4" aria-labelledby="mood-h">
        <h2 id="mood-h" className="text-2xl font-light">{t("How are you arriving?")}</h2>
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
                "rounded-2xl border px-4 py-3.5 text-left transition-all duration-200",
                mood === m.id
                  ? "border-primary bg-primary text-primary-foreground shadow-md"
                  : "border-card-border bg-card/70 hover:-translate-y-0.5 hover:bg-card",
              )}
            >
              <span className="block text-[15px] font-medium">{m.label}</span>
              <span className={cn("block text-xs", mood === m.id ? "text-primary-foreground/75" : "text-muted-foreground")}>{m.hint}</span>
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">{t("Your choice only picks a practice. It isn't saved.")}</p>

        {suggestion && (
          <div key={suggestion.id} className="rise">
            <Link
              href={`/practice/${suggestion.id}`}
              data-testid="link-suggested-practice"
              className={`pillar-${suggestion.pillars[0]} group flex items-center gap-4 rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-0.5`}
              style={{ background: "hsl(var(--ps))" }}
            >
              <PillarMark pillars={suggestion.pillars} size={52} />
              <span className="min-w-0 flex-1">
                <span className="block text-xs uppercase tracking-[0.16em] text-[hsl(var(--p))]">{t("Suggested for now")}</span>
                <span className="block font-display text-2xl">{suggestion.name}</span>
                <span className="block text-sm text-foreground/70">{suggestion.when}</span>
              </span>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-1">
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>
          </div>
        )}
      </section>

      <section className="rise rise-2 space-y-4" aria-labelledby="plan-h">
        <div className="flex items-baseline justify-between">
          <h2 id="plan-h" className="text-2xl font-light">{t("Today's plan")}</h2>
          <Link href="/week" className="text-sm text-muted-foreground underline-offset-4 hover:underline" data-testid="link-see-week">
            {t("The week")}
          </Link>
        </div>
        <div className="relative overflow-hidden rounded-[2rem] bg-primary p-6 text-primary-foreground md:p-8">
          <span aria-hidden className="drift absolute -right-16 -top-16 h-56 w-56 rounded-full" style={{ background: "hsl(var(--accent) / .45)" }} />
          <span aria-hidden className="drift absolute -bottom-20 right-24 h-40 w-40 rounded-full" style={{ background: "hsl(var(--persp) / .5)", animationDelay: "-5s" }} />
          <div className="relative max-w-md space-y-3">
            <div className="flex gap-1.5">{plan.pillars.map((p) => <PillarTag key={p} pillar={p} />)}</div>
            <h3 className="text-3xl font-light md:text-4xl" data-testid="text-today-plan">{plan.title}</h3>
            <p className="text-primary-foreground/80">{plan.how}</p>
            <Link
              href={`/practice/${planPractice.id}`}
              data-testid="link-start-plan"
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-transform hover:-translate-y-0.5"
            >
              {t("Start {name}", { name: planPractice.name })} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="rise rise-3 space-y-4" aria-labelledby="pillars-h">
        <h2 id="pillars-h" className="text-2xl font-light">{t("The three pillars")}</h2>
        <div className="grid gap-3 md:grid-cols-[1.2fr_1fr_1fr]">
          {["calm", "perspective", "flow"].map((id) => (
            <PracticeCard key={id} practice={getPractice(id)!} />
          ))}
        </div>
      </section>

      <LocalNotice className="rise rise-4 max-w-xl" />
    </div>
  );
}
