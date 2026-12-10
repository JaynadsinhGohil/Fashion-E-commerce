"use client";

import React from "react";
import { MotionConfig } from "motion/react";
import { ThemeProvider } from "@/context/theme-context";
import { CartProvider } from "@/context/cart-context";
import { WishlistProvider } from "@/context/wishlist-context";
import { UIProvider } from "@/context/ui-context";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <CartProvider>
          <WishlistProvider>
            <UIProvider>{children}</UIProvider>
          </WishlistProvider>
        </CartProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
