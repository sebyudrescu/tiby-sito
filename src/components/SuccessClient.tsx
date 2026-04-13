"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function SuccessClient() {
  const { clearCart } = useCart();

  // Svuota carrello quando si atterra sulla pagina success
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="max-w-3xl mx-auto px-6 py-20 text-center">
      <svg
        className="w-20 h-20 text-green-500 mx-auto mb-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>

      <h1
        className="text-3xl md:text-4xl text-white uppercase tracking-tight mb-3"
        style={{ fontFamily: "var(--font-fjalla)" }}
      >
        Ordine confermato!
      </h1>
      <div className="w-12 h-1 bg-[#F47B00] mx-auto mb-6" />

      <p
        className="text-white/70 text-base mb-3 leading-relaxed"
        style={{ fontFamily: "var(--font-barlow)" }}
      >
        Grazie per il tuo acquisto su <strong className="text-white">Tiberiu Udrescu Coaching</strong>!
        Riceverai a breve una email di conferma con i link per scaricare i tuoi programmi di allenamento.
      </p>
      <p
        className="text-white/40 text-sm mb-10"
        style={{ fontFamily: "var(--font-barlow)" }}
      >
        Controlla anche la cartella spam se non vedi l&apos;email entro pochi minuti.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/"
          className="bg-[#F47B00] text-white px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#d96e00] transition-colors"
          style={{ fontFamily: "var(--font-barlow)" }}
        >
          Torna allo shop
        </Link>
        <Link
          href="/account"
          className="border border-white/30 text-white px-10 py-4 text-sm font-bold uppercase tracking-widest hover:border-white hover:bg-white/5 transition-colors"
          style={{ fontFamily: "var(--font-barlow)" }}
        >
          Area personale
        </Link>
      </div>
    </div>
  );
}
