"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/product-card";
import { EditorialReveal } from "@/components/animations/reveal";

export function NewArrivalsSection() {
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 6);

  return (
    <section
      aria-labelledby="new-arrivals-heading"
      className="border-b border-hairline bg-ivory py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <EditorialReveal>
          <div className="flex flex-col items-start justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
            <div>
              <p className="editorial-label text-stone">
                Season 01 · Just Arrived
              </p>
              <h2
                id="new-arrivals-heading"
                className="editorial-display mt-3 text-4xl text-obsidian sm:text-5xl lg:text-6xl"
              >
                New Arrivals
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 md:items-end">
              <p className="max-w-md text-sm leading-relaxed text-stone md:text-right">
                Six foundational silhouettes introducing the season&apos;s palette of
                warm camel, slate charcoal, and chalk ivory.
              </p>
              <Link
                href="/shop?filter=new-arrivals"
                className="editorial-label inline-flex items-center gap-2 border-b border-obsidian pb-1 text-obsidian transition-colors hover:border-champagne hover:text-champagne"
              >
                <span>View All New Arrivals</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </EditorialReveal>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
          {newArrivals.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
