"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { useUI } from "@/context/ui-context";
import { PRODUCTS } from "@/data/products";
import { EDITORIAL_ARTICLES } from "@/data/articles";
import { formatPrice } from "@/lib/format";

const QUICK_TERMS = [
  "Wool Coat",
  "Blazer",
  "Silk Shirt",
  "Cashmere",
  "Leather Tote",
  "Trouser",
];

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useUI();
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSearchOpen, closeSearch]);

  const matchingProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  const matchingArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return EDITORIAL_ARTICLES.slice(0, 2);
    return EDITORIAL_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q)
    ).slice(0, 2);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    closeSearch();
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search Maison Éléra"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-ivory/98 text-obsidian backdrop-blur-md"
        >
          <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 lg:py-14">
            <div className="flex items-center justify-between border-b border-hairline pb-6">
              <span className="editorial-label text-stone">
                Search Maison Éléra
              </span>
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="inline-flex size-10 items-center justify-center border border-hairline text-obsidian transition-colors hover:bg-obsidian hover:text-ivory"
              >
                <X className="size-4 stroke-[1.5]" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-8">
              <div className="relative flex items-center border-b border-obsidian pb-3">
                <Search className="mr-4 size-5 shrink-0 stroke-[1.5] text-stone" />
                <input
                  id="search-overlay-input"
                  name="searchQuery"
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search coats, cashmere, leather goods, or journal essays..."
                  className="w-full bg-transparent font-serif text-2xl font-light text-obsidian placeholder:text-stone/60 focus:outline-none sm:text-3xl"
                />
                <button
                  type="submit"
                  className="editorial-label ml-4 shrink-0 bg-obsidian px-5 py-3 text-ivory transition-colors hover:bg-charcoal"
                >
                  Search
                </button>
              </div>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="editorial-label mr-2 text-stone">
                Suggested:
              </span>
              {QUICK_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="border border-hairline bg-offwhite px-3 py-1.5 text-xs text-charcoal transition-colors hover:border-obsidian"
                >
                  {term}
                </button>
              ))}
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="mb-5 flex items-center justify-between">
                  <p className="editorial-label text-stone">
                    {query.trim() ? "Matching Pieces" : "Curated Highlights"}
                  </p>
                  <Link
                    href={
                      query.trim()
                        ? `/shop?q=${encodeURIComponent(query.trim())}`
                        : "/shop"
                    }
                    onClick={closeSearch}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-obsidian hover:text-champagne"
                  >
                    <span>View all in catalog</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>

                {matchingProducts.length === 0 ? (
                  <p className="border border-hairline bg-offwhite p-8 text-sm text-stone">
                    No pieces matched &ldquo;{query}&rdquo;. Try searching for
                    wool, silk, cashmere, tote, or trouser.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
                    {matchingProducts.map((product) => (
                      <Link
                        key={product.id}
                        href={`/product/${product.slug}`}
                        onClick={closeSearch}
                        className="group block"
                      >
                        <div className="relative aspect-[3/4] overflow-hidden bg-offwhite">
                          <Image
                            src={product.images[0].src}
                            alt={product.images[0].alt}
                            fill
                            sizes="(max-width: 640px) 45vw, 240px"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <h4 className="mt-3 font-serif text-lg font-normal text-obsidian">
                          {product.name}
                        </h4>
                        <p className="text-xs text-stone">
                          {formatPrice(product.price)}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-4">
                <p className="editorial-label mb-5 text-stone">
                  From The Journal
                </p>
                <div className="space-y-4">
                  {matchingArticles.map((article) => (
                    <Link
                      key={article.id}
                      href={`/editorial/${article.slug}`}
                      onClick={closeSearch}
                      className="group flex gap-4 border border-hairline bg-offwhite p-3 transition-colors hover:border-champagne"
                    >
                      <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-beige">
                        <Image
                          src={article.image}
                          alt={article.imageAlt}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-col justify-center">
                        <span className="editorial-label text-stone">
                          {article.category}
                        </span>
                        <h4 className="mt-1 font-serif text-base text-obsidian group-hover:text-champagne">
                          {article.title}
                        </h4>
                        <span className="mt-1 text-[11px] text-stone">
                          {article.readingTime}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
