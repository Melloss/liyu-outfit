import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES } from "@/lib/constants";
import type { Category } from "@/lib/types";
import { CategoryView } from "@/components/products/CategoryView";

const CATEGORY_LABELS: Record<Category, string> = {
  women: "Women",
  men: "Men",
  kids: "Kids",
  couples: "Couples",
  wedding: "Wedding",
};

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  if (!(CATEGORIES as string[]).includes(category)) {
    return {};
  }

  const label = CATEGORY_LABELS[category as Category];
  const title = `Habesha Kemis for ${label} — Traditional Ethiopian Dress`;
  const description = `Shop authentic Habesha kemis and traditional Ethiopian outfits for ${label.toLowerCase()}, handcrafted by Liyu Outfit in Addis Ababa.`;

  return {
    title,
    description,
    alternates: { canonical: `/category/${category}` },
    openGraph: { title, description },
  };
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
