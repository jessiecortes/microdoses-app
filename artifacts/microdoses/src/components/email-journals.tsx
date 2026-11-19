import { useEffect, useId, useState } from "react";
import { Mail } from "lucide-react";
import { useContent, useLanguage } from "@/lib/i18n";
import type { SessionRecord } from "@/lib/store";
import { journalDraftUrl, journalEmailBody, validEmailRecipient, type EmailApp } from "@/lib/journal-email";

export function EmailJournals({ sessions }: { sessions: SessionRecord[] }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const journals = sessions.filter((s) => s.journal?.trim());
  if (!journals.length) return null;

  return (
    <section className="rounded-3xl border border-card-border bg-card/80 p-5">
      <button
        type="button"
        className="flex min-h-11 w-full items-center gap-3 text-left text-primary"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="email-journals-panel"
        data-testid="button-email-journals"
      >
        <Mail className="h-5 w-5 shrink-0" aria-hidden />
        <span className="flex-1 font-medium">{t("Email journal entries to Raul")}</span>
        <span aria-hidden>{open ? "−" : "+"}</span>
      </button>
      {open && <JournalEmailComposer journals={journals} />}
    </section>
  );
}

function JournalEmailComposer({ journals }: { journals: SessionRecord[] }) {
  const { t, locale } = useLanguage();
  const { getPractice } = useContent();
  const id = useId();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [recipient, setRecipient] = useState("");
  const [app, setApp] = useState<EmailApp>("device");
  const [confirmation, setConfirmation] = useState("");
  const [copied, setCopied] = useState("");
  const [copyError, setCopyError] = useState(false);
  const [opened, setOpened] = useState(false);
  const selected = journals.filter((s) => selectedIds.includes(s.id));
  const practiceName = (practiceId: string) => getPractice(practiceId)?.name ?? t("Practice");
  const subject = t("My journal entries — Microdoses of Well-being");
  const body = journalEmailBody(selected, {
    introduction: t("Hello Raul,\n\nI chose to share these journal entries with you."),
    locale,
    practiceName,
  });
  const address = recipient.trim();
  const draft = journalDraftUrl(app, address, subject, body);
  // Consent is tied to the exact content, recipient and application being shared.
  const fingerprint = JSON.stringify([selected, address, app, body, subject]);
  const confirmed = confirmation === fingerprint;
  const canOpen = selected.length > 0 && draft !== null && confirmed;

  useEffect(() => {
    // A previous approval must not revive if details change and later change back.
    setConfirmation("");
    setOpened(false);
  }, [fingerprint]);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(body);
      setCopied(body);
      setCopyError(false);
    } catch {
      setCopied("");
      setCopyError(true);
    }
  }

  return (
    <div id="email-journals-panel" className="mt-4 space-y-5 border-t border-border pt-5">
      <p className="text-sm text-muted-foreground">{t("Choose only the notes you want to share. Enter the email address Raul gave you each time; we do not save or verify it.")}</p>
      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-medium">{t("Choose journal entries")}</legend>
        <div className="flex flex-wrap gap-4 text-sm">
          <button type="button" className="min-h-11 text-primary underline underline-offset-4" onClick={() => setSelectedIds(journals.map((s) => s.id))} data-testid="button-select-all-journals">{t("Select all")}</button>
          <button type="button" className="min-h-11 text-muted-foreground underline underline-offset-4" onClick={() => setSelectedIds([])}>{t("Select none")}</button>
        </div>
        <div className="max-h-64 space-y-2 overflow-y-auto rounded-2xl border border-border p-2">
          {journals.map((session) => (
            <label key={session.id} className="flex cursor-pointer items-start gap-3 rounded-xl p-3 hover:bg-muted">
              <input
                type="checkbox"
                className="mt-1 h-5 w-5 shrink-0 accent-primary"
                checked={selectedIds.includes(session.id)}
                onChange={(event) => setSelectedIds((ids) => event.target.checked ? [...ids, session.id] : ids.filter((value) => value !== session.id))}
                data-testid={`checkbox-email-${session.id}`}
              />
              <span className="min-w-0">
                <span className="block text-sm font-medium">{practiceName(session.practiceId)}</span>
                <span className="block text-xs text-muted-foreground">{new Date(session.completedAt).toLocaleString(locale)}</span>
                <span className="mt-1 block break-words text-sm">{session.journal!.slice(0, 100)}{session.journal!.length > 100 ? "…" : ""}</span>
              </span>
            </label>
          ))}
        </div>
        <p className="text-xs text-muted-foreground" aria-live="polite">{t("{count} journal entries selected", { count: selected.length })}</p>
      </fieldset>

      <div className="space-y-2">
        <label htmlFor={`${id}-recipient`} className="block text-sm font-medium">{t("Confirm Raul's email address")}</label>
        <input
          id={`${id}-recipient`}
          type="email"
          inputMode="email"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          required
          value={recipient}
          onChange={(event) => setRecipient(event.target.value)}
          aria-describedby={`${id}-recipient-hint`}
          aria-invalid={recipient !== "" && !validEmailRecipient(address)}
          className="min-h-11 w-full rounded-xl border border-border bg-background px-3 text-base"
          data-testid="input-email-recipient"
        />
        <p id={`${id}-recipient-hint`} className="text-xs text-muted-foreground">{t("Type one complete email address. Double-check it before sharing personal information.")}</p>
        {recipient !== "" && !validEmailRecipient(address) && <p role="alert" className="text-sm text-destructive">{t("Enter one valid email address.")}</p>}
      </div>

      <div className="space-y-2">
        <label htmlFor={`${id}-app`} className="block text-sm font-medium">{t("Open draft with")}</label>
        <select id={`${id}-app`} value={app} onChange={(event) => setApp(event.target.value as EmailApp)} className="min-h-11 w-full rounded-xl border border-border bg-background px-3 text-base" data-testid="select-email-app">
          <option value="device">{t("Device email app")}</option>
          <option value="gmail">{t("Gmail in browser")}</option>
          <option value="outlook">{t("Outlook in browser")}</option>
        </select>
        <p className="text-xs text-muted-foreground">{t("Your device chooses the installed email app or shows an app chooser. Gmail and Outlook open in a new browser tab and may require sign-in.")}</p>
      </div>

      {selected.length > 0 && (
        <div className="space-y-2">
          <label htmlFor={`${id}-preview`} className="block text-sm font-medium">{t("Review the message")}</label>
          <p className="break-words text-xs text-muted-foreground">{t("Subject")}: {subject}</p>
          <textarea id={`${id}-preview`} readOnly value={body} rows={7} className="w-full resize-y rounded-2xl border border-border bg-background p-3 text-base leading-relaxed" data-testid="text-email-preview" />
          <button type="button" onClick={copyMessage} className="min-h-11 rounded-full border border-border px-4 py-2 text-sm" data-testid="button-copy-journals">{t("Copy message")}</button>
          {copied === body && <p role="status" className="text-xs text-muted-foreground">{t("Message copied. Paste it into your email draft if needed.")}</p>}
          {copyError && <p role="alert" className="text-sm text-destructive">{t("Copy was unavailable. Select and copy the message above manually.")}</p>}
        </div>
      )}

      <p className="rounded-2xl bg-muted p-4 text-sm">{t("Email may contain sensitive information and is not a secure clinical messaging channel. Your chosen email service will handle the draft. This app does not send email, confirm delivery, or monitor replies. Do not use this for urgent help.")}</p>
      <label className="flex cursor-pointer items-start gap-3 text-sm">
        <input type="checkbox" checked={confirmed} onChange={(event) => setConfirmation(event.target.checked ? fingerprint : "")} className="mt-1 h-5 w-5 shrink-0 accent-primary" data-testid="checkbox-confirm-email" />
        <span>{t("I checked the recipient and selected entries, and I choose to share this information by email.")}</span>
      </label>
      {draft?.needsPaste && selected.length > 0 && (
        <p role="status" className="text-sm text-muted-foreground">{t("This message is too long to safely include in an email link. Copy the full message above, open the draft, then paste it. No journal text will be included automatically.")}</p>
      )}
      <div>
        {canOpen ? (
          <a
            href={draft!.href}
            target={app === "device" ? undefined : "_blank"}
            rel="noopener noreferrer"
            onClick={() => setOpened(true)}
            className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground"
            data-testid="link-open-email-draft"
          >{t(draft!.needsPaste ? "Open draft, then paste message" : "Open email draft")}</a>
        ) : (
          <button type="button" disabled className="min-h-11 rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground opacity-40">{t("Open email draft")}</button>
        )}
        <p className="mt-2 text-xs text-muted-foreground">{t("Nothing is sent automatically. Review the draft and press Send yourself. If no app opens or the text is missing, copy the message above and paste it into your preferred email app.")}</p>
        {opened && <p role="status" className="mt-2 text-sm text-muted-foreground">{t("Email handoff requested, not sent. Your journal remains saved here.")}</p>}
      </div>
    </div>
  );
}
