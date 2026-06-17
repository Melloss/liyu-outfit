"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { TELEGRAM_DM_URL } from "@/lib/constants";
import { TelegramIcon } from "@/components/icons/TelegramIcon";

export function CtaBand() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-teal-900">
      <Image
        src="/images/gallery/g09.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[50%_30%] opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-teal-950/80 via-teal-900/85 to-teal-950/90" />

      <div className="relative mx-auto max-w-2xl px-4 py-16 text-center sm:py-20">
        <span className="inline-block rounded-full bg-gold-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
          {t.cta.eyebrow}
        </span>
        <h2 className="mt-5 font-script text-5xl text-white sm:text-6xl">
          {t.cta.title}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm text-teal-100 sm:text-base">
          {t.cta.text}
        </p>
        <a
          href={TELEGRAM_DM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold text-teal-950 transition-all hover:-translate-y-0.5 hover:bg-gold-400"
        >
          <TelegramIcon className="h-4 w-4" />
          {t.cta.button}
        </a>
      </div>
    </section>
  );
}
