export type Category = "women" | "men" | "kids" | "couples" | "wedding";

export interface Product {
  id: string;
  category: Category;
  title_en: string;
  title_am: string | null;
  description_en: string | null;
  description_am: string | null;
  price: number;
  sizes: string[];
  image_url: string | null;
  image_path: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type ProductInput = Omit<
  Product,
  "id" | "created_at" | "updated_at"
>;

export type OrderStatus = "new" | "contacted" | "fulfilled" | "cancelled";

export interface Order {
  id: string;
  product_id: string | null;
  product_title: string | null;
  customer_name: string;
  phone: string | null;
  email: string | null;
  quantity: number;
  size: string | null;
  comment: string | null;
  status: OrderStatus;
  created_at: string;
}

export type OrderInput = Omit<Order, "id" | "created_at" | "status">;
