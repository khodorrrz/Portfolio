import { LANG_LABELS } from "../../data/i18n.js";

export default function LanguageToggle({ lang, onCycle }) {
  return (
    <button
      className="lang-toggle"
      onClick={onCycle}
      type="button"
      aria-label={`Current language ${lang}, switch language`}
      title="Switch language"
    >
      {LANG_LABELS[lang]}
    </button>
  );
}
