import type { Category, OrderStatus } from "./types";

export const CATEGORIES: Category[] = [
  "women",
  "men",
  "kids",
  "couples",
  "wedding",
];

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Custom"] as const;

export const ORDER_STATUSES: OrderStatus[] = [
  "new",
  "contacted",
  "fulfilled",
  "cancelled",
];

export const PRODUCT_IMAGE_BUCKET = "product-images";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://liyu-outfit.store";

export const TELEGRAM_USERNAME =
  process.env.NEXT_PUBLIC_TELEGRAM_USERNAME ?? "Liyu_2119";

export const TELEGRAM_CHANNEL =
  process.env.NEXT_PUBLIC_TELEGRAM_CHANNEL ?? "https://t.me/yishemtu";

export const TELEGRAM_DM_URL = `https://t.me/${TELEGRAM_USERNAME}`;

export const TIKTOK_URL = "https://www.tiktok.com/@liyu_1921";
export const INSTAGRAM_URL = "https://www.instagram.com/liyu_outfit";

export const CONTACT_PHONE = "+251 91 992 8122";

export const LOCATION_TEXT =
  "4 Kilo, behind Ambassador Mall — Ihklas Bldg, ground floor";

export const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Ambassador Mall, 4 Kilo, Addis Ababa, Ethiopia",
)}`;
