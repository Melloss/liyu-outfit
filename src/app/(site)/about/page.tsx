"use client";

import Image from "next/image";
import { Gem, Scissors, Users } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { TELEGRAM_DM_URL } from "@/lib/constants";

export default function AboutPage() {
  const { t } = useLanguage();

  const values = [
    { icon: Gem, title: t.about.value1Title, body: t.about.value1Body },
    { icon: Scissors, title: t.about.value2Title, body: t.about.value2Body },
    { icon: Users, title: t.about.value3Title, body: t.about.value3Body },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-teal-950">
        <div className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-gold-500/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-20">
          <div className="text-center lg:text-left">
            <span className="glass inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
              {t.about.designerEyebrow}
            </span>
            <h1 className="mt-5 font-script text-5xl leading-[0.95] text-white sm:text-6xl">
              {t.about.designerName}
            </h1>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
              {t.about.designerRole}
            </p>
            <p className="mt-5 text-base font-medium leading-relaxed text-teal-100">
              {t.about.body1}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-teal-200">
              {t.about.body2}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-teal-200">
              {t.about.body3}
            </p>
          </div>

          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] shadow-2xl shadow-teal-950/40 lg:max-w-none">
            <Image
              src="/images/gallery/g09.jpg"
              alt="Lidya Girma, founder and designer of Liyu Outfit"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/15" />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-20">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] shadow-xl shadow-teal-900/10 lg:max-w-none">
            <Image
              src="/images/gallery/g05.jpg"
              alt="Liyu Outfit Habesha dress"
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover object-[50%_15%]"
            />
            <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-teal-900/10" />
          </div>

          <div className="text-center lg:text-left">
            <span className="inline-block rounded-full bg-teal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-teal-700">
              {t.about.eyebrow}
            </span>
            <h2 className="mt-5 font-script text-5xl leading-[0.95] text-teal-900 sm:text-6xl">
              {t.about.title}
            </h2>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-teal-600 sm:text-base lg:mx-0">
              {t.about.intro}
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-teal-950 py-16 sm:py-20">
        <div className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-gold-500/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="text-center font-script text-4xl text-white sm:text-5xl">
            {t.about.valuesTitle}
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {values.map(({ icon: Icon, title, body }) => (
              <div key={title} className="glass rounded-2xl p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-500/20">
                  <Icon className="h-6 w-6 text-gold-300" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-teal-100/85">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <h2 className="font-script text-4xl text-teal-900 sm:text-5xl">
            {t.about.ctaTitle}
          </h2>
          <p className="mt-3 text-sm text-teal-600 sm:text-base">
            {t.about.ctaBody}
          </p>
          <a
            href={TELEGRAM_DM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-block rounded-full bg-teal-700 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
          >
            {t.about.ctaButton}
          </a>
        </div>
      </section>
    </>
  );
}
