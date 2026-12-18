import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation, useParams } from "wouter";
import { ArrowLeft, ArrowRight, Check, Pause, Play, RotateCcw, X } from "lucide-react";
import { useContent, useLanguage } from "@/lib/i18n";
import { addSession } from "@/lib/store";
import { PillarTag, PillarMark } from "@/components/bits";
import { cn } from "@/lib/utils";
import { JournalField } from "@/components/journal";

type Phase = "before" | "steps" | "after" | "done";

function Breather() {
  const { t: tr } = useLanguage();
  const [running, setRunning] = useState(false);
  const [t, setT] = useState(0); // seconds elapsed
  const CYCLE = 10;
  const breaths = Math.min(3, Math.floor(t / CYCLE));
  const finished = t >= CYCLE * 3;
  const inhale = running && !finished && t % CYCLE < 4;

  useEffect(() => {
    if (!running || finished) return;
    const id = window.setInterval(() => setT((v) => v + 1), 1000);
    return () => window.clearInterval(id);
  }, [running, finished]);

  const label = finished ? "Three breaths" : !running ? (t === 0 ? "Ready when you are" : "Paused") : inhale ? "Breathe in" : "Breathe out";

  return (
    <div className="flex flex-col items-center gap-5 py-2">
      <div className="relative flex h-52 w-52 items-center justify-center">
        <span className="absolute inset-0 rounded-full border border-[hsl(var(--calm)/.25)]" aria-hidden />
        <span
          aria-hidden
          className="absolute inset-3 rounded-full"
          style={{
            background: "radial-gradient(circle at 35% 30%, hsl(var(--calm-soft)), hsl(var(--calm) / .55))",
            transform: `scale(${inhale ? 1 : 0.62})`,
            transition: `transform ${inhale ? 4 : 6}s cubic-bezier(.45,0,.35,1)`,
          }}
        />
        <p className="relative text-center font-display text-lg italic" aria-live="polite" data-testid="text-breath-phase">
          {tr(label)}
        </p>
      </div>
      <p className="text-xs text-muted-foreground" data-testid="text-breath-count">
        {tr("{count} of 3 breaths", { count: breaths })}
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          disabled={finished}
          data-testid="button-breath-toggle"
          className="inline-flex items-center gap-2 rounded-full bg-[hsl(var(--calm))] px-4 py-2 text-sm text-primary-foreground transition-opacity disabled:opacity-40"
        >
          {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {tr(running ? "Pause" : t === 0 ? "Start guide" : "Resume")}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setT(0);
          }}
          data-testid="button-breath-reset"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm"
        >
          <RotateCcw className="h-4 w-4" /> {tr("Reset")}
        </button>
      </div>
      <p className="max-w-xs text-center text-xs text-muted-foreground">{tr("The guide is optional. Breathe at whatever pace feels comfortable.")}</p>
    </div>
  );
}

function CheckIn({
  title,
  value,
  onPick,
  onContinue,
  onSkip,
  cta,
  children,
}: {
  title: string;
  value?: number;
  onPick: (v: number) => void;
  onContinue: () => void;
  onSkip: () => void;
  cta: string;
  children?: ReactNode;
}) {
  const { t } = useLanguage();
  const { CHECKIN_SCALE } = useContent();
  return (
    <div className="rise space-y-6">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t("Optional check-in")}</p>
        <h2 className="text-3xl font-light">{title}</h2>
        <p className="text-sm text-muted-foreground">{t("This check-in is optional. Choose a rating and continue, or skip it to keep going without saving one.")}</p>
      </div>
      <div role="radiogroup" aria-label={title} className="grid grid-cols-5 gap-2">
        {CHECKIN_SCALE.map((s) => (
          <button
            key={s.value}
            type="button"
            role="radio"
            aria-checked={value === s.value}
            onClick={() => onPick(s.value)}
            data-testid={`button-checkin-${s.value}`}
            className={cn(
              "flex flex-col items-center gap-2 rounded-2xl border px-1 py-3 text-[11px] transition-all duration-200",
              value === s.value ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-muted",
            )}
          >
            <span
              aria-hidden
              className="rounded-full bg-current opacity-70"
              style={{ width: 8 + s.value * 4, height: 8 + s.value * 4 }}
            />
            {s.label}
          </button>
        ))}
      </div>
      {children}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onContinue}
          disabled={!value}
          data-testid="button-checkin-continue"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground disabled:opacity-40"
        >
          {cta} <ArrowRight className="h-4 w-4" />
        </button>
        <button type="button" onClick={onSkip} data-testid="button-checkin-skip" className="min-h-11 rounded-full px-4 py-2.5 text-sm text-muted-foreground underline-offset-4 hover:underline">
          {t("Skip check-in")}
        </button>
      </div>
    </div>
  );
}

export default function PracticePage() {
  const { t } = useLanguage();
  const { getPractice } = useContent();
  const { id } = useParams<{ id: string }>();
  const practice = getPractice(id ?? "");
  const [, navigate] = useLocation();
  const [phase, setPhase] = useState<Phase>("before");
  const [step, setStep] = useState(0);
  const [before, setBefore] = useState<number>();
  const [after, setAfter] = useState<number>();
  const [journal, setJournal] = useState("");
  const [saveError, setSaveError] = useState(false);
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (practice) document.title = `${practice.name} · ${t("Microdoses of Well-being")}`;
    return () => {
      document.title = t("Microdoses of Well-being");
    };
  }, [practice, t]);

  useEffect(() => {
    headingRef.current?.focus();
  }, [phase, step]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") navigate("/");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  if (!practice) {
    return (
      <div className="mx-auto max-w-md space-y-4 py-20 text-center">
        <h1 className="text-3xl font-light">{t("That practice isn't here")}</h1>
        <Link href="/practices" className="inline-block rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground">
          {t("Browse practices")}
        </Link>
      </div>
    );
  }

  const finish = (afterVal?: number) => {
    try {
      addSession({ practiceId: practice.id, before, after: afterVal, journal: journal.trim() || undefined });
      setSaveError(false);
      setPhase("done");
    } catch {
      setSaveError(true);
    }
  };

  const total = practice.steps.length;
  const s = practice.steps[step];
  const main = practice.pillars[0];

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby="session-title"
      className={`pillar-${main} mx-auto flex min-h-[calc(100dvh-5rem)] max-w-xl flex-col`}
    >
      <div className="mb-8 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <PillarMark pillars={practice.pillars} size={34} />
          <div>
            <p id="session-title" className="font-display text-lg leading-tight">
              {practice.name}
            </p>
            <p className="text-xs text-muted-foreground">{practice.minutes}</p>
          </div>
        </div>
        <Link
          href="/"
          data-testid="button-exit-session"
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/80 px-3.5 py-2 text-sm"
          aria-label={t("Exit practice without saving")}
        >
          <X className="h-4 w-4" /> {t("Exit")}
        </Link>
      </div>

      {phase === "steps" && (
        <div className="mb-8 flex gap-1.5" aria-hidden>
          {practice.steps.map((_, i) => (
            <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-[hsl(var(--ps))]">
              <span
                className="block h-full origin-left rounded-full bg-[hsl(var(--p))] transition-transform duration-500"
                style={{ transform: `scaleX(${i <= step ? 1 : 0})` }}
              />
            </span>
          ))}
        </div>
      )}

      <div ref={headingRef} tabIndex={-1} className="flex-1 outline-none">
        {phase === "before" && (
          <CheckIn
            title={t("Optional: how do you feel before the practice?")}
            value={before}
            onPick={setBefore}
            cta={t("Start practice")}
            onContinue={() => setPhase("steps")}
            onSkip={() => {
              setBefore(undefined);
              setPhase("steps");
            }}
          >
            <JournalField value={journal} onChange={setJournal} />
            <p className="text-xs text-muted-foreground">{t("Your note is saved with your progress only when you finish the practice. Leaving now discards it. You can also add a note later in Progress.")}</p>
          </CheckIn>
        )}

        {phase === "steps" && (
          <div key={step} className="rise space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground" data-testid="text-step-counter">
              {t("Step {step} of {total}", { step: step + 1, total })}
            </p>
            <h2 className="text-4xl font-light leading-tight md:text-5xl" data-testid="text-step-title">
              {s.title}
            </h2>
            <p className="text-lg leading-relaxed text-foreground/85">{s.body}</p>
            {s.note && (
              <p className="rounded-2xl bg-[hsl(var(--ps))] px-4 py-3 text-sm text-foreground/80">{s.note}</p>
            )}
            {s.breathing && <Breather />}
          </div>
        )}

        {phase === "after" && (
          <CheckIn
            title={t("Optional: how do you feel after the practice?")}
            value={after}
            onPick={setAfter}
            cta={t("Finish practice")}
            onContinue={() => finish(after)}
            onSkip={() => finish(undefined)}
          />
        )}

        {phase === "done" && (
          <div className="rise space-y-6 py-6 text-center">
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[hsl(var(--ps))] text-[hsl(var(--p))]">
              <Check className="h-8 w-8" />
            </span>
            <h2 className="text-4xl font-light">{t("Microdose taken.")}</h2>
            <p className="mx-auto max-w-sm text-muted-foreground">
              {t("Whatever you noticed is enough. It's saved to your progress on this device.")}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/" data-testid="link-done-today" className="rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground">
                {t("Back to today")}
              </Link>
              <Link href="/progress" data-testid="link-done-progress" className="rounded-full border border-border bg-card px-5 py-2.5 text-sm">
                {t("See progress")}
              </Link>
            </div>
          </div>
        )}
        {saveError && <p role="alert" className="mt-4 text-sm text-destructive">{t("Couldn't save in this browser. Your text is still here. Please try again or copy it somewhere safe.")}</p>}
      </div>

      {phase === "steps" && (
        <div className="sticky mt-10 [bottom:max(1rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-3 rounded-full border border-border bg-card/95 p-1.5 shadow-md">
          <button
            type="button"
            onClick={() => (step === 0 ? setPhase("before") : setStep(step - 1))}
            data-testid="button-step-back"
            className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm hover:bg-muted"
          >
            <ArrowLeft className="h-4 w-4" /> {t("Back")}
          </button>
          <div className="flex gap-1.5">{practice.pillars.map((p) => <PillarTag key={p} pillar={p} className="hidden sm:inline-flex" />)}</div>
          <button
            type="button"
            onClick={() => (step < total - 1 ? setStep(step + 1) : setPhase("after"))}
            data-testid="button-step-next"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground"
          >
            {t(step < total - 1 ? "Next" : "Complete")} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
