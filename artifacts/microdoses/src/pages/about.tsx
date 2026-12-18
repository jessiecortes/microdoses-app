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

      <section className="rise rounded-3xl border border-card-border bg-card/85 p-5 sm:p-7" aria-labelledby="orientation-h" data-testid="section-orientation">
        <h2 id="orientation-h" className="font-display text-2xl font-light">{t("For good days and hard days")}</h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
          {t("The aim is to make a little room to notice your body, thoughts, and everyday moments. You do not need to be distressed to use a practice; you can also pause to enjoy or appreciate something that is already going well.")}
        </p>
        <h3 className="mt-6 text-lg font-medium">{t("A simple way to begin")}</h3>
        <ol className="mt-3 space-y-3 text-sm leading-relaxed text-foreground/80">
          <li><strong>{t("1. Choose or skip:")}</strong> {t("Pick how you are arriving, including feeling good, or skip the mood prompt. It only suggests a practice and is not saved.")}</li>
          <li><strong>{t("2. Try a practice:")}</strong> {t("Choose a short guided practice from Today, Practices, or the weekly plan. Follow it at your own pace; you can stop at any time.")}</li>
          <li><strong>{t("3. Reflect if you want:")}</strong> {t("Optional check-ins and journal notes are not tests or scores. Progress is a quiet record, not a target.")}</li>
        </ol>
        <p className="mt-4 text-xs text-muted-foreground">
          {t("These practices are invitations for everyday wellbeing, not a diagnosis or treatment.")}
        </p>
      </section>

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
