"use client";

import React from "react";
import Link from "next/link";
import { Heart, Package, User } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { formatPrice } from "@/lib/format";

export default function AccountPage() {
  const { demoOrders, itemCount, subtotal } = useCart();
  const { wishlistIds } = useWishlist();

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="border-b border-hairline pb-8">
        <p className="editorial-label text-stone">
          Client Profile · Local Session Demo
        </p>
        <h1 className="editorial-display mt-3 text-4xl text-obsidian sm:text-5xl lg:text-6xl">
          Your Account
        </h1>
        <p className="mt-3 max-w-xl text-xs leading-relaxed text-stone">
          This client-side demonstration profile displays your saved wishlist,
          active shopping bag, and simulated orders created in this browser.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        <div className="border border-hairline bg-offwhite p-7">
          <User className="size-5 stroke-[1.5] text-champagne" />
          <h2 className="mt-4 font-serif text-2xl font-light text-obsidian">
            Private Membership
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-stone">
            Guest Client · Paris &amp; International Concierge
          </p>
          <p className="mt-4 font-mono text-[11px] text-charcoal">
            Preferred Fit: Relaxed Architectural (EU 38 / M)
          </p>
        </div>

        <div className="border border-hairline bg-offwhite p-7">
          <Heart className="size-5 stroke-[1.5] text-champagne" />
          <h2 className="mt-4 font-serif text-2xl font-light text-obsidian">
            Saved Wishlist ({wishlistIds.length})
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-stone">
            Pieces curated across ready-to-wear, silk, and calfskin leather.
          </p>
          <Link
            href="/wishlist"
            className="editorial-label mt-5 inline-block border-b border-obsidian pb-1 text-obsidian"
          >
            View Wishlist →
          </Link>
        </div>

        <div className="border border-hairline bg-offwhite p-7">
          <Package className="size-5 stroke-[1.5] text-champagne" />
          <h2 className="mt-4 font-serif text-2xl font-light text-obsidian">
            Active Bag ({itemCount})
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-stone">
            Current bag value: {formatPrice(subtotal)}
          </p>
          <Link
            href="/cart"
            className="editorial-label mt-5 inline-block border-b border-obsidian pb-1 text-obsidian"
          >
            Open Shopping Bag →
          </Link>
        </div>
      </div>

      <section className="mt-16 border-t border-hairline pt-12">
        <h2 className="font-serif text-3xl font-light text-obsidian">
          Simulated Demo Orders ({demoOrders.length})
        </h2>

        {demoOrders.length === 0 ? (
          <div className="mt-6 border border-hairline bg-offwhite p-8 text-xs text-stone">
            No simulated demo orders recorded yet. Add a piece to your bag and
            complete the{" "}
            <Link href="/checkout" className="text-obsidian underline">
              Demo Checkout
            </Link>{" "}
            to preview order history here.
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            {demoOrders.map((order) => (
              <div
                key={order.orderNumber}
                className="border border-hairline bg-offwhite p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
                  <div>
                    <span className="font-mono text-xs text-obsidian">
                      {order.orderNumber}
                    </span>
                    <span className="ml-3 text-xs text-stone">
                      {order.createdAt} · {order.shippingCity}
                    </span>
                  </div>
                  <span className="font-serif text-xl text-obsidian">
                    {formatPrice(order.total)}
                  </span>
                </div>
                <ul className="mt-4 space-y-1.5 text-xs text-charcoal">
                  {order.items.map((item) => (
                    <li key={item.key}>
                      {item.name} — {item.color}, Size {item.size} ×{" "}
                      {item.quantity}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
