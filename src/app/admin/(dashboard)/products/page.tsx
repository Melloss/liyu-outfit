"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { ProductFormModal } from "@/components/admin/ProductFormModal";
import type { Product } from "@/lib/types";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function loadProducts() {
    setLoading(true);
    const supabase = createClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) setProducts(data as Product[]);
    setLoading(false);
  }

  useEffect(() => {
    let cancelled = false;

    createClient()
      .from("products")
      .select("*")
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

  function openAddForm() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEditForm(product: Product) {
    setEditing(product);
    setFormOpen(true);
  }

  function handleSaved() {
    setFormOpen(false);
    setEditing(null);
    loadProducts();
  }

  async function handleDelete(product: Product) {
    if (!confirm(`Delete "${product.title_en}"? This cannot be undone.`)) {
      return;
    }
    setDeletingId(product.id);
    const supabase = createClient();

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", product.id);

    if (product.image_path) {
      await supabase.storage.from("product-images").remove([product.image_path]);
    }

    setDeletingId(null);

    if (error) {
      toast.error("Could not delete product.");
      return;
    }

    toast.success("Product deleted");
    setProducts((prev) => prev.filter((p) => p.id !== product.id));
  }

  const statusBadge = (active: boolean) =>
    `rounded-full px-2.5 py-1 text-xs font-medium ${
      active ? "bg-green-100 text-green-700" : "bg-zinc-100 text-zinc-500"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-teal-900">Products</h1>
          <p className="mt-1 text-sm text-teal-500">
            Manage the items shown in your storefront.
          </p>
        </div>
        <button
          type="button"
          onClick={openAddForm}
          className="flex w-full items-center justify-center gap-1.5 rounded-full bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 sm:w-auto"
        >
          <Plus className="h-4 w-4" />
          Add product
        </button>
      </div>

      {loading ? (
        <p className="mt-6 rounded-2xl border border-teal-100 bg-white p-8 text-center text-sm text-teal-400">
          Loading...
        </p>
      ) : products.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-teal-100 bg-white p-8 text-center text-sm text-teal-400">
          No products yet. Add your first one.
        </p>
      ) : (
        <>
          {/* mobile: card list */}
          <div className="mt-6 space-y-3 md:hidden">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex gap-3 rounded-2xl border border-teal-100 bg-white p-3"
              >
                <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-teal-50">
                  {product.image_url && (
                    <Image
                      src={product.image_url}
                      alt={product.title_en}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium text-teal-900">
                      {product.title_en}
                    </p>
                    <span className={statusBadge(product.is_active)}>
                      {product.is_active ? "Visible" : "Hidden"}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm capitalize text-teal-500">
                    {product.category}
                  </p>
                  <p className="text-sm font-semibold text-gold-600">
                    {product.price.toLocaleString()} ETB
                  </p>
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() => openEditForm(product)}
                      className="flex items-center gap-1 rounded-lg bg-teal-50 px-2.5 py-1.5 text-xs font-medium text-teal-700 hover:bg-teal-100"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(product)}
                      disabled={deletingId === product.id}
                      className="flex items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-100 disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* desktop: table */}
          <div className="mt-6 hidden overflow-hidden rounded-2xl border border-teal-100 bg-white md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-teal-50 text-xs uppercase text-teal-500">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-teal-50">
                {products.map((product) => (
                  <tr key={product.id}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-teal-50">
                          {product.image_url && (
                            <Image
                              src={product.image_url}
                              alt={product.title_en}
                              fill
                              className="object-cover"
                            />
                          )}
                        </div>
                        <span className="font-medium text-teal-900">
                          {product.title_en}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 capitalize text-teal-600">
                      {product.category}
                    </td>
                    <td className="px-4 py-3 text-teal-600">
                      {product.price.toLocaleString()} ETB
                    </td>
                    <td className="px-4 py-3">
                      <span className={statusBadge(product.is_active)}>
                        {product.is_active ? "Visible" : "Hidden"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEditForm(product)}
                          className="rounded-lg p-1.5 text-teal-600 hover:bg-teal-50"
                          aria-label="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(product)}
                          disabled={deletingId === product.id}
                          className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 disabled:opacity-50"
                          aria-label="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {formOpen && (
        <ProductFormModal
          product={editing}
          onClose={() => setFormOpen(false)}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}
