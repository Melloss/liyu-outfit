"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { Lang } from "@/lib/i18n/translations";
import clsx from "clsx";

const OPTIONS: { value: Lang; label: string }[] = [
  { value: "en", label: "EN" },
  { value: "am", label: "አማ" },
];

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="inline-flex items-center rounded-full border border-teal-200 bg-white p-0.5 text-xs font-medium">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => setLang(option.value)}
          className={clsx(
            "rounded-full px-2.5 py-1 transition-colors",
            lang === option.value
              ? "bg-teal-700 text-white"
              : "text-teal-700 hover:bg-teal-50",
          )}
          aria-pressed={lang === option.value}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
