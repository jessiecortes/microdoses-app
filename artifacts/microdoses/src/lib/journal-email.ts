import type { SessionRecord } from "./store";

export type EmailApp = "device" | "gmail" | "outlook";
export const DRAFT_URL_LIMIT = 1800;

// Only one address is allowed. Encoding below keeps journal text out of headers.
export function validEmailRecipient(value: string) {
  return value.length <= 254 &&
    /^[^\s@,;<>:"()[\]\\]+@[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?\.[A-Za-z]{2,}$/.test(value) &&
    value.split("@")[1].split(".").every((label) => /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/.test(label));
}

export function journalEmailBody(
  sessions: SessionRecord[],
  options: { introduction: string; locale: string; practiceName: (id: string) => string },
) {
  return [
    options.introduction,
    ...sessions.filter((s) => s.journal?.trim()).map((session) => [
      `${new Date(session.completedAt).toLocaleString(options.locale, {
        year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit",
      })} — ${options.practiceName(session.practiceId)}`,
      session.journal,
    ].join("\n")),
  ].join("\n\n────────────────────\n\n");
}

export function journalDraftUrl(app: EmailApp, recipient: string, subject: string, body: string) {
  if (!validEmailRecipient(recipient)) return null;
  const encode = encodeURIComponent;
  const url = (text: string) => {
    if (app === "gmail") {
      return `https://mail.google.com/mail/?view=cm&fs=1&to=${encode(recipient)}&su=${encode(subject)}&body=${encode(text)}`;
    }
    if (app === "outlook") {
      return `https://outlook.live.com/mail/0/deeplink/compose?to=${encode(recipient)}&subject=${encode(subject)}&body=${encode(text)}`;
    }
    return `mailto:${encode(recipient)}?subject=${encode(subject)}&body=${encode(text)}`;
  };
  const full = url(body);
  const needsPaste = full.length > DRAFT_URL_LIMIT;
  // Never silently truncate a journal or rely on large URL support.
  return { href: needsPaste ? url("") : full, needsPaste };
}
