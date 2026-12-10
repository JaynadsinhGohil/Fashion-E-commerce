"use client";

import React from "react";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { useWishlist } from "@/context/wishlist-context";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/product-card";

export default function WishlistPage() {
  const { wishlistIds, clearWishlist, isHydrated } = useWishlist();

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="flex flex-col items-start justify-between gap-6 border-b border-hairline pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="editorial-label text-stone">Private Curation</p>
          <h1 className="editorial-display mt-3 text-4xl text-obsidian sm:text-5xl lg:text-6xl">
            Wishlist
          </h1>
        </div>
        {savedProducts.length > 0 && (
          <button
            type="button"
            onClick={clearWishlist}
            className="editorial-label text-stone underline underline-offset-4 hover:text-error"
          >
            Clear Saved Pieces
          </button>
        )}
      </div>

      {!isHydrated ? (
        <div className="py-16 text-xs text-stone">
          Loading saved pieces...
        </div>
      ) : savedProducts.length === 0 ? (
        <div className="my-14 border border-hairline bg-offwhite p-12 text-center">
          <div className="mx-auto flex size-14 items-center justify-center border border-hairline bg-ivory">
            <Heart className="size-5 stroke-[1.25] text-stone" />
          </div>
          <h2 className="mt-5 font-serif text-3xl font-light text-obsidian">
            Your wishlist is currently empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-stone">
            Save coats, tailoring, silk essentials, and calfskin pieces as you
            browse to curate your seasonal wardrobe.
          </p>
          <Link
            href="/shop"
            className="editorial-label mt-8 inline-flex items-center gap-2 bg-obsidian px-8 py-4 text-ivory transition-colors hover:bg-charcoal"
          >
            <span>Explore Collection</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {savedProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
