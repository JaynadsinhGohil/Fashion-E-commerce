"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/product-card";
import { EditorialReveal } from "@/components/animations/reveal";

export function BestSellersSection() {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <section
      aria-labelledby="best-sellers-heading"
      className="border-b border-hairline bg-ivory py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <EditorialReveal>
          <div className="flex flex-col items-start justify-between gap-6 border-b border-hairline pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="editorial-label text-stone">
                Icons of the Maison
              </p>
              <h2
                id="best-sellers-heading"
                className="editorial-display mt-3 text-4xl text-obsidian sm:text-5xl lg:text-6xl"
              >
                Best Sellers
              </h2>
            </div>

            <Link
              href="/shop?sort=featured"
              className="editorial-label inline-flex items-center gap-2 border-b border-obsidian pb-1 text-obsidian transition-colors hover:border-champagne hover:text-champagne"
            >
              <span>Shop All Icons</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </EditorialReveal>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
