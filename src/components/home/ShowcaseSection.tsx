"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { GALLERY_IMAGES } from "@/lib/gallery";
import { Lightbox } from "@/components/common/Lightbox";

export function ShowcaseSection() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden bg-teal-950 py-16 sm:py-20">
      <div className="pointer-events-none absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-teal-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <span className="glass inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
            {t.showcase.eyebrow}
          </span>
          <h2 className="mt-4 font-script text-4xl text-white sm:text-5xl">
            {t.showcase.title}
          </h2>
          <p className="mt-3 text-sm text-teal-200 sm:text-base">
            {t.showcase.tagline}
          </p>
        </div>

        {/* masonry-style columns so every photo shows at its full ratio */}
        <div className="mt-10 columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
          {GALLERY_IMAGES.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={clsx(
                "group relative mb-3 block w-full overflow-hidden rounded-2xl sm:mb-4",
              )}
            >
              <Image
                src={src}
                alt=""
                width={500}
                height={700}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-teal-950/0 transition-colors duration-300 group-hover:bg-teal-950/25" />
            </button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <Lightbox
          images={GALLERY_IMAGES}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onIndexChange={setActiveIndex}
        />
      )}
    </section>
  );
}
