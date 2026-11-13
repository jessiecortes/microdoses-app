import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import * as content from "./content";
import { es } from "./es";

export type Language = "en" | "es";
const KEY = "microdoses.language";
type Translate = (text: string, values?: Record<string, string | number>) => string;

export function translate(language: Language, text: string, values: Record<string, string | number> = {}) {
  const template = language === "es" ? es[text] ?? text : text;
  return template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));
}

function initialLanguage(): Language {
  try {
    return localStorage.getItem(KEY) === "es" ? "es" : "en";
  } catch {
    return "en";
  }
}

const LanguageContext = createContext<{
  language: Language;
  locale: string;
  setLanguage: (language: Language) => void;
  t: Translate;
}>({ language: "en", locale: "en-US", setLanguage: () => {}, t: (text, values) => translate("en", text, values) });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, updateLanguage] = useState<Language>(initialLanguage);
  const value = useMemo(() => ({
    language,
    locale: language === "es" ? "es" : "en-US",
    setLanguage: (next: Language) => {
      updateLanguage(next);
      try { localStorage.setItem(KEY, next); } catch { /* Choice still works for this visit. */ }
    },
    t: (text: string, values?: Record<string, string | number>) => translate(language, text, values),
  }), [language]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === KEY || event.key === null) updateLanguage(initialLanguage());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    const title = value.t("Microdoses of Well-being");
    document.title = title;
    const description = language === "es"
      ? "Prácticas breves de bienestar: Calma, Perspectiva y Fluir, basadas en el enfoque del psicólogo Raul Rojas. Demo para revisión; los datos permanecen en tu dispositivo."
      : "Brief wellbeing practices: Calm, Perspective and Flow, from psychologist Raul Rojas's framework. Review demo; saves stay on your device.";
    document.querySelectorAll<HTMLMetaElement>('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]').forEach((meta) => { meta.content = description; });
    document.querySelectorAll<HTMLMetaElement>('meta[property="og:title"],meta[name="twitter:title"]').forEach((meta) => { meta.content = title; });
  }, [language, value]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);

// Translate only display fields; identifiers, routes and saved records remain language-neutral.
export function useContent() {
  const { t } = useLanguage();
  return useMemo(() => {
    const PRACTICES = content.PRACTICES.map((p) => ({
      ...p, name: t(p.name), minutes: t(p.minutes), summary: t(p.summary), when: t(p.when),
      steps: p.steps.map((s) => ({ ...s, title: t(s.title), body: t(s.body), note: s.note ? t(s.note) : undefined })),
    }));
    const PILLARS = Object.fromEntries(Object.entries(content.PILLARS).map(([id, p]) => [id, { label: t(p.label), line: t(p.line) }])) as typeof content.PILLARS;
    return {
      PRACTICES, PILLARS,
      WEEK: content.WEEK.map((d) => ({ ...d, day: t(d.day), short: t(d.short), title: t(d.title), focus: t(d.focus), how: t(d.how) })),
      MOODS: content.MOODS.map((m) => ({ ...m, label: t(m.label), hint: t(m.hint) })),
      CHECKIN_SCALE: content.CHECKIN_SCALE.map((s) => ({ ...s, label: t(s.label) })),
      getPractice: (id: string) => PRACTICES.find((p) => p.id === id),
    };
  }, [t]);
}
