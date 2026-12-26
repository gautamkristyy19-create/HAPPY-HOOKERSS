"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import { CATEGORIES, CATEGORY_LABELS } from "@/lib/catalog";
import type { CategorySlug, Product } from "@/lib/types";

interface ShopClientProps {
  products: Product[];
}

type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

export function ShopClient({ products }: ShopClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialCategory = (searchParams.get("category") as CategorySlug | "all") || "all";
  const initialQuery = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [maxPrice, setMaxPrice] = useState<number>(2500);

  function selectCategory(cat: CategorySlug | "all") {
    setSelectedCategory(cat);
    const params = new URLSearchParams();
    if (cat !== "all") params.set("category", cat);
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  }

  function clearFilters() {
    setSelectedCategory("all");
    setSearchQuery("");
    setSortBy("featured");
    setMaxPrice(2500);
    router.replace("/shop", { scroll: false });
  }

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchCat = selectedCategory === "all" || p.category === selectedCategory;
      const matchPrice = p.price <= maxPrice;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        CATEGORY_LABELS[p.category].toLowerCase().includes(q);
      return matchCat && matchPrice && matchQuery;
    });

    switch (sortBy) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "rating":
        return [...list].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      default:
        return [...list].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }
  }, [maxPrice, products, searchQuery, selectedCategory, sortBy]);

  const hasActiveFilters =
    selectedCategory !== "all" || searchQuery.trim() !== "" || maxPrice < 2500;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="text-xs uppercase tracking-[0.18em] text-sage-deep font-medium mb-2.5">
          Our collection
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-cocoa">
          {selectedCategory === "all"
            ? "Shop Handmade Crochet"
            : CATEGORY_LABELS[selectedCategory] ?? "Shop Handmade Crochet"}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-cocoa-soft leading-relaxed">
          Each piece is stitched in small batches using soft cotton yarn in our signature pastel
          and earth palette.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
        <button
          type="button"
          onClick={() => selectCategory("all")}
          className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
            selectedCategory === "all"
              ? "bg-cocoa text-cream"
              : "bg-cream-soft border border-border-warm text-cocoa-soft hover:text-cocoa hover:border-sage-deep"
          }`}
        >
          All ({products.length})
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => selectCategory(cat.slug)}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              selectedCategory === cat.slug
                ? "bg-cocoa text-cream"
                : "bg-cream-soft border border-border-warm text-cocoa-soft hover:text-cocoa hover:border-sage-deep"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Search + Sort + Price Controls */}
      <div className="rounded-3xl bg-cream-soft border border-border-warm p-4 sm:p-5 mb-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-cocoa-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search bags, daisies, keychains..."
            className="w-full rounded-full bg-cream border border-border-warm pl-11 pr-9 py-2.5 text-sm text-cocoa placeholder:text-cocoa-muted focus:outline-none focus:border-sage-deep transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-cocoa-muted hover:text-cocoa"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2.5 text-xs sm:text-sm text-cocoa-soft">
            <SlidersHorizontal className="h-4 w-4 text-sage-deep" />
            <span>Up to ₹{maxPrice.toLocaleString("en-IN")}</span>
            <input
              type="range"
              min={300}
              max={2500}
              step={100}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-24 sm:w-28 accent-[#6F8467]"
            />
          </label>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort products"
            className="rounded-full bg-cream border border-border-warm px-4 py-2 text-xs sm:text-sm text-cocoa focus:outline-none focus:border-sage-deep"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs font-medium text-blush-deep hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs text-cocoa-muted mb-6">
        Showing {filteredProducts.length}{" "}
        {filteredProducts.length === 1 ? "creation" : "creations"}
      </p>

      {/* Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filteredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-cream-soft border border-border-warm py-16 px-6 text-center max-w-lg mx-auto">
          <p className="font-serif text-2xl text-cocoa mb-2">No matching pieces found</p>
          <p className="text-sm text-cocoa-soft mb-6">
            Try clearing your search or adjusting the price range to explore all handmade items.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="rounded-full bg-cocoa text-cream px-6 py-2.5 text-sm font-medium hover:bg-cocoa-soft transition-colors"
          >
            View All Products
          </button>
        </div>
      )}
    </div>
  );
}
