"use client";
import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";
import { Product, getProductBySlug } from "@/lib/products";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | null>(null);

function parsePrice(price: string): number {
  return parseFloat(price.replace("€", "").replace(",", ".")) || 0;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem("warfit_cart_v1") : null;
      if (!raw) return;
      const parsed: Array<{ slug: string; quantity: number }> = JSON.parse(raw);
      const restored: CartItem[] = parsed
        .map((row) => {
          const prod = getProductBySlug(row.slug);
          if (!prod) return null;
          return { product: prod, quantity: Math.max(1, Math.floor(row.quantity || 1)) };
        })
        .filter(Boolean) as CartItem[];
      if (restored.length) setItems(restored);
    } catch (e) {
      console.warn("Cart hydrate error", e);
    }
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    try {
      const minimal = items.map((i) => ({ slug: i.product.slug, quantity: i.quantity }));
      localStorage.setItem("warfit_cart_v1", JSON.stringify(minimal));
    } catch (e) {
      console.warn("Cart persist error", e);
    }
  }, [items]);

  const addItem = useCallback((product: Product) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.slug === product.slug);
      if (existing) {
        return prev.map((i) =>
          i.product.slug === product.slug ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((slug: string) => {
    setItems((prev) => prev.filter((i) => i.product.slug !== slug));
  }, []);

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.product.slug !== slug));
    } else {
      setItems((prev) =>
        prev.map((i) => (i.product.slug === slug ? { ...i, quantity } : i))
      );
    }
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce(
    (sum, i) => sum + parsePrice(i.product.price) * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
