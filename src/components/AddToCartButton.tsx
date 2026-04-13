"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useUI } from "@/context/UIContext";
import { Product } from "@/lib/products";

interface AddToCartButtonProps {
  product: Product;
  onCartOpen?: () => void;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const { openCart } = useUI();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    openCart();
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <button
      onClick={handleAdd}
      className={`w-full py-4 text-sm font-bold uppercase tracking-widest transition-colors ${
        added
          ? "bg-green-600 text-white"
          : "bg-[#F47B00] text-white hover:bg-[#d96e00]"
      }`}
      style={{ fontFamily: "var(--font-barlow)" }}
    >
      {added ? "✓ Aggiunto al carrello!" : "Aggiungi al carrello"}
    </button>
  );
}
