"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { CategorySlug, Product } from "@/types/store";
import { formatINR } from "@/lib/format";
import { ProductCard } from "@/components/product/ProductCard";

type SortKey = "popularity" | "newest" | "price-asc" | "price-desc";
type PriceBucket = "all" | "under-1500" | "1500-4000" | "over-4000";

const ALL_OCCASIONS = Array.from(
  new Set(PRODUCTS.flatMap((p) => p.occasions))
).sort();

const ALL_COLOR_GROUPS = [
  "Ocean Teal",
  "Amethyst & Plum",
  "Gold & Ivory",
  "Rose & Pearl",
  "Emerald & Jade",
  "Midnight Indigo",
];

const ALL_SIZE_GROUPS = ["Coaster Set", "Small / Jewelry", "Medium (12–17 in)", "Large Wall / Block"];

function matchColorGroup(product: Product, group: string): boolean {
  const text = product.variants.colors.map((c) => c.label.toLowerCase()).join(" ");
  if (group === "Ocean Teal") return text.includes("teal") || text.includes("ocean") || text.includes("lagoon") || text.includes("navy");
  if (group === "Amethyst & Plum") return text.includes("amethyst") || text.includes("violet");
  if (group === "Gold & Ivory") return text.includes("gold") || text.includes("ivory") || text.includes("crystal") || text.includes("terracotta");
  if (group === "Rose & Pearl") return text.includes("rose") || text.includes("pearl") || text.includes("blush");
  if (group === "Emerald & Jade") return text.includes("jade") || text.includes("emerald");
  if (group === "Midnight Indigo") return text.includes("indigo") || text.includes("charcoal");
  return true;
}

function matchSizeGroup(product: Product, group: string): boolean {
  if (group === "Coaster Set") return product.category === "coasters";
  if (group === "Small / Jewelry") return product.category === "jewelry";
  if (group === "Medium (12–17 in)") return product.category === "clocks" || product.category === "trays";
  if (group === "Large Wall / Block") return product.category === "wall-art" || product.category === "custom-nameplates";
  return true;
}

export function CatalogExplorer({
  initialCategory,
  title,
  subtitle,
}: {
  initialCategory?: CategorySlug;
  title: string;
  subtitle: string;
}) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialSort = (searchParams.get("sort") as SortKey) || "popularity";

  const [query, setQuery] = useState(initialQuery);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategory ?? "all"
  );
  const [priceBucket, setPriceBucket] = useState<PriceBucket>("all");
  const [selectedColor, setSelectedColor] = useState<string>("all");
  const [selectedSize, setSelectedSize] = useState<string>("all");
  const [selectedOccasion, setSelectedOccasion] = useState<string>("all");
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortKey>(initialSort);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortTagline.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [query]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false;
      }
      if (inStockOnly && product.stock <= 0) {
        return false;
      }
      const price = product.salePrice ?? product.price;
      if (priceBucket === "under-1500" && price >= 1500) return false;
      if (priceBucket === "1500-4000" && (price < 1500 || price > 4000)) return false;
      if (priceBucket === "over-4000" && price <= 4000) return false;

      if (selectedColor !== "all" && !matchColorGroup(product, selectedColor)) {
        return false;
      }
      if (selectedSize !== "all" && !matchSizeGroup(product, selectedSize)) {
        return false;
      }
      if (
        selectedOccasion !== "all" &&
        !product.occasions.includes(selectedOccasion)
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          product.name,
          product.shortTagline,
          product.description,
          product.categoryName,
          ...product.occasions,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const pa = a.salePrice ?? a.price;
      const pb = b.salePrice ?? b.price;
      if (sortBy === "price-asc") return pa - pb;
      if (sortBy === "price-desc") return pb - pa;
      if (sortBy === "newest") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      return b.popularityScore - a.popularityScore;
    });
  }, [
    query,
    selectedCategory,
    priceBucket,
    selectedColor,
    selectedSize,
    selectedOccasion,
    inStockOnly,
    sortBy,
  ]);

  const activeFilterCount = [
    !initialCategory && selectedCategory !== "all",
    priceBucket !== "all",
    selectedColor !== "all",
    selectedSize !== "all",
    selectedOccasion !== "all",
    inStockOnly,
    query.trim().length > 0,
  ].filter(Boolean).length;

  const resetFilters = () => {
    setQuery("");
    if (!initialCategory) setSelectedCategory("all");
    setPriceBucket("all");
    setSelectedColor("all");
    setSelectedSize("all");
    setSelectedOccasion("all");
    setInStockOnly(false);
  };

  const FilterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
          Filters
        </h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5E63] hover:underline"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Category */}
      {!initialCategory && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
            Category
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                selectedCategory === "all"
                  ? "bg-[#0F5E63] text-white"
                  : "border border-[#E7E1D6] bg-white text-[#57534E] hover:border-[#0F5E63]"
              }`}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  selectedCategory === cat.slug
                    ? "bg-[#0F5E63] text-white"
                    : "border border-[#E7E1D6] bg-white text-[#57534E] hover:border-[#0F5E63]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price Range */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
          Price Range
        </h3>
        <div className="mt-2.5 space-y-2 text-sm">
          {[
            { value: "all", label: "All Prices" },
            { value: "under-1500", label: "Under ₹1,500" },
            { value: "1500-4000", label: "₹1,500 – ₹4,000" },
            { value: "over-4000", label: "₹4,000 & Above" },
          ].map((opt) => (
            <label
              key={opt.value}
              className="flex cursor-pointer items-center gap-2.5 text-[#1C1917]"
            >
              <input
                type="radio"
                name="price-range"
                checked={priceBucket === opt.value}
                onChange={() => setPriceBucket(opt.value as PriceBucket)}
                className="accent-[#0F5E63]"
              />
              <span className="text-xs font-medium">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
          Resin Tone
        </h3>
        <select
          value={selectedColor}
          onChange={(e) => setSelectedColor(e.target.value)}
          aria-label="Filter by resin color tone"
          className="mt-2 w-full rounded-xl border border-[#E7E1D6] bg-white px-3 py-2 text-xs font-medium text-[#1C1917] focus:border-[#0F5E63] focus:outline-none"
        >
          <option value="all">All Color Palettes</option>
          {ALL_COLOR_GROUPS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Size */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
          Size &amp; Format
        </h3>
        <select
          value={selectedSize}
          onChange={(e) => setSelectedSize(e.target.value)}
          aria-label="Filter by size format"
          className="mt-2 w-full rounded-xl border border-[#E7E1D6] bg-white px-3 py-2 text-xs font-medium text-[#1C1917] focus:border-[#0F5E63] focus:outline-none"
        >
          <option value="all">All Sizes</option>
          {ALL_SIZE_GROUPS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Occasion */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
          Occasion
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedOccasion("all")}
            className={`rounded-full px-3 py-1 text-xs transition ${
              selectedOccasion === "all"
                ? "bg-[#1C1917] text-white"
                : "border border-[#E7E1D6] bg-white text-[#57534E]"
            }`}
          >
            Any
          </button>
          {ALL_OCCASIONS.map((occ) => (
            <button
              key={occ}
              type="button"
              onClick={() => setSelectedOccasion(occ)}
              className={`rounded-full px-3 py-1 text-xs transition ${
                selectedOccasion === occ
                  ? "bg-[#1C1917] text-white"
                  : "border border-[#E7E1D6] bg-white text-[#57534E]"
              }`}
            >
              {occ}
            </button>
          ))}
        </div>
      </div>

      {/* In Stock */}
      <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#E7E1D6] bg-white px-3.5 py-2.5">
        <span className="text-xs font-semibold text-[#1C1917]">
          Ready In Stock Only
        </span>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="h-4 w-4 accent-[#0F5E63]"
        />
      </label>
    </div>
  );

  return (
    <div className="mx-auto my-6 max-w-7xl rounded-3xl border border-white/25 bg-[#FAF8F5]/92 px-4 py-8 shadow-2xl backdrop-blur-md sm:px-6 lg:px-8 lg:py-12">
      {/* Header */}
      <div className="border-b border-[#E7E1D6] pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
          <Link href="/" className="hover:text-[#0F5E63]">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#0F5E63]">
            Shop
          </Link>
          {initialCategory && (
            <>
              <span>/</span>
              <span className="font-medium text-[#1C1917]">{title}</span>
            </>
          )}
        </div>
        <h1 className="font-display mt-2 text-4xl font-semibold text-[#1C1917] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#57534E] sm:text-base">
          {subtitle}
        </p>

        {/* Search with live suggestions + Sort + Mobile Filter button */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
            <input
              type="search"
              value={query}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggestions(true);
              }}
              placeholder="Search resin pieces, colors, occasions..."
              className="w-full rounded-full border border-[#E7E1D6] bg-white py-2.5 pr-9 pl-10 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#0F5E63] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#78716C] hover:text-[#1C1917]"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            {/* Suggestions Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute right-0 left-0 z-30 mt-2 overflow-hidden rounded-2xl border border-[#E7E1D6] bg-white shadow-xl">
                <p className="border-b border-[#F3EFE8] px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                  Quick Matches
                </p>
                {suggestions.map((item) => (
                  <Link
                    key={item.id}
                    href={`/products/${item.slug}`}
                    className="flex items-center gap-3 px-4 py-2.5 transition hover:bg-[#FAF8F5]"
                  >
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-[#F3EFE8]">
                      <Image
                        src={item.images[0]}
                        alt={item.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-[#1C1917]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#78716C]">
                        {item.categoryName} · {formatINR(item.salePrice ?? item.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#E7E1D6] bg-white px-4 py-2.5 text-xs font-semibold text-[#1C1917] lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 text-[#0F5E63]" />
              Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs text-[#78716C]">
                Sort:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="rounded-full border border-[#E7E1D6] bg-white px-4 py-2.5 text-xs font-semibold text-[#1C1917] focus:border-[#0F5E63] focus:outline-none"
              >
                <option value="popularity">Popularity</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">{FilterPanel}</aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          <div className="mb-4 flex items-center justify-between text-xs text-[#78716C]">
            <span>
              Showing <strong className="text-[#1C1917]">{filteredProducts.length}</strong>{" "}
              handcrafted {filteredProducts.length === 1 ? "piece" : "pieces"}
            </span>
            <span className="inline-flex items-center gap-1 text-[#0F5E63]">
              <Sparkles className="h-3.5 w-3.5" /> Ready-to-ship &amp; Custom-enabled
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-[#E7E1D6] bg-white p-12 text-center">
              <p className="font-display text-2xl font-semibold text-[#1C1917]">
                No resin pieces match those filters
              </p>
              <p className="mt-2 text-sm text-[#57534E]">
                Try clearing a filter or ask us to pour a custom colorway.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-full bg-[#0F5E63] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#093E42]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[88vw] flex-col bg-[#FAF8F5] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E7E1D6] px-5 py-4">
              <span className="font-display text-xl font-semibold">
                Filter Collection
              </span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="rounded-full p-1.5 text-[#57534E]"
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{FilterPanel}</div>
            <div className="border-t border-[#E7E1D6] bg-white p-4">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-full rounded-full bg-[#0F5E63] py-3 text-xs font-semibold text-white"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
