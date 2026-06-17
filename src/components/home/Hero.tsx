"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { HeroGallery } from "./HeroGallery";

export function Hero() {
  const { t } = useLanguage();
  const features = [t.hero.f1, t.hero.f2, t.hero.f3];

  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-gold-50 via-cream to-teal-50" />
      <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-gold-200/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/3 h-80 w-80 rounded-full bg-teal-200/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-24">
        {/* text column */}
        <div className="text-center lg:text-left">
          <h1 className="font-script text-6xl leading-[0.9] text-teal-900 sm:text-7xl xl:text-8xl">
            {t.hero.subtitle}
          </h1>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-teal-600 lg:mx-0">
            {t.hero.tagline}
          </p>

          <div className="mt-9 flex justify-center lg:justify-start">
            <a
              href="#shop"
              className="rounded-full bg-teal-800 px-8 py-3.5 text-sm font-semibold text-cream shadow-lg shadow-teal-900/20 transition-all hover:-translate-y-0.5 hover:bg-teal-900"
            >
              {t.hero.cta}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-teal-200/70 pt-6 lg:justify-start">
            {features.map((f, i) => (
              <div key={f} className="flex items-center gap-5">
                {i > 0 && (
                  <span className="hidden h-1 w-1 rounded-full bg-gold-500 sm:block" />
                )}
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-teal-500">
                  {f}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* cycling image gallery */}
        <HeroGallery />
      </div>
    </section>
  );
}
