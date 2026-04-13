"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

// SearchModalInner viene montato solo quando open=true (tramite il wrapper sotto),
// quindi useState("") parte sempre da zero → nessun setState in effect.
function SearchModalInner({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = query.trim().length >= 1
    ? products.filter((p) =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      )
    : products;

  // Focus automatico all'apertura
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Chiudi con ESC
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // Blocca scroll body
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl mt-20 mx-4 bg-[#0B051D] border border-white/10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input */}
        <div className="flex items-center border-b border-white/10 px-5 py-4 gap-3">
          <svg className="w-5 h-5 text-white/40 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca prodotti..."
            className="flex-1 bg-transparent text-white placeholder-white/30 text-sm outline-none"
            style={{ fontFamily: "var(--font-barlow)" }}
          />
          <button
            onClick={onClose}
            className="text-white/40 hover:text-white transition-colors text-xs uppercase tracking-widest"
            style={{ fontFamily: "var(--font-barlow)" }}
          >
            ESC
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto">
          {results.length === 0 ? (
            <div className="py-12 text-center text-white/40 text-sm" style={{ fontFamily: "var(--font-barlow)" }}>
              Nessun prodotto trovato per &quot;{query}&quot;
            </div>
          ) : (
            <ul>
              {results.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-4 px-5 py-3 hover:bg-white/5 transition-colors group"
                  >
                    <div className="relative w-12 h-12 flex-shrink-0 overflow-hidden bg-black">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-white text-sm font-semibold uppercase truncate group-hover:text-[#F47B00] transition-colors"
                        style={{ fontFamily: "var(--font-barlow)" }}
                      >
                        {product.title}
                      </p>
                      <p className="text-white/40 text-xs" style={{ fontFamily: "var(--font-barlow)" }}>
                        Programmi Tiberiu
                      </p>
                    </div>
                    <p className="text-[#F47B00] font-bold text-sm flex-shrink-0" style={{ fontFamily: "var(--font-fjalla)" }}>
                      {product.price}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-white/10 px-5 py-3 flex items-center justify-between">
          <p className="text-white/30 text-xs" style={{ fontFamily: "var(--font-barlow)" }}>
            {results.length} prodott{results.length === 1 ? "o" : "i"} {query.trim() ? "trovati" : "disponibili"}
          </p>
          <p className="text-white/20 text-xs" style={{ fontFamily: "var(--font-barlow)" }}>
            ↵ per selezionare · ESC per chiudere
          </p>
        </div>
      </div>
    </div>
  );
}

// Wrapper: monta/smonta SearchModalInner in base a `open`
export default function SearchModal({ open, onClose }: SearchModalProps) {
  if (!open) return null;
  return <SearchModalInner onClose={onClose} />;
}
