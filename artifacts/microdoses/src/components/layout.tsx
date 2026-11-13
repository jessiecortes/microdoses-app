import type { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Sun, Library, CalendarDays, Sprout, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";
import { LanguageSwitch } from "./language-switch";

const NAV = [
  { href: "/", label: "Today", icon: Sun },
  { href: "/practices", label: "Practices", icon: Library },
  { href: "/week", label: "Week", icon: CalendarDays },
  { href: "/progress", label: "Progress", icon: Sprout },
  { href: "/about", label: "About", icon: Info },
];

export function Logo() {
  const { t } = useLanguage();
  return (
    <Link href="/" className="flex items-center gap-2.5" data-testid="link-home-logo">
      <span className="relative h-8 w-8" aria-hidden>
        <span className="absolute left-0 top-0 h-5 w-5 rounded-full" style={{ background: "hsl(var(--calm) / .85)" }} />
        <span className="absolute right-0 top-1 h-4 w-4 rounded-full" style={{ background: "hsl(var(--persp) / .7)" }} />
        <span className="absolute bottom-0 left-2 h-4 w-4 rounded-full" style={{ background: "hsl(var(--flow) / .7)" }} />
      </span>
      <span className="leading-none">
        <span className="block font-display text-[17px] italic">{t("Microdoses")}</span>
        <span className="block text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{t("of well-being")}</span>
      </span>
    </Link>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  const [loc] = useLocation();
  const active = (href: string) => (href === "/" ? loc === "/" : loc.startsWith(href));
  const immersive = loc.startsWith("/practice/");

  return (
    <div className="min-h-[100dvh] md:flex">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-card focus:px-4 focus:py-2">
        {t("Skip to content")}
      </a>
      <aside className="sticky top-0 hidden h-[100dvh] w-60 shrink-0 flex-col justify-between border-r border-sidebar-border/70 bg-sidebar/60 px-5 py-7 backdrop-blur md:flex">
        <div className="space-y-10">
          <Logo />
          <nav aria-label={t("Main")} className="space-y-1">
            {NAV.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                data-testid={`link-nav-${label.toLowerCase()}`}
                aria-current={active(href) ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm transition-colors",
                  active(href) ? "bg-primary text-primary-foreground shadow-sm" : "text-foreground/75 hover:bg-sidebar-accent/70 hover:text-foreground",
                )}
              >
                <Icon className="h-4 w-4" />
                {t(label)}
              </Link>
            ))}
          </nav>
        </div>
        <div className="space-y-4">
          <LanguageSwitch />
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            {t("A framework by psychologist Raul Rojas. Review demo; saves stay on this device.")}
          </p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border/60 bg-background/80 px-5 py-3 backdrop-blur md:hidden">
            <Logo />
            <LanguageSwitch />
          </header>
        <main id="main" className={cn("mx-auto w-full max-w-5xl flex-1 px-5 pt-8 md:px-10 md:pt-12", immersive ? "pb-10" : "pb-32 md:pb-16")}>
          {children}
        </main>
      </div>

      {!immersive && (
        <nav
          aria-label={t("Main")}
          className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-5 rounded-[1.75rem] border border-border/70 bg-card/90 p-1.5 shadow-lg backdrop-blur md:hidden"
        >
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              data-testid={`link-tab-${label.toLowerCase()}`}
              aria-current={active(href) ? "page" : undefined}
              className={cn(
                "flex flex-col items-center gap-1 rounded-3xl py-2 text-[10.5px] transition-colors",
                active(href) ? "bg-primary text-primary-foreground" : "text-foreground/65",
              )}
            >
              <Icon className="h-[18px] w-[18px]" />
              {t(label)}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
