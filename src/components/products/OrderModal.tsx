"use client";

import { useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizedTitle } from "@/lib/i18n/localize";
import type { Product } from "@/lib/types";

export function OrderModal({
  product,
  quantity,
  size,
  onClose,
}: {
  product: Product;
  quantity: number;
  size: string | null;
  onClose: () => void;
}) {
  const { t, lang } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const title = localizedTitle(product, lang);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError(t.order.validation.name);
      return;
    }
    if (!phone.trim() && !email.trim()) {
      setError(t.order.validation.contact);
      return;
    }

    setSubmitting(true);
    const supabase = createClient();
    const { error: insertError } = await supabase.from("orders").insert({
      product_id: product.id,
      product_title: title,
      customer_name: name.trim(),
      phone: phone.trim() || null,
      email: email.trim() || null,
      quantity,
      size: size || null,
      comment: comment.trim() || null,
    });
    setSubmitting(false);

    if (insertError) {
      setError(t.order.error);
      return;
    }

    toast.success(t.order.success);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-teal-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="glass max-h-[92vh] w-full overflow-y-auto rounded-t-2xl p-6 shadow-2xl sm:max-w-md sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-white">
              {t.order.title}
            </h2>
            <p className="mt-0.5 text-sm text-teal-100/80">
              {t.order.orderingFor}: {title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.order.close}
            className="shrink-0 rounded-full p-1 text-teal-100/80 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* order summary chips */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-teal-50 ring-1 ring-white/20">
            {t.order.quantity}: {quantity}
          </span>
          {size && (
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-teal-50 ring-1 ring-white/20">
              {t.order.size}: {size}
            </span>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-teal-50">
              {t.order.name}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-sm text-white outline-none placeholder:text-teal-200/60 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/40"
            />
          </div>

          <div>
            <p className="text-xs text-teal-100/80">{t.order.contactHint}</p>
            <div className="mt-1 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="tel"
                placeholder={t.order.phone}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-sm text-white outline-none placeholder:text-teal-200/60 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/40"
              />
              <input
                type="email"
                placeholder={t.order.email}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-sm text-white outline-none placeholder:text-teal-200/60 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/40"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-teal-50">
              {t.order.comment}
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={t.order.commentPlaceholder}
              rows={3}
              className="mt-1 w-full rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-sm text-white outline-none placeholder:text-teal-200/60 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/40"
            />
          </div>

          {error && <p className="text-sm text-red-300">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-semibold text-teal-950 transition-colors hover:bg-gold-400 disabled:opacity-60"
          >
            {submitting ? t.order.submitting : t.order.submit}
          </button>
        </form>
      </div>
    </div>
  );
}
