"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Eye, Heart, Plus } from "lucide-react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { useUI } from "@/context/ui-context";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { openQuickView } = useUI();

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const defaultSize = product.sizes.includes("M")
    ? "M"
    : product.sizes[0] ?? "One Size";
  const wishlisted = isWishlisted(product.id);
  const primaryImage = product.images[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, {
      colorName: activeColor.name,
      colorHex: activeColor.hex,
      size: defaultSize,
      quantity: 1,
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(product);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.08, 0.32),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col"
      data-testid={`product-card-${product.slug}`}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-offwhite">
        <Link
          href={`/product/${product.slug}`}
          className="relative block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={primaryImage.src}
            alt={primaryImage.alt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
        </Link>

        {/* Top Row: Badge & Wishlist */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between">
          {product.badge ? (
            <span className="bg-ivory/90 px-2.5 py-1 text-[10px] font-medium tracking-[0.18em] uppercase text-obsidian backdrop-blur-xs">
              {product.badge}
            </span>
          ) : (
            <span />
          )}

          <motion.button
            type="button"
            onClick={handleWishlist}
            whileTap={{ scale: 0.85 }}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            }
            data-testid={`wishlist-btn-${product.slug}`}
            className="pointer-events-auto inline-flex size-8 items-center justify-center bg-ivory/90 text-obsidian backdrop-blur-xs transition-colors hover:bg-obsidian hover:text-ivory"
          >
            <Heart
              className={`size-3.5 stroke-[1.5] transition-colors ${
                wishlisted ? "fill-champagne text-champagne" : ""
              }`}
            />
          </motion.button>
        </div>

        {/* Bottom Action Bar (Desktop Hover + Touch Accessible) */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-100 transition-all duration-300 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
          <button
            type="button"
            onClick={handleQuickView}
            aria-label={`Quick view ${product.name}`}
            data-testid={`quick-view-btn-${product.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 border border-hairline bg-ivory/95 px-2.5 py-2.5 text-[10px] font-medium tracking-[0.16em] uppercase text-obsidian backdrop-blur-xs transition-colors hover:border-obsidian"
          >
            <Eye className="size-3 stroke-[1.5]" />
            <span>Quick View</span>
          </button>
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Add ${product.name} to bag`}
            data-testid={`quick-add-btn-${product.slug}`}
            className="inline-flex items-center justify-center gap-1 bg-obsidian/95 px-3 py-2.5 text-[10px] font-medium tracking-[0.16em] uppercase text-ivory backdrop-blur-xs transition-colors hover:bg-charcoal"
          >
            <Plus className="size-3 stroke-[1.75]" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-4 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] tracking-[0.18em] uppercase text-stone">
              {product.category} · {product.gender}
            </p>
            <Link
              href={`/product/${product.slug}`}
              className="mt-0.5 block font-serif text-lg font-normal leading-snug text-obsidian transition-colors hover:text-champagne"
            >
              {product.name}
            </Link>
          </div>
          <span className="shrink-0 pt-3 text-sm font-normal text-charcoal">
            {formatPrice(product.price)}
          </span>
        </div>

        {/* Color Swatches */}
        <div className="mt-1 flex items-center gap-2">
          {product.colors.map((color, idx) => {
            const active = idx === selectedColorIdx;
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => setSelectedColorIdx(idx)}
                aria-label={`Select color ${color.name} for ${product.name}`}
                aria-pressed={active}
                title={color.name}
                className={`size-3.5 rounded-full border transition-transform ${
                  active
                    ? "scale-110 border-obsidian ring-1 ring-obsidian ring-offset-2 ring-offset-ivory"
                    : "border-hairline hover:scale-110"
                }`}
                style={{ backgroundColor: color.hex }}
              />
            );
          })}
          <span className="ml-1 text-[11px] text-stone">
            {activeColor.name}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
