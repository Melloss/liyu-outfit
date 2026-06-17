"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { Category, Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

export function CategoryView({ category }: { category: Category }) {
  const { t } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    createClient()
      .from("products")
      .select("*")
      .eq("is_active", true)
      .eq("category", category)
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (cancelled) return;
        if (!error && data) setProducts(data as Product[]);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [category]);

  return (
    <section className="relative overflow-hidden bg-cream py-14 sm:py-20">
      <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-gold-200/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-teal-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <span className="glass-light inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-teal-700">
            {t.category.eyebrow}
          </span>
          <h1 className="mt-4 font-script text-5xl text-teal-900 sm:text-6xl">
            {t.categories[category]}
          </h1>
          {!loading && products.length > 0 && (
            <p className="mt-2 text-sm text-teal-500">
              {t.category.intro} {products.length}{" "}
              {t.categories[category].toLowerCase()} {t.category.pieces}
            </p>
          )}
        </div>

        <div className="mt-10">
          {loading ? (
            <p className="py-16 text-center text-sm text-teal-400">
              {t.common.loading}
            </p>
          ) : products.length === 0 ? (
            <p className="py-16 text-center text-sm text-teal-400">
              {t.common.empty}
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
