import { type Pillar } from "@/lib/content";
import { useContent, useLanguage } from "@/lib/i18n";
import { PageHeader, PillarMark } from "@/components/bits";

export default function About() {
  const { t } = useLanguage();
  const { PILLARS } = useContent();
  return (
    <div className="space-y-10">
      <PageHeader eyebrow={t("About")} title={t("A small refuge, not another task.")}>
        {t('Microdoses of Well-being offers brief practices, usually one to two minutes, to reconnect with your body, your thoughts and your everyday life. Here, "microdose" simply means a brief wellbeing practice.')}
      </PageHeader>

      <section id="support" className="rise rise-1 rounded-[2rem] border-2 border-[hsl(var(--destructive)/.35)] bg-card p-6 md:p-8" aria-labelledby="support-h" data-testid="section-support">
        <h2 id="support-h" className="text-2xl font-light">{t("If you need support now")}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t("This app is not emergency care and no one monitors it.")}</p>
        <ul className="mt-5 space-y-3 text-[15px]">
          <li><strong className="font-medium">{t("In immediate danger:")}</strong>{t(" contact your local emergency services.")}</li>
          <li><strong className="font-medium">{t("In the US or Canada:")}</strong>{t(" call or text ")}<a href="tel:988" className="underline underline-offset-2" data-testid="link-988">988</a>{t(" for the Suicide & Crisis Lifeline.")}</li>
          <li><strong className="font-medium">{t("Elsewhere:")}</strong>{t(" contact your local crisis line or emergency service.")}</li>
        </ul>
      </section>

      <section className="rise rise-2 space-y-4">
        <h2 className="text-2xl font-light">{t("The method")}</h2>
        <p className="max-w-xl text-muted-foreground">
          {t("The framework of three pillars is by psychologist Raul Rojas. The clinical content in this demo is awaiting his review and approval.")}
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
          {t("These practices are a gentle complement to everyday life. They are not a diagnosis, treatment or a substitute for professional care, and they don't promise any particular result.")}
        </p>
      </section>

      <section className="rise rise-3 grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <h2 className="text-2xl font-light">{t("About this demo")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("This is a review version, not a secure clinical record. Practices, check-ins and journal notes are saved in this browser. You can explicitly choose journal entries to share through your email app; nothing is sent automatically. Your email provider handles anything you share. Raul Rojas does not monitor this app or provide urgent help through it. Anyone with access to this browser could read your entries. Avoid identifying or sensitive details, especially on shared devices. Clearing browser data removes your entries; they are not backed up.")}
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-light">{t("Your data, your device")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("You can remove everything at any time from the Progress page, or by clearing this site's data in your browser. Using another browser or device starts fresh.")}
          </p>
        </div>
      </section>
    </div>
  );
}
