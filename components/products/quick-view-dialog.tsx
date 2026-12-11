"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useUI } from "@/context/ui-context";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { formatPrice } from "@/lib/format";

export function QuickViewDialog() {
  const { quickViewProduct, closeQuickView } = useUI();
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!quickViewProduct) return;
    setColorIdx(0);
    setSize(
      quickViewProduct.sizes.includes("M")
        ? "M"
        : quickViewProduct.sizes[0] ?? "One Size"
    );
    setAdded(false);
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const selectedColor =
    quickViewProduct.colors[colorIdx] ?? quickViewProduct.colors[0];
  const wishlisted = isWishlisted(quickViewProduct.id);

  const handleAddToBag = () => {
    addItem(quickViewProduct, {
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      size: size || quickViewProduct.sizes[0],
      quantity: 1,
    });
    setAdded(true);
    setTimeout(() => {
      closeQuickView();
    }, 350);
  };

  return (
    <Dialog
      open={Boolean(quickViewProduct)}
      onOpenChange={(open) => !open && closeQuickView()}
    >
      <DialogContent className="max-h-[92dvh] max-w-3xl gap-0 overflow-y-auto border-hairline bg-ivory p-0 text-obsidian sm:rounded-none">
        <div className="grid sm:grid-cols-2">
          <div className="relative aspect-[3/4] w-full bg-offwhite">
            <Image
              src={quickViewProduct.images[0].src}
              alt={quickViewProduct.images[0].alt}
              fill
              sizes="(max-width: 640px) 100vw, 400px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="editorial-label text-stone">
                {quickViewProduct.category} · {quickViewProduct.subtitle}
              </p>
              <DialogTitle className="mt-2 font-serif text-3xl font-light text-obsidian">
                {quickViewProduct.name}
              </DialogTitle>
              <p className="mt-2 font-serif text-xl text-charcoal">
                {formatPrice(quickViewProduct.price)}
              </p>
              <DialogDescription className="mt-4 text-xs leading-relaxed text-stone">
                {quickViewProduct.description}
              </DialogDescription>

              {/* Color Selector */}
              <div className="mt-6">
                <span className="editorial-label text-stone">
                  Color: <strong className="text-obsidian">{selectedColor.name}</strong>
                </span>
                <div className="mt-2.5 flex gap-2.5">
                  {quickViewProduct.colors.map((c, idx) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setColorIdx(idx)}
                      aria-label={`Color ${c.name}`}
                      className={`size-6 rounded-full border transition-transform ${
                        idx === colorIdx
                          ? "border-obsidian ring-1 ring-obsidian ring-offset-2 ring-offset-ivory"
                          : "border-hairline"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mt-6">
                <span className="editorial-label text-stone">Select Size</span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`min-w-11 border px-3 py-2 text-xs transition-colors ${
                        size === s
                          ? "border-obsidian bg-obsidian text-ivory"
                          : "border-hairline bg-transparent text-obsidian hover:border-obsidian"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="editorial-label flex flex-1 items-center justify-center gap-2 bg-obsidian px-5 py-4 text-ivory transition-colors hover:bg-charcoal"
                >
                  {added ? (
                    <>
                      <Check className="size-3.5" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <span>Add to Bag</span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  aria-label="Toggle wishlist"
                  className="flex size-12 items-center justify-center border border-hairline text-obsidian transition-colors hover:border-obsidian"
                >
                  <Heart
                    className={`size-4 stroke-[1.5] ${
                      wishlisted ? "fill-champagne text-champagne" : ""
                    }`}
                  />
                </button>
              </div>

              <Link
                href={`/product/${quickViewProduct.slug}`}
                onClick={closeQuickView}
                className="editorial-label block py-2 text-center text-stone underline-offset-4 hover:text-obsidian hover:underline"
              >
                View Full Product Details →
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
