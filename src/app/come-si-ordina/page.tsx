import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Come si ordina – Tiberiu Udrescu Coaching",
  description: "Guida rapida per acquistare le tue schede di allenamento.",
};

export default function ComeSiOrdinaPage() {
  const steps = [
    { title: "Scegli la scheda", text: "Visita le collezioni e apri la pagina del prodotto che preferisci." },
    { title: "Aggiungi al carrello", text: "Clicca su Aggiungi al carrello dalla pagina prodotto." },
    { title: "Procedi al checkout", text: "Inserisci i tuoi dati e conferma l'ordine." },
    { title: "Scarica i file", text: "Riceverai il link per il download via email subito dopo la conferma." },
  ];

  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-32 lg:pt-[216px] bg-black min-h-screen">
        <section className="max-w-4xl mx-auto px-6 py-16">
          <h1 className="text-3xl md:text-4xl text-white uppercase tracking-tight mb-4" style={{ fontFamily: "var(--font-fjalla)" }}>
            Come si ordina
          </h1>
          <div className="w-12 h-1 bg-[#F47B00] mb-8" />
          <ol className="space-y-6 list-decimal pl-5">
            {steps.map((s) => (
              <li key={s.title} className="text-white/80" style={{ fontFamily: "var(--font-barlow)" }}>
                <span className="text-white font-semibold">{s.title}:</span> {s.text}
              </li>
            ))}
          </ol>
        </section>
      </main>
      <Footer />
    </>
  );
}
