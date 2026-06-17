import { notFound } from "next/navigation";
import { CATEGORIES } from "@/lib/constants";
import type { Category } from "@/lib/types";
import { CategoryView } from "@/components/products/CategoryView";

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  if (!(CATEGORIES as string[]).includes(category)) {
    notFound();
  }

  return <CategoryView key={category} category={category as Category} />;
}
