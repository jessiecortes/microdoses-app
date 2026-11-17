import { useLanguage } from "@/lib/i18n";

export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();
  return (
    <div role="group" aria-label={language === "es" ? "Idioma" : "Language"} className="inline-flex shrink-0 gap-1 rounded-full border border-border bg-card/90 p-1 text-xs">
      {(["en", "es"] as const).map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={code === "en" ? "English" : "Español"}
          aria-pressed={language === code}
          onClick={() => setLanguage(code)}
          data-testid={`language-${code}`}
          className={`min-h-11 min-w-11 rounded-full px-3 transition-colors ${language === code ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
        >
          <span className="sm:hidden" aria-hidden>{code.toUpperCase()}</span>
          <span className="hidden sm:inline">{code === "en" ? "English" : "Español"}</span>
        </button>
      ))}
    </div>
  );
}
