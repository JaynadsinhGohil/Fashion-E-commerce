"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Product } from "@/data/products";

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  imageAlt: string;
  color: string;
  colorHex: string;
  size: string;
  quantity: number;
}

export interface DemoOrder {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  email: string;
  shippingCity: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isCartOpen: boolean;
  isHydrated: boolean;
  demoOrders: DemoOrder[];
  openCart: () => void;
  closeCart: () => void;
  addItem: (
    product: Product,
    options: { colorName: string; colorHex: string; size: string; quantity?: number }
  ) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  recordDemoOrder: (order: DemoOrder) => void;
}

const CART_STORAGE_KEY = "maison_elera_cart_v1";
const ORDERS_STORAGE_KEY = "maison_elera_demo_orders_v1";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [demoOrders, setDemoOrders] = useState<DemoOrder[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setItems(parsed);
      }
      const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (savedOrders) {
        const parsedOrders = JSON.parse(savedOrders);
        if (Array.isArray(parsedOrders)) setDemoOrders(parsedOrders);
      }
    } catch {
      // Ignore storage read errors in restricted environments
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors
    }
  }, [items, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(demoOrders));
    } catch {
      // Ignore quota errors
    }
  }, [demoOrders, isHydrated]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addItem = useCallback(
    (
      product: Product,
      options: { colorName: string; colorHex: string; size: string; quantity?: number }
    ) => {
      const qty = Math.max(1, options.quantity ?? 1);
      const key = `${product.id}__${options.colorName}__${options.size}`;
      const primaryImage = product.images[0];

      setItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.key === key);
        if (existingIndex > -1) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + qty }
              : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            subtitle: product.subtitle,
            price: product.price,
            image: primaryImage?.src ?? "/images/product-sculpted-wool-coat.jpg",
            imageAlt: primaryImage?.alt ?? product.name,
            color: options.colorName,
            colorHex: options.colorHex,
            size: options.size,
            quantity: qty,
          },
        ];
      });
      setIsCartOpen(true);
    },
    []
  );

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const recordDemoOrder = useCallback((order: DemoOrder) => {
    setDemoOrders((prev) => [order, ...prev]);
    setItems([]);
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      isCartOpen,
      isHydrated,
      demoOrders,
      openCart,
      closeCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      recordDemoOrder,
    }),
    [
      items,
      itemCount,
      subtotal,
      isCartOpen,
      isHydrated,
      demoOrders,
      openCart,
      closeCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      recordDemoOrder,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
