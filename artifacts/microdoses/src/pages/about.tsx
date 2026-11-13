import { PILLARS, type Pillar } from "@/lib/content";
import { PageHeader, PillarMark } from "@/components/bits";

export default function About() {
  return (
    <div className="space-y-10">
      <PageHeader eyebrow="About" title="A small refuge, not another task.">
        Microdoses of Well-being offers brief practices, usually one to two minutes, to reconnect with your body, your thoughts and your everyday life. Here, "microdose" simply means a brief wellbeing practice.
      </PageHeader>

      <section id="support" className="rise rise-1 rounded-[2rem] border-2 border-[hsl(var(--destructive)/.35)] bg-card p-6 md:p-8" aria-labelledby="support-h" data-testid="section-support">
        <h2 id="support-h" className="text-2xl font-light">If you need support now</h2>
        <p className="mt-2 text-sm text-muted-foreground">This app is not emergency care and no one monitors it.</p>
        <ul className="mt-5 space-y-3 text-[15px]">
          <li><strong className="font-medium">In immediate danger:</strong> contact your local emergency services.</li>
          <li><strong className="font-medium">In the US or Canada:</strong> call or text <a href="tel:988" className="underline underline-offset-2" data-testid="link-988">988</a> for the Suicide &amp; Crisis Lifeline.</li>
          <li><strong className="font-medium">Elsewhere:</strong> contact your local crisis line or emergency service.</li>
        </ul>
      </section>

      <section className="rise rise-2 space-y-4">
        <h2 className="text-2xl font-light">The method</h2>
        <p className="max-w-xl text-muted-foreground">
          The framework of three pillars is by psychologist Raul Rojas. The clinical content in this demo is awaiting his review and approval.
        </p>
        <div className="grid gap-3 md:grid-cols-3">
          {(Object.keys(PILLARS) as Pillar[]).map((p) => (
            <div key={p} className={`pillar-${p} rounded-3xl p-5`} style={{ background: "hsl(var(--ps))" }}>
              <PillarMark pillars={[p]} size={32} />
              <h3 className="mt-4 text-xl">{PILLARS[p].label}</h3>
              <p className="mt-1 text-sm text-foreground/75">{PILLARS[p].line}</p>
            </div>
          ))}
        </div>
        <p className="max-w-xl text-sm text-muted-foreground">
          These practices are a gentle complement to everyday life. They are not a diagnosis, treatment or a substitute for professional care, and they don't promise any particular result.
        </p>
      </section>

      <section className="rise rise-3 grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <h2 className="text-2xl font-light">About this demo</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            This is a review version. There are no accounts and no server. Completed practices and optional check-ins are stored only in your browser's local storage on this device. Nothing is shared with or seen by Raul Rojas, and no free-text notes are ever collected.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-light">Your data, your device</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            You can remove everything at any time from the Progress page, or by clearing this site's data in your browser. Using another browser or device starts fresh.
          </p>
        </div>
      </section>
    </div>
  );
}
