import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Account – Tiberiu Udrescu Coaching",
  description: "Accedi alla tua area utente per vedere ordini e download.",
};

export default function AccountPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-32 lg:pt-[216px] bg-black min-h-screen">
        <section className="max-w-3xl mx-auto px-6 py-24 text-center">
          <h1 className="text-3xl md:text-4xl text-white uppercase tracking-tight mb-4" style={{ fontFamily: "var(--font-fjalla)" }}>
            Area utente
          </h1>
          <div className="w-12 h-1 bg-[#F47B00] mx-auto mb-6" />
          <p className="text-white/60 mb-8" style={{ fontFamily: "var(--font-barlow)" }}>
            Funzionalità in arrivo: autenticazione e cronologia ordini.
          </p>
          <a href="/" className="bg-[#F47B00] text-white px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-[#d96e00] transition-colors" style={{ fontFamily: "var(--font-barlow)" }}>
            Torna allo shop
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
