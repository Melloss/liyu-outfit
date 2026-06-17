"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";

export function Lightbox({
  images,
  index,
  onClose,
  onIndexChange,
}: {
  images: string[];
  index: number;
  onClose: () => void;
  onIndexChange: (next: number) => void;
}) {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const frameRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (dir: number) => {
      setZoomed(false);
      onIndexChange((index + dir + images.length) % images.length);
    },
    [index, images.length, onIndexChange],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  function handleMove(e: React.MouseEvent) {
    if (!zoomed || !frameRef.current) return;
    const r = frameRef.current.getBoundingClientRect();
    setOrigin({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-teal-950/90 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="glass absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full text-white"
      >
        <X className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          go(-1);
        }}
        aria-label="Previous"
        className="glass absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-white sm:left-6"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <div
        ref={frameRef}
        className={`relative h-[82vh] w-full max-w-lg overflow-hidden ${
          zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
        }`}
        onClick={(e) => {
          e.stopPropagation();
          setZoomed((z) => !z);
        }}
        onMouseMove={handleMove}
      >
        <Image
          key={images[index]}
          src={images[index]}
          alt=""
          fill
          sizes="90vw"
          className="rounded-2xl object-contain transition-transform duration-300 ease-out"
          style={{
            transform: zoomed ? "scale(2.4)" : "scale(1)",
            transformOrigin: `${origin.x}% ${origin.y}%`,
          }}
        />
        <span className="glass pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-white">
          {zoomed ? (
            <ZoomOut className="h-3.5 w-3.5" />
          ) : (
            <ZoomIn className="h-3.5 w-3.5" />
          )}
          {zoomed ? "Click to reset" : "Click to zoom"}
        </span>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          go(1);
        }}
        aria-label="Next"
        className="glass absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-white sm:right-6"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <span className="glass absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-medium text-white">
        {index + 1} / {images.length}
      </span>
    </div>
  );
}
