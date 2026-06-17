"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { LayoutGrid, Package, ShoppingBag, LogOut, Menu, X } from "lucide-react";
import clsx from "clsx";
import { createClient } from "@/lib/supabase/client";
import { Brand } from "@/components/layout/Brand";

const LINKS = [
  { href: "/admin", label: "Overview", icon: LayoutGrid, exact: true },
  { href: "/admin/products", label: "Products", icon: Package, exact: false },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag, exact: false },
];

export function AdminSidebar({ email }: { email: string | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  const NavLinks = (
    <nav className="flex flex-1 flex-col gap-1 px-3">
      {LINKS.map(({ href, label, icon: Icon, exact }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className={clsx(
              "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-teal-700 text-white"
                : "text-teal-100 hover:bg-teal-800",
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      <div className="flex items-center justify-between border-b border-teal-800 bg-teal-900 px-4 py-3 lg:hidden">
        <Link href="/admin">
          <Brand tone="light" size="sm" />
        </Link>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="text-teal-100"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="flex flex-col gap-4 border-b border-teal-800 bg-teal-900 py-4 lg:hidden">
          {NavLinks}
          <div className="border-t border-teal-800 px-3 pt-3">
            {email && <p className="px-1 pb-2 text-xs text-teal-300">{email}</p>}
            <button
              type="button"
              onClick={handleSignOut}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-teal-100 hover:bg-teal-800"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        </div>
      )}

      <aside className="hidden w-60 shrink-0 flex-col bg-teal-900 lg:flex">
        <Link href="/admin" className="px-5 py-5">
          <Brand tone="light" size="sm" />
        </Link>

        {NavLinks}

        <div className="border-t border-teal-800 px-3 py-4">
          {email && (
            <p className="truncate px-1 pb-2 text-xs text-teal-300">{email}</p>
          )}
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-teal-100 hover:bg-teal-800"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>
    </>
  );
}
