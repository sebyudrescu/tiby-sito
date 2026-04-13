"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

interface StripeCheckoutButtonProps {
  className?: string;
  label?: string;
  onClose?: () => void;
}

export default function StripeCheckoutButton({
  className = "",
  label = "Vai al checkout",
  onClose,
}: StripeCheckoutButtonProps) {
  const { items } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setLoading(true);
    setError(null);
    onClose?.();

    try {
      const res = await fetch("/api/checkout/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            slug: i.product.slug,
            title: i.product.title,
            price: i.product.price,
            image: i.product.image,
            quantity: i.quantity,
          })),
        }),
      });

      const raw = await res.text();
      let data: { url?: string; error?: string } = {};

      if (raw) {
        try {
          data = JSON.parse(raw);
        } catch {
          data = { error: `Risposta non valida dal server (${res.status})` };
        }
      }

      if (!res.ok || !data.url) {
        throw new Error(data.error || "Errore durante la creazione della sessione di checkout");
      }

      window.location.href = data.url;
    } catch (err) {
      const e = err as Error;
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <button
        onClick={handleCheckout}
        disabled={loading || items.length === 0}
        className={`block w-full text-center transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
        style={{ fontFamily: "var(--font-barlow)" }}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Caricamento...
          </span>
        ) : label}
      </button>
      {error && (
        <p className="text-red-400 text-xs mt-2 text-center" style={{ fontFamily: "var(--font-barlow)" }}>
          {error}
        </p>
      )}
    </div>
  );
}
