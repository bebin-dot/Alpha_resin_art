import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { CATEGORIES, getCategoryBySlug } from "@/data/catalog";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Collection Not Found" };
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[#78716C]">
          Loading {category.name}...
        </div>
      }
    >
      <CatalogExplorer
        initialCategory={category.slug}
        title={category.name}
        subtitle={category.description}
      />
    </Suspense>
  );
}
