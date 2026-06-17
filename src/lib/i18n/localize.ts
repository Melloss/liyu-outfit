import type { Lang } from "./translations";
import type { Product } from "../types";

export function localizedTitle(
  product: Pick<Product, "title_en" | "title_am">,
  lang: Lang,
) {
  if (lang === "am" && product.title_am?.trim()) return product.title_am;
  return product.title_en;
}

export function localizedDescription(
  product: Pick<Product, "description_en" | "description_am">,
  lang: Lang,
) {
  if (lang === "am" && product.description_am?.trim()) {
    return product.description_am;
  }
  return product.description_en ?? "";
}
