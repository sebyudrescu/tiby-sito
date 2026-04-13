import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function INostriCasi() {
  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-32 lg:pt-[216px] bg-black min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <h1
            className="text-4xl md:text-5xl text-white uppercase tracking-tight mb-6"
            style={{ fontFamily: "var(--font-fjalla)" }}
          >
            Le nostre schede
          </h1>
          <div className="w-16 h-1 bg-[#F47B00] mx-auto mb-8"></div>
          <p className="text-white/60 mb-10" style={{ fontFamily: "var(--font-barlow)" }}>
            Scopri tutte le schede di allenamento disponibili nel nostro shop.
          </p>
          <Link
            href="/"
            className="bg-[#F47B00] text-white px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#d96e00] transition-colors"
            style={{ fontFamily: "var(--font-barlow)" }}
          >
            Torna allo shop
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
