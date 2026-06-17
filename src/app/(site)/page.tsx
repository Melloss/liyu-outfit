import { Suspense } from "react";
import { Hero } from "@/components/home/Hero";
import { CatalogSection } from "@/components/products/CatalogSection";
import { ShowcaseSection } from "@/components/home/ShowcaseSection";
import { CtaBand } from "@/components/home/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Suspense fallback={null}>
        <CatalogSection />
      </Suspense>
      <ShowcaseSection />
      <CtaBand />
    </>
  );
}
