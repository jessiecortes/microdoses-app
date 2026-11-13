import type { ReactNode } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { type Pillar, type Practice } from "@/lib/content";
import { useContent, useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function PillarTag({ pillar, className }: { pillar: Pillar; className?: string }) {
  const { PILLARS } = useContent();
  return (
    <span
      className={cn(
        `pillar-${pillar} inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.12em]`,
        className,
      )}
      style={{ background: "hsl(var(--ps))", color: "hsl(var(--p))" }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: "hsl(var(--p))" }} aria-hidden />
      {PILLARS[pillar].label}
    </span>
  );
}

export function PillarMark({ pillars, size = 44 }: { pillars: Pillar[]; size?: number }) {
  return (
    <span className="relative inline-block shrink-0" style={{ width: size, height: size }} aria-hidden>
      {pillars.map((p, i) => (
        <span
          key={p}
          className={`pillar-${p} absolute rounded-full`}
          style={{
            width: size * 0.72,
            height: size * 0.72,
            left: i === 0 ? 0 : size * 0.28,
            top: i === 0 ? 0 : size * 0.28,
            background: i === 0 ? "hsl(var(--p) / .85)" : "hsl(var(--p) / .55)",
            mixBlendMode: "multiply",
          }}
        />
      ))}
    </span>
  );
}

export function PracticeCard({ practice, footer }: { practice: Practice; footer?: ReactNode }) {
  const { t } = useLanguage();
  return (
    <Link
      href={`/practice/${practice.id}`}
      data-testid={`card-practice-${practice.id}`}
      className="group flex h-full flex-col gap-4 rounded-3xl border border-card-border bg-card/80 p-5 shadow-sm backdrop-blur transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <PillarMark pillars={practice.pillars} />
        <span className="text-xs text-muted-foreground">{practice.minutes}</span>
      </div>
      <div className="space-y-1.5">
        <h3 className="text-xl font-normal">{practice.name}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{practice.summary}</p>
      </div>
      <div className="mt-auto flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {practice.pillars.map((p) => (
            <PillarTag key={p} pillar={p} />
          ))}
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:translate-x-0.5">
          <ArrowRight className="h-4 w-4" />
          <span className="sr-only">{t("Start {name}", { name: practice.name })}</span>
        </span>
      </div>
      {footer}
    </Link>
  );
}

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <header className="rise mb-8 space-y-3">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{eyebrow}</p>
      <h1 className="text-4xl font-light leading-[1.05] md:text-5xl">{title}</h1>
      {children && <div className="max-w-xl text-base leading-relaxed text-muted-foreground">{children}</div>}
    </header>
  );
}

export function LocalNotice({ className }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <p className={cn("text-xs leading-relaxed text-muted-foreground", className)} data-testid="text-local-notice">
      {t("Review demo. Activity is saved only in this browser's local storage, is never sent anywhere, and is not seen or monitored by Raul Rojas. Not emergency care.")}{" "}
      <Link href="/about" className="underline underline-offset-2 hover:text-foreground">
        {t("Support and details")}
      </Link>
    </p>
  );
}
