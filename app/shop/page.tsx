import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/shop/shop-catalog";

export const metadata: Metadata = {
  title: "Shop Collection",
  description:
    "Browse the Maison Éléra catalog of sculpted coats, architectural tailoring, mulberry silk, cashmere knitwear, and Italian leather goods.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12">
          <p className="editorial-label text-stone">Loading catalog...</p>
        </div>
      }
    >
      <ShopCatalog />
    </Suspense>
  );
}
