"use client";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import StripeCheckoutButton from "@/components/StripeCheckoutButton";

export default function CheckoutClient() {
  const { items, totalItems, totalPrice } = useCart();

  const formattedTotal = totalPrice.toLocaleString("it-IT", {
    style: "currency",
    currency: "EUR",
  });

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl text-white uppercase tracking-tight mb-4" style={{ fontFamily: "var(--font-fjalla)" }}>
          Checkout
        </h1>
        <div className="w-12 h-1 bg-[#F47B00]" />
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-white/60 mb-6" style={{ fontFamily: "var(--font-barlow)" }}>
            Il carrello è vuoto. Aggiungi qualche prodotto prima di procedere al checkout.
          </p>
          <Link href="/" className="bg-[#F47B00] text-white px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-[#d96e00] transition-colors" style={{ fontFamily: "var(--font-barlow)" }}>
            Vai allo shop
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Riepilogo carrello */}
          <div className="lg:col-span-2 border border-white/10">
            {items.map(({ product, quantity }) => (
              <div key={product.slug} className="flex items-center gap-4 px-5 py-4 border-b border-white/10 last:border-0">
                <div className="relative w-16 h-16 bg-[#1D1C1C] overflow-hidden">
                  <Image src={product.image} alt={product.title} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold uppercase leading-tight" style={{ fontFamily: "var(--font-barlow)" }}>
                    {product.title}
                  </p>
                  <p className="text-white/40 text-xs" style={{ fontFamily: "var(--font-barlow)" }}>
                    Quantità: {quantity}
                  </p>
                </div>
                <p className="text-[#F47B00] font-bold text-sm" style={{ fontFamily: "var(--font-fjalla)" }}>
                  {product.price}
                </p>
              </div>
            ))}
          </div>

          {/* Riepilogo ordine */}
          <div className="lg:col-span-1 bg-[#1D1C1C] border border-white/10 p-6">
            <h2 className="text-white text-lg uppercase tracking-tight mb-5" style={{ fontFamily: "var(--font-fjalla)" }}>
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
              <span className="text-white font-bold uppercase tracking-wide text-sm" style={{ fontFamily: "var(--font-barlow)" }}>
                Totale
              </span>
              <span className="text-white text-2xl font-bold" style={{ fontFamily: "var(--font-fjalla)" }}>
                {formattedTotal}
              </span>
            </div>
            <StripeCheckoutButton
              className="bg-[#F47B00] text-white py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#d96e00] mb-3"
              label="Paga ora con Stripe"
            />

            <p className="text-white/40 text-xs" style={{ fontFamily: "var(--font-barlow)" }}>
              Cliccando su &quot;Paga ora&quot;, accetti i{" "}
              <Link href="/termini-di-servizio" className="underline">termini di servizio</Link>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
