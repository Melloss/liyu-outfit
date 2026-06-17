"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/gallery";
import { Lightbox } from "@/components/common/Lightbox";

// IMG_7609 -> g12 -> array index 11. Stays fixed in the centre.
const CENTER_INDEX = 11;

const POOL = GALLERY_IMAGES.map((_, i) => i).filter((i) => i !== CENTER_INDEX);

// Satellite frame placement around the static centre card.
const FRAMES = [
  "left-0 top-1 w-[32%] rotate-[-6deg] z-10",
  "right-0 top-[5%] w-[29%] rotate-[5deg] z-10",
  "bottom-0 left-[2%] w-[31%] rotate-[4deg] z-20",
  "bottom-[4%] right-0 w-[30%] rotate-[-5deg] z-20",
  "bottom-[-3%] left-1/2 -translate-x-1/2 w-[26%] rotate-[2deg] z-0 hidden sm:block",
];

// Deterministic, evenly-spaced starting selection so the server-rendered HTML
// matches the client's first paint (no hydration mismatch). The interval below
// then randomises on the client only.
const START = FRAMES.map(
  (_, k) => POOL[Math.floor((k * POOL.length) / FRAMES.length)],
);

export function HeroGallery() {
  const [current, setCurrent] = useState<number[]>(START);
  const [prev, setPrev] = useState<(number | null)[]>(() =>
    FRAMES.map(() => null),
  );
  const [lightbox, setLightbox] = useState<number | null>(null);
  const turn = useRef(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((cur) => {
        const j = turn.current % FRAMES.length;
        turn.current += 1;
        // images already on screen (every visible photo must be unique)
        const used = new Set<number>([CENTER_INDEX, ...cur]);
        const candidates = POOL.filter((i) => !used.has(i));
        if (candidates.length === 0) return cur;
        const next = candidates[Math.floor(Math.random() * candidates.length)];
        setPrev((p) => {
          const np = [...p];
          np[j] = cur[j];
          return np;
        });
        const nc = [...cur];
        nc[j] = next;
        return nc;
      });
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto h-[28rem] w-full max-w-lg sm:h-[36rem] lg:h-[46rem] lg:max-w-none">
      {/* decorative dashed ring + dot */}
      <div className="absolute left-1/2 top-1/2 h-[60%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-gold-300/50" />
      <div className="absolute right-[6%] top-[8%] h-3 w-3 rounded-full bg-gold-400/70" />

      {/* satellites */}
      {FRAMES.map((cls, j) => (
        <button
          key={j}
          type="button"
          onClick={() => setLightbox(current[j])}
          aria-label="View design"
          className={`group absolute aspect-[3/4] overflow-hidden rounded-2xl border-4 border-cream shadow-xl ${cls}`}
        >
          {prev[j] !== null && prev[j] !== current[j] && (
            <Image
              key={`p-${prev[j]}`}
              src={GALLERY_IMAGES[prev[j] as number]}
              alt=""
              fill
              sizes="22vw"
              className="object-cover"
            />
          )}
          <Image
            key={`c-${current[j]}`}
            src={GALLERY_IMAGES[current[j]]}
            alt="Liyu Outfit design"
            fill
            sizes="22vw"
            className="animate-hero-fade object-cover"
          />
          <span className="absolute inset-0 bg-teal-950/0 transition-colors duration-300 group-hover:bg-teal-950/20" />
        </button>
      ))}

      {/* static centre card */}
      <button
        type="button"
        onClick={() => setLightbox(CENTER_INDEX)}
        aria-label="View design"
        className="group absolute left-1/2 top-1/2 z-30 aspect-[3/4] w-[56%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.75rem] border-[6px] border-cream shadow-2xl shadow-teal-900/30"
      >
        <Image
          src={GALLERY_IMAGES[CENTER_INDEX]}
          alt="Liyu Outfit signature design"
          fill
          priority
          sizes="(max-width: 1024px) 50vw, 30vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="pointer-events-none absolute inset-0 rounded-[1.25rem] ring-1 ring-inset ring-white/25" />
      </button>

      {lightbox !== null && (
        <Lightbox
          images={GALLERY_IMAGES}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onIndexChange={setLightbox}
        />
      )}
    </div>
  );
}
