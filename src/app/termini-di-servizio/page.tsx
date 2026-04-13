import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Termini di servizio – Tiberiu Udrescu Coaching",
  description: "Condizioni generali di vendita.",
};

export default function TerminiPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-32 lg:pt-[216px] bg-black min-h-screen">
        <section className="max-w-3xl mx-auto px-6 py-16">
          <h1 className="text-3xl md:text-4xl text-white uppercase tracking-tight mb-4" style={{ fontFamily: "var(--font-fjalla)" }}>
            Termini di servizio
          </h1>
          <div className="w-12 h-1 bg-[#F47B00] mb-8" />
          <p className="text-white/70" style={{ fontFamily: "var(--font-barlow)" }}>
            Questa è una pagina informativa di esempio. Inseriremo le condizioni definitive prima del go-live.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
