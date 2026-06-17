"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import clsx from "clsx";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { CATEGORIES, PRODUCT_IMAGE_BUCKET, SIZES } from "@/lib/constants";
import type { Category, Product } from "@/lib/types";

export function ProductFormModal({
  product,
  onClose,
  onSaved,
}: {
  product: Product | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const isEditing = !!product;

  const [category, setCategory] = useState<Category>(
    product?.category ?? "women",
  );
  const [titleEn, setTitleEn] = useState(product?.title_en ?? "");
  const [titleAm, setTitleAm] = useState(product?.title_am ?? "");
  const [descriptionEn, setDescriptionEn] = useState(
    product?.description_en ?? "",
  );
  const [descriptionAm, setDescriptionAm] = useState(
    product?.description_am ?? "",
  );
  const [price, setPrice] = useState(product?.price?.toString() ?? "");
  const [sizes, setSizes] = useState<string[]>(product?.sizes ?? []);
  const [isActive, setIsActive] = useState(product?.is_active ?? true);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(
    product?.image_url ?? null,
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function toggleSize(size: string) {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size],
    );
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!titleEn.trim()) {
      setError("Please enter an English title.");
      return;
    }
    const priceValue = Number(price);
    if (!price || Number.isNaN(priceValue) || priceValue < 0) {
      setError("Please enter a valid price.");
      return;
    }

    setSubmitting(true);
    const supabase = createClient();

    let imageUrl = product?.image_url ?? null;
    let imagePath = product?.image_path ?? null;

    if (file) {
      const ext = file.name.split(".").pop();
      const path = `${category}/${crypto.randomUUID()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from(PRODUCT_IMAGE_BUCKET)
        .upload(path, file, { upsert: false });

      if (uploadError) {
        setSubmitting(false);
        setError("Image upload failed. Please try again.");
        return;
      }

      const { data: publicUrlData } = supabase.storage
        .from(PRODUCT_IMAGE_BUCKET)
        .getPublicUrl(path);

      const previousPath = product?.image_path ?? null;
      imageUrl = publicUrlData.publicUrl;
      imagePath = path;

      if (previousPath) {
        await supabase.storage
          .from(PRODUCT_IMAGE_BUCKET)
          .remove([previousPath]);
      }
    }

    const payload = {
      category,
      title_en: titleEn.trim(),
      title_am: titleAm.trim() || null,
      description_en: descriptionEn.trim() || null,
      description_am: descriptionAm.trim() || null,
      price: priceValue,
      sizes,
      image_url: imageUrl,
      image_path: imagePath,
      is_active: isActive,
    };

    const { error: saveError } = isEditing
      ? await supabase.from("products").update(payload).eq("id", product.id)
      : await supabase.from("products").insert(payload);

    setSubmitting(false);

    if (saveError) {
      setError("Could not save product. Please try again.");
      return;
    }

    toast.success(isEditing ? "Product updated" : "Product added");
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
          <h2 className="text-lg font-semibold text-teal-900">
            {isEditing ? "Edit Product" : "Add Product"}
          </h2>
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
              Photo
            </label>
            <div className="mt-1 flex items-center gap-4">
              <div className="relative h-20 w-20 overflow-hidden rounded-lg border border-teal-100 bg-teal-50">
                {preview && (
                  <Image src={preview} alt="" fill className="object-cover" />
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="text-sm text-teal-600 file:mr-3 file:rounded-full file:border-0 file:bg-teal-700 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-teal-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-teal-800">
              Category
            </label>
            <div className="mt-1 flex gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={clsx(
                    "rounded-full px-3 py-1.5 text-sm font-medium capitalize transition-colors",
                    category === c
                      ? "bg-teal-700 text-white"
                      : "bg-teal-50 text-teal-700 hover:bg-teal-100",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-teal-800">
                Title (English)
              </label>
              <input
                type="text"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                className="mt-1 w-full rounded-lg border border-teal-200 px-3 py-2 text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-teal-800">
                Title (Amharic)
              </label>
              <input
                type="text"
                value={titleAm}
                onChange={(e) => setTitleAm(e.target.value)}
                className="mt-1 w-full rounded-lg border border-teal-200 px-3 py-2 text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-200 font-amharic"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-teal-800">
                Description (English)
              </label>
              <textarea
                rows={3}
                value={descriptionEn}
                onChange={(e) => setDescriptionEn(e.target.value)}
                className="mt-1 w-full rounded-lg border border-teal-200 px-3 py-2 text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-teal-800">
                Description (Amharic)
              </label>
              <textarea
                rows={3}
                value={descriptionAm}
                onChange={(e) => setDescriptionAm(e.target.value)}
                className="mt-1 w-full rounded-lg border border-teal-200 px-3 py-2 text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-200 font-amharic"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-teal-800">
                Price (ETB)
              </label>
              <input
                type="number"
                min={0}
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="mt-1 w-full rounded-lg border border-teal-200 px-3 py-2 text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-200"
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 text-sm font-medium text-teal-800">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 rounded border-teal-300 text-teal-700 focus:ring-gold-300"
                />
                Visible on site
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-teal-800">
              Available sizes
            </label>
            <div className="mt-1 flex flex-wrap gap-2">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggleSize(s)}
                  className={clsx(
                    "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                    sizes.includes(s)
                      ? "bg-gold-500 text-teal-950"
                      : "bg-teal-50 text-teal-700 hover:bg-teal-100",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 disabled:opacity-60"
          >
            {submitting ? "Saving..." : isEditing ? "Save changes" : "Add product"}
          </button>
        </form>
      </div>
    </div>
  );
}
