"use client";
import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useUI } from "@/context/UIContext";
import StripeCheckoutButton from "@/components/StripeCheckoutButton";

export default function CartDrawer() {
  const { cartOpen: open, closeCart: onClose } = useUI();
  const { items, removeItem, updateQuantity, totalItems, totalPrice } = useCart();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const formattedTotal = totalPrice.toLocaleString("it-IT", {
    style: "currency",
    currency: "EUR",
  });

  // URL di checkout esterno (o fallback alla nostra pagina /checkout)
  const checkoutUrl = process.env.NEXT_PUBLIC_EXTERNAL_CHECKOUT_URL || "/checkout";

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md z-[95] bg-[#0B051D] border-l border-white/10 flex flex-col transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <h2
              className="text-white text-lg uppercase tracking-tight"
              style={{ fontFamily: "var(--font-fjalla)" }}
            >
              Carrello
            </h2>
            {totalItems > 0 && (
              <span className="bg-[#F47B00] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-white/50 hover:text-white transition-colors"
            aria-label="Chiudi carrello"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <svg className="w-16 h-16 text-white/10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <p
                className="text-white/30 text-sm uppercase tracking-wider"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Il tuo carrello è vuoto
              </p>
              <Link
                href="/"
                onClick={onClose}
                className="text-[#F47B00] text-xs font-bold uppercase tracking-widest hover:text-white transition-colors"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Scopri i prodotti →
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.slug}
                  className="flex gap-4 py-4 border-b border-white/10 last:border-0"
                >
                  {/* Image */}
                  <Link href={`/products/${product.slug}`} onClick={onClose} className="flex-shrink-0">
                    <div className="relative w-20 h-20 bg-black overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </Link>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <Link href={`/products/${product.slug}`} onClick={onClose}>
                      <p
                        className="text-white text-xs font-semibold uppercase leading-tight mb-1 hover:text-[#F47B00] transition-colors"
                        style={{ fontFamily: "var(--font-barlow)" }}
                      >
                        {product.title}
                      </p>
                    </Link>
                    <p
                      className="text-[#F47B00] font-bold text-sm mb-3"
                      style={{ fontFamily: "var(--font-fjalla)" }}
                    >
                      {product.price}
                    </p>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-white/20">
                        <button
                          onClick={() => updateQuantity(product.slug, quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors text-sm"
                          aria-label="Diminuisci quantità"
                        >
                          −
                        </button>
                        <span
                          className="w-8 text-center text-white text-sm"
                          style={{ fontFamily: "var(--font-barlow)" }}
                        >
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.slug, quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors text-sm"
                          aria-label="Aumenta quantità"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(product.slug)}
                        className="text-white/30 hover:text-[#F47B00] transition-colors"
                        aria-label="Rimuovi prodotto"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-white/10 px-6 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span
                className="text-white/60 text-sm uppercase tracking-wide"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Totale
              </span>
              <span
                className="text-white text-xl font-bold"
                style={{ fontFamily: "var(--font-fjalla)" }}
              >
                {formattedTotal}
              </span>
            </div>
            <StripeCheckoutButton
              className="bg-[#F47B00] text-white py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#d96e00]"
              label="Vai al checkout"
              onClose={onClose}
            />


            <Link
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="block w-full border border-white/20 text-white/80 py-3 text-xs font-bold uppercase tracking-widest hover:border-white/40 hover:text-white transition-colors text-center"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Vai al carrello
            </Link>

            {/* Express checkout spostato sotto "Vai al carrello" */}
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/checkout"
                onClick={onClose}
                aria-label="Checkout con Shop Pay"
                className="block w-full bg-[#5a31f4] text-white py-3 text-xs font-bold uppercase tracking-widest hover:brightness-110 transition text-center flex items-center justify-center gap-2"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.55 3.1c-.6 1.9-1.1 3.8-1.6 5.7-.3 1.1-.6 2.1-.9 3.2-.1.3-.2.5-.6.5H6.8c-.4 0-.6.1-.7.5-.3 1.1-.6 2.2-.9 3.3 0 .2 0 .3.2.3h1.8c.3 0 .4-.1.5-.4.1-.5.3-1 .4-1.5.1-.3.2-.4.6-.4h1.5c.4 0 .6-.1.7-.5.7-2.4 1.3-4.8 2-7.1.2-.8.5-1.6.7-2.4 0-.2 0-.3-.3-.3h-1.9c-.2 0-.3.1-.3.2z"/>
                  <path d="M18.1 9.3c-1.4 0-2.5 1-2.5 2.4 0 1.5 1.1 2.5 2.6 2.5.6 0 1.1-.1 1.6-.4.1-.1.2 0 .2.1v.2c0 1.4-.8 2.1-2.2 2.1-.8 0-1.5-.2-2.2-.5-.2-.1-.3 0-.4.2l-.4 1.2c-.1.2 0 .3.1.4.9.4 1.9.6 3 .6 2.7 0 4.2-1.4 4.2-4V9.6c0-.2-.1-.3-.3-.3h-1.2c-.2 0-.3.1-.3.3v.3h-.1c-.5-.4-1.1-.6-1.8-.6zm.5 1.6c.9 0 1.6.7 1.6 1.5s-.7 1.5-1.6 1.5-1.5-.6-1.5-1.5.6-1.5 1.5-1.5z"/>
                </svg>
                Shop Pay
              </Link>
              <Link
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                aria-label="Checkout con PayPal"
                className="block w-full bg-[#003087] text-white py-3 text-xs font-bold uppercase tracking-widest hover:brightness-110 transition text-center flex items-center justify-center gap-2"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#003087" d="M0 0h24v24H0z" fillOpacity="0"/>
                  <path fill="#009cde" d="M17.5 5.5c-.9-.6-2.1-.9-3.7-.9H8.9c-.3 0-.6.2-.6.5L6.2 18.6c0 .2.1.3.3.3H10l.5-3.2v.1c.1-.3.3-.5.6-.5h1.2c2.6 0 4.6-1.1 5.2-4.1.2-1.1 0-2-.6-2.7-.4-.5-1-.9-1.7-1z"/>
                  <path fill="#003087" d="M18.6 8.4c-.6-.7-1.4-1.1-2.4-1.3-.2 0-.3-.1-.5-.1-1.1-.1-2.3 0-3.4 0-.4 0-.7.3-.8.6l-.6 3.7c.1-.3.4-.5.8-.5h1.8c.9 0 1.7-.1 2.4-.4.2-.1.4-.2.6-.3.8-.4 1.3-1 1.5-1.7.1-.1.1-.1.1-.2z"/>
                </svg>
                PayPal
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
