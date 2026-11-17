import "./_group.css";
import { Sun, Library, CalendarDays, Sprout, Info, ArrowRight } from "lucide-react";

// Extracted from artifacts/microdoses/src/components/layout.tsx (mobile chrome) with routing/i18n stubbed.
const NAV = [
  { href: "/", label: "Today", icon: Sun },
  { href: "/practices", label: "Practices", icon: Library },
  { href: "/week", label: "Week", icon: CalendarDays },
  { href: "/progress", label: "Progress", icon: Sprout },
  { href: "/about", label: "About", icon: Info },
];
const cn = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2.5">
      <span className="relative h-8 w-8" aria-hidden>
        <span className="absolute left-0 top-0 h-5 w-5 rounded-full" style={{ background: "hsl(var(--calm) / .85)" }} />
        <span className="absolute right-0 top-1 h-4 w-4 rounded-full" style={{ background: "hsl(var(--persp) / .7)" }} />
        <span className="absolute bottom-0 left-2 h-4 w-4 rounded-full" style={{ background: "hsl(var(--flow) / .7)" }} />
      </span>
      <span className="leading-none">
        <span className="block font-display text-[17px] italic">Microdoses</span>
        <span className="block text-[10px] uppercase tracking-[0.22em] text-[hsl(var(--muted-foreground))]">of well-being</span>
      </span>
    </a>
  );
}

function LanguageSwitch() {
  return (
    <div className="inline-flex shrink-0 gap-1 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card)/.9)] p-1 text-xs">
      {["English", "Español"].map((l, i) => (
        <button key={l} className={`min-h-9 rounded-full px-3 ${i === 0 ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]" : ""}`}>{l}</button>
      ))}
    </div>
  );
}

export default function Current() {
  return (
    <div className="md-root relative">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[hsl(var(--border)/.6)] bg-[hsl(var(--background)/.8)] px-5 py-3 backdrop-blur">
        <Logo />
        <LanguageSwitch />
      </header>
      <main className="mx-auto w-full max-w-5xl px-5 pb-32 pt-8 space-y-12">
        <section className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[hsl(var(--muted-foreground))]">Monday · June 9</p>
          <h1 className="text-[2.6rem] font-light leading-[1.02]">Good morning.<br /><span className="italic text-[hsl(var(--primary))]">A minute is enough.</span></h1>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">Nothing to catch up on. Start whenever it suits you.</p>
        </section>
        <section className="space-y-4">
          <h2 className="text-2xl font-light">Today's plan</h2>
          <div className="relative overflow-hidden rounded-[2rem] bg-[hsl(var(--primary))] p-6 text-[hsl(var(--primary-foreground))]">
            <span aria-hidden className="drift absolute -right-16 -top-16 h-56 w-56 rounded-full" style={{ background: "hsl(var(--accent) / .45)" }} />
            <span aria-hidden className="drift absolute -bottom-20 right-24 h-40 w-40 rounded-full" style={{ background: "hsl(var(--persp) / .5)" }} />
            <div className="relative space-y-3">
              <h3 className="text-3xl font-light">Arrive in the body</h3>
              <p className="opacity-80">Three slow breaths before your first message.</p>
              <span className="inline-flex items-center gap-2 rounded-full bg-[hsl(var(--background))] px-5 py-2.5 text-sm font-medium text-[hsl(var(--foreground))]">Start Calm <ArrowRight className="h-4 w-4" /></span>
            </div>
          </div>
        </section>
      </main>
      <nav className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-5 rounded-[1.75rem] border border-[hsl(var(--border)/.7)] bg-[hsl(var(--card)/.9)] p-1.5 shadow-lg backdrop-blur">
        {NAV.map(({ href, label, icon: Icon }) => (
          <a key={href} href="#" className={cn("flex flex-col items-center gap-1 rounded-3xl py-2 text-[10.5px]", href === "/" ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]" : "opacity-65")}>
            <Icon className="h-[18px] w-[18px]" />{label}
          </a>
        ))}
      </nav>
    </div>
  );
}
