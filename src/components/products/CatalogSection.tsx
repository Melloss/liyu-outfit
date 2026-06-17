"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import clsx from "clsx";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { CATEGORIES } from "@/lib/constants";
import type { Category, Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

type Tab = "all" | Category;

function isCategory(value: string | null): value is Category {
  return !!value && (CATEGORIES as string[]).includes(value);
}

export function CatalogSection() {
  const { t } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = isCategory(searchParams.get("category"))
    ? (searchParams.get("category") as Category)
    : "all";

  const [tab, setTab] = useState<Tab>(initialTab);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    createClient()
      .from("products")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (cancelled) return;
        if (!error && data) setProducts(data as Product[]);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleTabChange = useCallback(
    (next: Tab) => {
      setTab(next);
      const params = new URLSearchParams(searchParams.toString());
      if (next === "all") {
        params.delete("category");
      } else {
        params.set("category", next);
      }
      const query = params.toString();
      router.replace(query ? `/?${query}` : "/", { scroll: false });
    },
    [router, searchParams],
  );

  const filtered = useMemo(
    () => (tab === "all" ? products : products.filter((p) => p.category === tab)),
    [products, tab],
  );

  const tabs: Tab[] = ["all", ...CATEGORIES];

  return (
    <section
      id="shop"
      className="relative overflow-hidden bg-cream py-16 sm:py-20"
    >
      <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-gold-200/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-teal-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <span className="glass-light inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-teal-700">
            Shop
          </span>
          <h2 className="mt-4 font-script text-4xl text-teal-900 sm:text-5xl">
            The Collection
          </h2>
        </div>

        <div className="glass-light mx-auto mt-8 inline-flex w-full flex-wrap items-center justify-center gap-2 rounded-full p-2 sm:w-auto sm:gap-3">
          {tabs.map((tabKey) => (
            <button
              key={tabKey}
              type="button"
              onClick={() => handleTabChange(tabKey)}
              className={clsx(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                tab === tabKey
                  ? "bg-teal-700 text-white"
                  : "text-teal-700 hover:bg-white/60",
              )}
            >
              {t.categories[tabKey]}
            </button>
          ))}
        </div>

        <div className="mt-10">
        {loading ? (
          <p className="py-16 text-center text-sm text-teal-400">
            {t.common.loading}
          </p>
        ) : filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-teal-400">
            {t.common.empty}
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        </div>
      </div>
    </section>
  );
}
