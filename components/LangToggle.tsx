"use client";

import { useI18n, type Lang } from "@/lib/i18n";

const LANGS: Lang[] = ["id", "en"];

export function LangToggle() {
  const { lang, setLang, d } = useI18n();
  return (
    <div
      role="group"
      aria-label={d.a11y.langLabel}
      className="flex items-center rounded-full border border-sand/70 p-0.5"
    >
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
            lang === l ? "bg-ink text-paper" : "text-ink/50 hover:text-ink"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
