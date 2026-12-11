"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS, type ProductCategory, type ProductGender } from "@/data/products";
import { ProductCard } from "@/components/products/product-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SortOption = "featured" | "price-asc" | "price-desc" | "newest";

const CATEGORIES: ("All" | ProductCategory)[] = [
  "All",
  "Clothing",
  "Bags",
  "Shoes",
  "Accessories",
];

const GENDERS: ("All" | ProductGender)[] = ["All", "Women", "Men", "Unisex"];

export function ShopCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialQ = searchParams.get("q") ?? "";
  const initialCategory = (searchParams.get("category") ?? "All") as
    | "All"
    | ProductCategory;
  const initialGender = (searchParams.get("gender") ?? "All") as
    | "All"
    | ProductGender;
  const initialCollection = searchParams.get("collection") ?? "all";
  const initialFilter = searchParams.get("filter") ?? "";
  const initialSort = (searchParams.get("sort") ?? "featured") as SortOption;

  const [query, setQuery] = useState(initialQ);
  const [category, setCategory] = useState<"All" | ProductCategory>(
    CATEGORIES.includes(initialCategory) ? initialCategory : "All"
  );
  const [gender, setGender] = useState<"All" | ProductGender>(
    GENDERS.includes(initialGender) ? initialGender : "All"
  );
  const [collectionSlug, setCollectionSlug] = useState(initialCollection);
  const [onlyNewArrivals, setOnlyNewArrivals] = useState(
    initialFilter === "new-arrivals"
  );
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
    const nextCat = (searchParams.get("category") ?? "All") as
      | "All"
      | ProductCategory;
    setCategory(CATEGORIES.includes(nextCat) ? nextCat : "All");
    const nextGender = (searchParams.get("gender") ?? "All") as
      | "All"
      | ProductGender;
    setGender(GENDERS.includes(nextGender) ? nextGender : "All");
    setCollectionSlug(searchParams.get("collection") ?? "all");
    setOnlyNewArrivals(searchParams.get("filter") === "new-arrivals");
    const nextSort = (searchParams.get("sort") ?? "featured") as SortOption;
    setSortBy(nextSort);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (gender !== "All" && p.gender !== gender && p.gender !== "Unisex") {
        return false;
      }
      if (collectionSlug !== "all" && p.collectionSlug !== collectionSlug) {
        return false;
      }
      if (onlyNewArrivals && !p.isNewArrival) return false;
      if (q) {
        const haystack =
          `${p.name} ${p.subtitle} ${p.category} ${p.description} ${p.colors
            .map((c) => c.name)
            .join(" ")}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    }
    return sorted;
  }, [query, category, gender, collectionSlug, onlyNewArrivals, sortBy]);

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setGender("All");
    setCollectionSlug("all");
    setOnlyNewArrivals(false);
    setSortBy("featured");
    router.replace("/shop");
  };

  const hasActiveFilters =
    query.trim() !== "" ||
    category !== "All" ||
    gender !== "All" ||
    collectionSlug !== "all" ||
    onlyNewArrivals;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="border-b border-hairline pb-8">
        <p className="editorial-label text-stone">
          Maison Éléra · Ready-to-Wear &amp; Objects
        </p>
        <div className="mt-3 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 className="editorial-display text-4xl text-obsidian sm:text-5xl lg:text-6xl">
            {onlyNewArrivals
              ? "New Arrivals"
              : gender !== "All"
              ? `${gender} Collection`
              : category !== "All"
              ? category
              : "The Complete Catalog"}
          </h1>
          <p className="text-xs text-stone">
            Showing{" "}
            <span className="font-mono text-obsidian">
              {filteredProducts.length}
            </span>{" "}
            {filteredProducts.length === 1 ? "piece" : "pieces"}
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-5 border-b border-hairline pb-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 stroke-[1.5] text-stone" />
            <input
              id="catalog-filter-input"
              name="catalogFilter"
              type="search"
              aria-label="Filter catalog by keyword"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search coats, cashmere, silk, leather..."
              className="h-11 w-full border border-hairline bg-ivory pr-9 pl-10 text-xs text-obsidian placeholder:text-stone focus:border-obsidian focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-stone hover:text-obsidian"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => setOnlyNewArrivals((v) => !v)}
              aria-pressed={onlyNewArrivals}
              className={`inline-flex h-11 w-full items-center justify-center gap-2 border px-4 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors sm:w-auto ${
                onlyNewArrivals
                  ? "border-obsidian bg-obsidian text-ivory"
                  : "border-hairline bg-ivory text-obsidian hover:border-obsidian"
              }`}
            >
              <SlidersHorizontal className="size-3.5" />
              <span>New Arrivals Only</span>
            </button>

            <Select
              value={sortBy}
              onValueChange={(val) => setSortBy(val as SortOption)}
            >
              <SelectTrigger
                aria-label="Sort products"
                className="h-11 w-full rounded-none border-hairline bg-ivory text-xs text-obsidian sm:w-[210px]"
              >
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent className="rounded-none border-hairline bg-ivory text-obsidian">
                <SelectItem value="featured">Sort: Featured</SelectItem>
                <SelectItem value="newest">Sort: New Arrivals</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="editorial-label mr-1 text-stone">
              Category:
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`border px-3.5 py-1.5 text-[11px] tracking-[0.14em] uppercase transition-colors ${
                  category === cat
                    ? "border-obsidian bg-obsidian text-ivory"
                    : "border-hairline bg-offwhite text-charcoal hover:border-obsidian"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="editorial-label mr-1 text-stone">Edit:</span>
            {GENDERS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGender(g)}
                className={`border px-3.5 py-1.5 text-[11px] tracking-[0.14em] uppercase transition-colors ${
                  gender === g
                    ? "border-obsidian bg-obsidian text-ivory"
                    : "border-hairline bg-transparent text-charcoal hover:border-obsidian"
                }`}
              >
                {g}
              </button>
            ))}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-2 text-[11px] tracking-[0.14em] uppercase text-error underline underline-offset-4"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="my-16 border border-hairline bg-offwhite p-12 text-center">
          <h2 className="font-serif text-3xl font-light text-obsidian">
            No pieces match your current selection
          </h2>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-stone">
            Adjust your category, gender, or search keywords to explore the full
            Maison Éléra wardrobe.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="editorial-label mt-7 bg-obsidian px-7 py-3.5 text-ivory transition-colors hover:bg-charcoal"
          >
            View All Pieces
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
