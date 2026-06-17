"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowLeft, Minus, Plus, ZoomIn } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizedDescription, localizedTitle } from "@/lib/i18n/localize";
import type { Product } from "@/lib/types";
import { OrderModal } from "./OrderModal";
import { Lightbox } from "@/components/common/Lightbox";

export function ProductDetail({ product }: { product: Product }) {
  const { t, lang } = useLanguage();
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState<string>("");
  const [orderOpen, setOrderOpen] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const title = localizedTitle(product, lang);
  const description = localizedDescription(product, lang);
  const hasSizes = product.sizes.length > 0;

  const formattedPrice = new Intl.NumberFormat(
    lang === "am" ? "am-ET" : "en-US",
    { maximumFractionDigits: 0 },
  ).format(product.price);

  function handleOrder() {
    if (hasSizes && !size) {
      setSizeError(true);
      return;
    }
    setOrderOpen(true);
  }

  return (
    <section className="relative overflow-hidden bg-cream py-8 sm:py-12">
      <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-gold-200/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-teal-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <Link
          href="/#shop"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-600 transition-colors hover:text-gold-600"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.product.back}
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* image — click to open zoom + pan (same as the home gallery) */}
          <button
            type="button"
            onClick={() => product.image_url && setZoomOpen(true)}
            className="group relative aspect-[3/4] w-full cursor-zoom-in overflow-hidden rounded-3xl shadow-xl"
          >
            {product.image_url ? (
              <Image
                src={product.image_url}
                alt={title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-teal-50 text-sm text-teal-300">
                Liyu Outfit
              </div>
            )}
            <span className="glass pointer-events-none absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              {t.categories[product.category]}
            </span>
            {product.image_url && (
              <span className="glass pointer-events-none absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-white">
                <ZoomIn className="h-3.5 w-3.5" />
                {t.product.hoverZoom}
              </span>
            )}
          </button>

          {/* info */}
          <div className="flex flex-col">
            <h1 className="font-script text-4xl text-teal-900 sm:text-5xl">
              {title}
            </h1>
            <p className="mt-3 text-2xl font-bold text-gold-600">
              {formattedPrice} {t.common.currency}
            </p>

            {description && (
              <div className="mt-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-400">
                  {t.product.description}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-teal-600 sm:text-base">
                  {description}
                </p>
              </div>
            )}

            {/* size */}
            {hasSizes && (
              <div className="mt-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-400">
                  {t.product.size}
                </h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setSize(s);
                        setSizeError(false);
                      }}
                      className={clsx(
                        "min-w-12 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                        size === s
                          ? "border-teal-700 bg-teal-700 text-white"
                          : "border-teal-200 bg-white text-teal-700 hover:border-teal-400",
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {sizeError && (
                  <p className="mt-2 text-sm text-red-600">
                    {t.order.validation.size}
                  </p>
                )}
              </div>
            )}

            {/* quantity stepper */}
            <div className="mt-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-400">
                {t.product.quantity}
              </h2>
              <div className="mt-2 inline-flex items-center rounded-full border border-teal-200 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="flex h-11 w-11 items-center justify-center rounded-full text-teal-700 transition-colors hover:bg-teal-50 disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center text-base font-semibold text-teal-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  disabled={quantity >= 99}
                  aria-label="Increase quantity"
                  className="flex h-11 w-11 items-center justify-center rounded-full text-teal-700 transition-colors hover:bg-teal-50 disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleOrder}
              className="mt-8 w-full rounded-full bg-teal-800 px-6 py-3.5 text-sm font-semibold text-cream shadow-lg shadow-teal-900/20 transition-all hover:-translate-y-0.5 hover:bg-teal-900 sm:w-auto sm:px-10"
            >
              {t.product.orderNow}
            </button>
          </div>
        </div>
      </div>

      {orderOpen && (
        <OrderModal
          product={product}
          quantity={quantity}
          size={size || null}
          onClose={() => setOrderOpen(false)}
        />
      )}

      {zoomOpen && product.image_url && (
        <Lightbox
          images={[product.image_url]}
          index={0}
          onClose={() => setZoomOpen(false)}
          onIndexChange={() => {}}
        />
      )}
    </section>
  );
}
