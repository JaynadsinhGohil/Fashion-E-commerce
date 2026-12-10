"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCart } from "@/context/cart-context";
import {
  COMPLIMENTARY_SHIPPING_THRESHOLD,
  formatPrice,
  getShippingRemaining,
} from "@/lib/format";

export function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();

  const remaining = getShippingRemaining(subtotal);
  const progress = Math.min(
    100,
    (subtotal / COMPLIMENTARY_SHIPPING_THRESHOLD) * 100
  );

  return (
    <Sheet open={isCartOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent
        side="right"
        className="flex w-full flex-col border-l border-hairline bg-ivory p-0 text-obsidian sm:max-w-md"
      >
        <SheetHeader className="border-b border-hairline px-6 py-5">
          <SheetTitle className="font-serif text-2xl font-light tracking-wide text-obsidian">
            Shopping Bag ({itemCount})
          </SheetTitle>
          <SheetDescription className="text-xs text-stone">
            {remaining === 0
              ? "Your order qualifies for complimentary express courier delivery."
              : `Add ${formatPrice(remaining)} more for complimentary express delivery.`}
          </SheetDescription>
          <div className="mt-3 h-1 w-full overflow-hidden bg-beige">
            <div
              className="h-full bg-champagne transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="flex size-14 items-center justify-center border border-hairline bg-offwhite">
                <ShoppingBag className="size-5 stroke-[1.25] text-stone" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-light text-obsidian">
                Your bag is empty
              </h3>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-stone">
                Explore our seasonal silhouettes, sculpted outerwear, and
                hand-finished leather goods.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="editorial-label mt-7 inline-block bg-obsidian px-7 py-3.5 text-ivory transition-colors hover:bg-charcoal"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-hairline">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-5 first:pt-0">
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={closeCart}
                    className="relative h-28 w-22 shrink-0 overflow-hidden bg-offwhite"
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="88px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeCart}
                          className="font-serif text-lg leading-tight text-obsidian hover:text-champagne"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1 text-stone transition-colors hover:text-error"
                        >
                          <Trash2 className="size-3.5 stroke-[1.5]" />
                        </button>
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-[11px] text-stone">
                        <span
                          className="inline-block size-2.5 rounded-full border border-hairline"
                          style={{ backgroundColor: item.colorHex }}
                        />
                        <span>{item.color}</span>
                        <span>·</span>
                        <span>Size {item.size}</span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center border border-hairline bg-ivory">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex size-7 items-center justify-center text-charcoal transition-colors hover:bg-offwhite"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="min-w-7 text-center font-mono text-xs">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex size-7 items-center justify-center text-charcoal transition-colors hover:bg-offwhite"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <span className="text-sm font-medium text-obsidian">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-hairline bg-offwhite px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="editorial-label text-stone">Subtotal</span>
              <span className="font-serif text-xl text-obsidian">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-stone">
              Complimentary signature gift presentation included. Taxes calculated
              at checkout.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={closeCart}
                className="editorial-label flex items-center justify-center border border-obsidian bg-transparent px-4 py-3.5 text-obsidian transition-colors hover:bg-beige"
              >
                View Bag
              </Link>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="editorial-label flex items-center justify-center bg-obsidian px-4 py-3.5 text-ivory transition-colors hover:bg-charcoal"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
