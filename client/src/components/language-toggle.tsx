import { useI18n } from "@/lib/i18n";
import { Globe } from "lucide-react";

export function LanguageToggle() {
  const { lang, setLang } = useI18n();

  return (
    <button
      onClick={() => setLang(lang === "de" ? "en" : "de")}
      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-sm font-medium text-gray-600 transition-colors shadow-sm"
      data-testid="button-language-toggle"
      title={lang === "de" ? "Switch to English" : "Auf Deutsch wechseln"}
    >
      <Globe className="w-3.5 h-3.5" />
      <span className="uppercase">{lang === "de" ? "EN" : "DE"}</span>
    </button>
  );
}
