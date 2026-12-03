import { Suspense } from "react";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";

export const metadata = {
  title: "Shop All Handmade Resin Art",
  description:
    "Browse 12 handmade resin art creations—coasters, geode wall clocks, wall art, botanical jewelry, trays, and custom keepsakes.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[#78716C]">
          Loading studio catalog...
        </div>
      }
    >
      <CatalogExplorer
        title="All Studio Creations"
        subtitle="Explore small-batch ocean coasters, silent geode clocks, botanical jewelry, and customizable keepsakes crafted in our Chennai studio."
      />
    </Suspense>
  );
}
