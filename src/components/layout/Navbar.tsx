"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";
import { Brand } from "./Brand";

const NAV_ITEMS = [
  { href: "/", key: "home" as const },
  { href: "/category/women", key: "women" as const },
  { href: "/category/men", key: "men" as const },
  { href: "/category/kids", key: "kids" as const },
  { href: "/category/couples", key: "couples" as const },
  { href: "/category/wedding", key: "wedding" as const },
  { href: "/about", key: "about" as const },
];

export function Navbar() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-teal-100 bg-cream/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center">
          <Brand size="md" tone="dark" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="group relative px-3 py-2 text-sm font-medium text-teal-700 transition-colors hover:text-teal-900"
            >
              {t.nav[item.key]}
              <span className="absolute inset-x-3 -bottom-px h-0.5 origin-left scale-x-0 rounded-full bg-gold-500 transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle />
        </div>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-teal-800 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-teal-100 bg-cream px-4 pb-4 md:hidden">
          <nav className="flex flex-col gap-1 pt-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 text-sm font-medium text-teal-700 hover:bg-white/50"
              >
                {t.nav[item.key]}
              </Link>
            ))}
          </nav>
          <div className="mt-3">
            <LanguageToggle />
          </div>
        </div>
      )}
    </header>
  );
}
