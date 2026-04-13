import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pagamento annullato – Tiberiu Udrescu Coaching",
  description: "Il pagamento è stato annullato. Torna allo shop.",
};

export default function CancelPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-32 lg:pt-[216px] bg-black min-h-screen">
        <div className="max-w-3xl mx-auto px-6 py-20 text-center">
          <svg
            className="w-20 h-20 text-[#F47B00] mx-auto mb-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>

          <h1
            className="text-3xl md:text-4xl text-white uppercase tracking-tight mb-3"
            style={{ fontFamily: "var(--font-fjalla)" }}
          >
            Pagamento annullato
          </h1>
          <div className="w-12 h-1 bg-[#F47B00] mx-auto mb-6" />

          <p
            className="text-white/70 mb-10 leading-relaxed"
            style={{ fontFamily: "var(--font-barlow)" }}
          >
            Il pagamento è stato annullato. Il tuo carrello è ancora intatto, puoi riprovare quando vuoi.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/cart"
              className="bg-[#F47B00] text-white px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#d96e00] transition-colors"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Torna al carrello
            </Link>
            <Link
              href="/"
              className="border border-white/30 text-white px-10 py-4 text-sm font-bold uppercase tracking-widest hover:border-white hover:bg-white/5 transition-colors"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Continua lo shopping
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
