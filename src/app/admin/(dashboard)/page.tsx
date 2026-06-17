import Link from "next/link";
import { Package, ShoppingBag } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function AdminOverviewPage() {
  const supabase = await createClient();

  const [{ count: productCount }, { count: newOrderCount }, { count: orderCount }] =
    await Promise.all([
      supabase.from("products").select("*", { count: "exact", head: true }),
      supabase
        .from("orders")
        .select("*", { count: "exact", head: true })
        .eq("status", "new"),
      supabase.from("orders").select("*", { count: "exact", head: true }),
    ]);

  return (
    <div>
      <h1 className="text-xl font-semibold text-teal-900">Overview</h1>
      <p className="mt-1 text-sm text-teal-500">
        Welcome back — here&apos;s a quick snapshot of your store.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Link
          href="/admin/products"
          className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
        >
          <Package className="h-6 w-6 text-gold-500" />
          <p className="mt-3 text-2xl font-bold text-teal-900">
            {productCount ?? 0}
          </p>
          <p className="text-sm text-teal-500">Products</p>
        </Link>

        <Link
          href="/admin/orders"
          className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
        >
          <ShoppingBag className="h-6 w-6 text-gold-500" />
          <p className="mt-3 text-2xl font-bold text-teal-900">
            {newOrderCount ?? 0}
          </p>
          <p className="text-sm text-teal-500">New orders</p>
        </Link>

        <Link
          href="/admin/orders"
          className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
        >
          <ShoppingBag className="h-6 w-6 text-teal-400" />
          <p className="mt-3 text-2xl font-bold text-teal-900">
            {orderCount ?? 0}
          </p>
          <p className="text-sm text-teal-500">Total orders</p>
        </Link>
      </div>
    </div>
  );
}
