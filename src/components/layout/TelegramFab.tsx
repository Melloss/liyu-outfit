"use client";

import { TELEGRAM_DM_URL } from "@/lib/constants";
import { TelegramIcon } from "@/components/icons/TelegramIcon";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function TelegramFab() {
  const { t } = useLanguage();

  return (
    <a
      href={TELEGRAM_DM_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.hero.contact}
      title={t.hero.contact}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#229ED9] text-white shadow-lg shadow-teal-900/20 transition-transform hover:scale-105 active:scale-95 sm:bottom-7 sm:right-7"
    >
      <TelegramIcon className="h-7 w-7" />
    </a>
  );
}
