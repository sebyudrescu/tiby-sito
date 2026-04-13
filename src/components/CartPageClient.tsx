"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import StripeCheckoutButton from "@/components/StripeCheckoutButton";

export default function CartPageClient() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice, clearCart } = useCart();

  const formattedTotal = totalPrice.toLocaleString("it-IT", {
    style: "currency",
    currency: "EUR",
  });

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <svg className="w-20 h-20 text-white/10 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <h1
          className="text-3xl text-white uppercase tracking-tight mb-4"
          style={{ fontFamily: "var(--font-fjalla)" }}
        >
          Il tuo carrello è vuoto
        </h1>
        <div className="w-12 h-1 bg-[#F47B00] mx-auto mb-6" />
        <p className="text-white/50 mb-10 text-sm" style={{ fontFamily: "var(--font-barlow)" }}>
          Esplora le nostre schede di allenamento e aggiungi i tuoi prodotti preferiti.
        </p>
        <Link
          href="/"
          className="inline-block bg-[#F47B00] text-white px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#d96e00] transition-colors"
          style={{ fontFamily: "var(--font-barlow)" }}
        >
          Vai allo shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1
          className="text-3xl md:text-4xl text-white uppercase tracking-tight mb-4"
          style={{ fontFamily: "var(--font-fjalla)" }}
        >
          Carrello
        </h1>
        <div className="w-12 h-1 bg-[#F47B00]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Items list */}
        <div className="lg:col-span-2">
          <div className="space-y-0 border border-white/10">
            {/* Table header */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 border-b border-white/10 text-white/40 text-xs uppercase tracking-widest" style={{ fontFamily: "var(--font-barlow)" }}>
              <div className="col-span-6">Prodotto</div>
              <div className="col-span-2 text-center">Prezzo</div>
              <div className="col-span-2 text-center">Quantità</div>
              <div className="col-span-2 text-center">Totale</div>
            </div>

            {items.map(({ product, quantity }) => {
              const price = parseFloat(product.price.replace("€", "").replace(",", ".")) || 0;
              const lineTotal = (price * quantity).toLocaleString("it-IT", { style: "currency", currency: "EUR" });

              return (
                <div
                  key={product.slug}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 px-5 py-5 border-b border-white/10 last:border-0 items-center"
                >
                  {/* Product */}
                  <div className="md:col-span-6 flex items-center gap-4">
                    <Link href={`/products/${product.slug}`} className="flex-shrink-0">
                      <div className="relative w-16 h-16 bg-[#1D1C1C] overflow-hidden">
                        <Image src={product.image} alt={product.title} fill className="object-cover" />
                      </div>
                    </Link>
                    <div>
                      <Link href={`/products/${product.slug}`}>
                        <p
                          className="text-white text-sm font-semibold uppercase leading-tight mb-1 hover:text-[#F47B00] transition-colors"
                          style={{ fontFamily: "var(--font-barlow)" }}
                        >
                          {product.title}
                        </p>
                      </Link>
                      <p className="text-white/30 text-xs capitalize" style={{ fontFamily: "var(--font-barlow)" }}>
                        Programmi Tiberiu
                      </p>
                      {product.badge && (
                        <span className="inline-block mt-1 bg-[#F47B00] text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider">
                          {product.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="md:col-span-2 text-center">
                    <p className="text-white/70 text-sm" style={{ fontFamily: "var(--font-barlow)" }}>
                      {product.price}
                    </p>
                  </div>

                  {/* Quantity */}
                  <div className="md:col-span-2 flex items-center justify-center md:justify-center gap-2">
                    <div className="flex items-center border border-white/20">
                      <button
                        onClick={() => updateQuantity(product.slug, quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                        aria-label="Diminuisci"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-white text-sm" style={{ fontFamily: "var(--font-barlow)" }}>
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(product.slug, quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                        aria-label="Aumenta"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(product.slug)}
                      className="text-white/20 hover:text-[#F47B00] transition-colors ml-1"
                      aria-label="Rimuovi"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  {/* Line total */}
                  <div className="md:col-span-2 text-center">
                    <p className="text-[#F47B00] font-bold" style={{ fontFamily: "var(--font-fjalla)" }}>
                      {lineTotal}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between mt-5">
            <Link
              href="/"
              className="text-white/40 text-xs uppercase tracking-wider hover:text-white transition-colors"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              ← Continua lo shopping
            </Link>
            <button
              onClick={clearCart}
              className="text-white/30 text-xs uppercase tracking-wider hover:text-[#F47B00] transition-colors"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Svuota carrello
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-[#1D1C1C] border border-white/10 p-6">
            <h2
              className="text-white text-lg uppercase tracking-tight mb-5"
              style={{ fontFamily: "var(--font-fjalla)" }}
            >
              Riepilogo ordine
            </h2>

            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm">
                <span className="text-white/50" style={{ fontFamily: "var(--font-barlow)" }}>
                  Articoli ({totalItems})
                </span>
                <span className="text-white" style={{ fontFamily: "var(--font-barlow)" }}>
                  {formattedTotal}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/50" style={{ fontFamily: "var(--font-barlow)" }}>
                  Spedizione
                </span>
                <span className="text-green-400 font-semibold text-xs uppercase" style={{ fontFamily: "var(--font-barlow)" }}>
                  Download digitale
                </span>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 mb-6 flex justify-between items-baseline">
              <span
                className="text-white font-bold uppercase tracking-wide text-sm"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Totale
              </span>
              <span
                className="text-white text-2xl font-bold"
                style={{ fontFamily: "var(--font-fjalla)" }}
              >
                {formattedTotal}
              </span>
            </div>

            <StripeCheckoutButton
              className="bg-[#F47B00] text-white py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#d96e00] mb-3"
              label="Procedi al checkout"
            />

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-2 mt-4">
              {[
                { icon: "🔒", text: "Sicuro" },
                { icon: "📱", text: "Download" },
                { icon: "⭐", text: "Qualità" },
              ].map((b) => (
                <div key={b.text} className="text-center">
                  <div className="text-lg mb-0.5">{b.icon}</div>
                  <p className="text-white/30 text-[10px] uppercase tracking-wide" style={{ fontFamily: "var(--font-barlow)" }}>
                    {b.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Payment badges */}
            <div className="flex gap-2 items-center justify-center mt-5 pt-4 border-t border-white/10 flex-wrap">
              <div className="bg-white rounded px-2 py-0.5 text-[10px] font-bold text-[#1A1F71]">VISA</div>
              <div className="flex items-center rounded overflow-hidden">
                <div className="w-4 h-4 rounded-full bg-[#EB001B]"></div>
                <div className="w-4 h-4 rounded-full bg-[#F79E1B] -ml-1.5"></div>
              </div>
              <div className="bg-[#003087] rounded px-2 py-0.5 text-[10px] font-bold text-white">PayPal</div>
              <div className="bg-[#006FCF] rounded px-2 py-0.5 text-[10px] font-bold text-white">AMEX</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
