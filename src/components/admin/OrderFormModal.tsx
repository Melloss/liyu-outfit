"use client";

import { useEffect, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import type { Product } from "@/lib/types";

export function OrderFormModal({
  onClose,
  onSaved,
}: {
  onClose: () => void;
  onSaved: () => void;
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [productId, setProductId] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [size, setSize] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    createClient()
      .from("products")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error: fetchError }) => {
        if (cancelled) return;
        if (!fetchError && data) setProducts(data as Product[]);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const selectedProduct = products.find((p) => p.id === productId) ?? null;

  function handleProductChange(id: string) {
    setProductId(id);
    setSize("");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!productId) {
      setError("Please select a product.");
      return;
    }
    if (!name.trim()) {
      setError("Please enter a customer name.");
      return;
    }
    if (!phone.trim() && !email.trim()) {
      setError("Please enter a phone number or email.");
      return;
    }
    const quantityValue = Number(quantity);
    if (!quantity || Number.isNaN(quantityValue) || quantityValue < 1) {
      setError("Please enter a valid quantity.");
      return;
    }

    setSubmitting(true);
    const supabase = createClient();
    const { error: insertError } = await supabase.from("orders").insert({
      product_id: selectedProduct!.id,
      product_title: selectedProduct!.title_en,
      customer_name: name.trim(),
      phone: phone.trim() || null,
      email: email.trim() || null,
      quantity: quantityValue,
      size: size || null,
      comment: comment.trim() || null,
    });
    setSubmitting(false);

    if (insertError) {
      setError("Could not create order. Please try again.");
      return;
    }

    toast.success("Order created");
    onSaved();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-teal-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white p-6 shadow-xl sm:max-w-lg sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-lg font-semibold text-teal-900">Add Order</h2>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full p-1 text-teal-400 hover:bg-teal-50 hover:text-teal-700"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-teal-800">
              Product
            </label>
            <select
              value={productId}
              onChange={(e) => handleProductChange(e.target.value)}
              className="mt-1 w-full rounded-lg border border-teal-200 bg-white px-3 py-2 text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-200"
            >
              <option value="">Select a product</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title_en} — {p.price.toLocaleString()} ETB
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-teal-800">
                Size
              </label>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value)}
                disabled={!selectedProduct?.sizes?.length}
                className="mt-1 w-full rounded-lg border border-teal-200 bg-white px-3 py-2 text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-200 disabled:bg-teal-50 disabled:text-teal-400"
              >
                <option value="">None</option>
                {selectedProduct?.sizes?.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-teal-800">
                Quantity
              </label>
              <input
                type="number"
                min={1}
                step="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="mt-1 w-full rounded-lg border border-teal-200 px-3 py-2 text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-200"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-teal-800">
              Customer name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-teal-200 px-3 py-2 text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-200"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-teal-800">
                Phone
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full rounded-lg border border-teal-200 px-3 py-2 text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-teal-800">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-teal-200 px-3 py-2 text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-200"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-teal-800">
              Message
            </label>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="mt-1 w-full rounded-lg border border-teal-200 px-3 py-2 text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-200"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 disabled:opacity-60"
          >
            {submitting ? "Saving..." : "Add order"}
          </button>
        </form>
      </div>
    </div>
  );
}
