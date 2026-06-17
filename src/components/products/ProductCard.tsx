"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizedDescription, localizedTitle } from "@/lib/i18n/localize";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const { t, lang } = useLanguage();

  const title = localizedTitle(product, lang);
  const description = localizedDescription(product, lang);

  const formattedPrice = new Intl.NumberFormat(
    lang === "am" ? "am-ET" : "en-US",
    { maximumFractionDigits: 0 },
  ).format(product.price);

  return (
    <Link
      href={`/product/${product.id}`}
      className="group relative block aspect-[3/4] overflow-hidden rounded-3xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
    >
      {product.image_url ? (
        <Image
          src={product.image_url}
          alt={title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.12]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-teal-50 text-sm text-teal-300">
          Liyu Outfit
        </div>
      )}

      {/* category chip */}
      <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wider text-white">
        {t.categories[product.category]}
      </span>

      {/* gradient + details revealed on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-teal-950/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <div className="translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
          <h3 className="line-clamp-1 text-base font-semibold text-white sm:text-lg">
            {title}
          </h3>

          {/* description reveals on hover */}
          <p className="mt-1 max-h-0 overflow-hidden text-xs leading-relaxed text-teal-100/90 opacity-0 transition-all duration-300 group-hover:mt-1.5 group-hover:max-h-16 group-hover:opacity-100 sm:text-sm">
            {description}
          </p>

          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span className="text-base font-bold text-gold-300 sm:text-lg">
              {formattedPrice} {t.common.currency}
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-gold-500 px-3.5 py-1.5 text-xs font-semibold text-teal-950 transition-transform duration-300 group-hover:scale-105 sm:text-sm">
              {t.product.viewDetails}
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
