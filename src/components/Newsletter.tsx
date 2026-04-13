"use client";
import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="bg-black border-t-[3px] border-[#F47B00] py-16">
      <div className="max-w-3xl mx-auto px-6 text-center">
        {/* Etichetta */}
        <p
          className="text-[#F47B00] text-xs font-bold uppercase tracking-[0.3em] mb-4"
          style={{ fontFamily: "var(--font-barlow)" }}
        >
          Newsletter
        </p>

        <h2
          className="text-3xl md:text-4xl text-white uppercase tracking-tight mb-4"
          style={{ fontFamily: "var(--font-fjalla)" }}
        >
          Rimani aggiornato
        </h2>
        <p className="text-white/50 mb-10 text-sm" style={{ fontFamily: "var(--font-barlow)" }}>
          Ricevi aggiornamenti su nuove schede, promozioni esclusive e consigli di allenamento.
        </p>

        {submitted ? (
          <p className="text-[#F47B00] font-bold uppercase tracking-widest text-sm" style={{ fontFamily: "var(--font-barlow)" }}>
            ✓ Iscrizione avvenuta con successo!
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 sm:gap-0 max-w-md mx-auto w-full px-4 sm:px-0">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Inserisci la tua email"
              required
              className="flex-1 px-5 py-4 text-sm bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F47B00]"
              style={{ fontFamily: "var(--font-barlow)" }}
            />
            <button
              type="submit"
              className="bg-[#F47B00] text-black px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#d96e00] hover:text-white transition-colors"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Iscriviti
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
