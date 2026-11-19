import { useId, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { updateJournal, type SessionRecord } from "@/lib/store";

export function JournalField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const { t } = useLanguage();
  const id = useId();
  return (
    <div className="space-y-3 rounded-3xl border border-border bg-card/80 p-5 text-left">
      <div>
        <p className="mb-1 text-xs uppercase tracking-widest text-muted-foreground">{t("Optional journal")}</p>
        <label htmlFor={id} className="font-display text-2xl font-light">{t("What brought you here today?")}</label>
        <p id={`${id}-hint`} className="mt-2 text-sm text-muted-foreground">{t("You might write about what happened, how you felt, or what you needed in that moment. A few words are enough.")}</p>
      </div>
      <textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        maxLength={2000}
        rows={4}
        aria-describedby={`${id}-hint ${id}-privacy`}
        data-testid="input-journal"
        placeholder={t("I came here because…")}
        className="w-full resize-y rounded-2xl border border-border bg-background p-3 text-base leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-primary"
      />
      <div className="flex items-start justify-between gap-3 text-xs text-muted-foreground">
        <p id={`${id}-privacy`}>{t("Saved in this browser. You can choose to share notes by email from Progress. Anyone with access to this browser could read them. Avoid identifying details; this is not a secure clinical record.")}</p>
        <span className="shrink-0 tabular-nums" aria-label={t("{count} of 2000 characters", { count: value.length })}>{value.length}/2000</span>
      </div>
    </div>
  );
}

export function SavedJournal({ session }: { session: SessionRecord }) {
  const { t } = useLanguage();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(session.journal ?? "");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState(false);
  const [saved, setSaved] = useState(false);

  function save(next: string) {
    try {
      updateJournal(session.id, next);
      setEditing(false);
      setConfirmDelete(false);
      setError(false);
      setSaved(true);
    } catch {
      setError(true);
      setSaved(false);
    }
  }

  return (
    <div className="mt-3 space-y-3 border-t border-border pt-3">
      {editing ? (
        <>
          <JournalField value={value} onChange={setValue} />
          <div className="flex gap-3">
            <button type="button" onClick={() => save(value)} className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground" data-testid="button-save-journal">{t("Save journal")}</button>
            <button type="button" onClick={() => { setEditing(false); setError(false); }} className="rounded-full border border-border px-4 py-2 text-sm">{t("Cancel")}</button>
          </div>
        </>
      ) : (
        <>
          {session.journal && (
            <div>
              <p className="mb-1 text-xs font-medium text-muted-foreground">{t("What brought you here today?")}</p>
              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed" data-testid="text-saved-journal">{session.journal}</p>
            </div>
          )}
          <div className="flex flex-wrap gap-4 text-sm">
            <button type="button" onClick={() => { setValue(session.journal ?? ""); setEditing(true); setSaved(false); }} className="text-primary underline underline-offset-4" data-testid="button-edit-journal">{t(session.journal ? "Edit journal" : "Add a journal note")}</button>
            {session.journal && <button type="button" onClick={() => { setConfirmDelete(true); setSaved(false); }} className="text-muted-foreground underline underline-offset-4" data-testid="button-delete-journal">{t("Delete journal")}</button>}
          </div>
        </>
      )}
      {confirmDelete && !editing && (
        <div className="space-y-2 rounded-2xl bg-muted p-3">
          <p className="text-sm">{t("Delete this journal note? This cannot be undone. Your practice and check-ins will stay.")}</p>
          <div className="flex gap-4 text-sm">
            <button type="button" onClick={() => save("")} className="rounded-full bg-destructive px-3 py-2 text-destructive-foreground" data-testid="button-confirm-delete-journal">{t("Delete journal")}</button>
            <button type="button" onClick={() => setConfirmDelete(false)}>{t("Keep it")}</button>
          </div>
        </div>
      )}
      {error && <p role="alert" className="text-sm text-destructive">{t("Couldn't save in this browser. Your text is still here. Please try again or copy it somewhere safe.")}</p>}
      {saved && <p role="status" className="text-xs text-muted-foreground">{t("Journal updated on this browser.")}</p>}
    </div>
  );
}
