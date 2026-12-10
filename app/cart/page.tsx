"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/cart-context";
import {
  COMPLIMENTARY_SHIPPING_THRESHOLD,
  formatPrice,
  getShippingRemaining,
} from "@/lib/format";

export default function CartPage() {
  const {
    items,
    subtotal,
    itemCount,
    isHydrated,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const remaining = getShippingRemaining(subtotal);
  const shippingFee =
    subtotal === 0 || subtotal >= COMPLIMENTARY_SHIPPING_THRESHOLD ? 0 : 35;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="flex flex-col items-start justify-between gap-6 border-b border-hairline pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="editorial-label text-stone">Maison Éléra</p>
          <h1 className="editorial-display mt-3 text-4xl text-obsidian sm:text-5xl lg:text-6xl">
            Shopping Bag ({itemCount})
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="editorial-label text-stone underline underline-offset-4 hover:text-error"
          >
            Empty Bag
          </button>
        )}
      </div>

      {!isHydrated ? (
        <div className="py-16 text-xs text-stone">
          Loading shopping bag...
        </div>
      ) : items.length === 0 ? (
        <div className="my-14 border border-hairline bg-offwhite p-12 text-center">
          <div className="mx-auto flex size-14 items-center justify-center border border-hairline bg-ivory">
            <ShoppingBag className="size-5 stroke-[1.25] text-stone" />
          </div>
          <h2 className="mt-5 font-serif text-3xl font-light text-obsidian">
            Your shopping bag is empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-stone">
            Begin with The Autumn Edit or explore our permanent Signature
            Essentials.
          </p>
          <Link
            href="/shop"
            className="editorial-label mt-8 inline-flex items-center gap-2 bg-obsidian px-8 py-4 text-ivory transition-colors hover:bg-charcoal"
          >
            <span>Browse Pieces</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ul className="divide-y divide-hairline border-t border-b border-hairline">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    className="relative h-36 w-28 shrink-0 overflow-hidden bg-offwhite"
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-[10px] tracking-[0.18em] uppercase text-stone">
                        {item.subtitle}
                      </p>
                      <Link
                        href={`/product/${item.slug}`}
                        className="mt-1 block font-serif text-2xl font-light text-obsidian hover:text-champagne"
                      >
                        {item.name}
                      </Link>
                      <div className="mt-2 flex items-center gap-2 text-xs text-stone">
                        <span
                          className="inline-block size-3 rounded-full border border-hairline"
                          style={{ backgroundColor: item.colorHex }}
                        />
                        <span>{item.color}</span>
                        <span>·</span>
                        <span>Size {item.size}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="inline-flex items-center border border-hairline bg-ivory">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex size-9 items-center justify-center hover:bg-offwhite"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="min-w-9 text-center font-mono text-xs">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex size-9 items-center justify-center hover:bg-offwhite"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>

                      <span className="min-w-20 text-right text-sm font-medium text-obsidian">
                        {formatPrice(item.price * item.quantity)}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="p-2 text-stone hover:text-error"
                      >
                        <Trash2 className="size-4 stroke-[1.5]" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-hairline bg-offwhite p-8">
              <p className="editorial-label text-stone">Order Summary</p>
              <div className="mt-6 space-y-3 border-b border-hairline pb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-stone">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone">Express Courier</span>
                  <span>
                    {shippingFee === 0
                      ? "Complimentary"
                      : formatPrice(shippingFee)}
                  </span>
                </div>
                {remaining > 0 && (
                  <p className="text-[11px] text-stone">
                    Add {formatPrice(remaining)} more for complimentary express
                    delivery.
                  </p>
                )}
              </div>

              <div className="mt-6 flex items-baseline justify-between">
                <span className="editorial-label text-obsidian">Total</span>
                <span className="font-serif text-3xl text-obsidian">
                  {formatPrice(subtotal + shippingFee)}
                </span>
              </div>

              <Link
                href="/checkout"
                className="editorial-label mt-8 flex w-full items-center justify-center gap-2 bg-obsidian px-6 py-4 text-ivory transition-colors hover:bg-charcoal"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="size-3.5" />
              </Link>
              <Link
                href="/shop"
                className="editorial-label mt-4 block text-center text-stone hover:text-obsidian"
              >
                Continue Browsing
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
