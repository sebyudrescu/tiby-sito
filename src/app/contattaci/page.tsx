import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contattaci – Tiberiu Udrescu Coaching",
  description:
    "Invia la tua richiesta coaching a Tiberiu Udrescu. Prepariamo subito il contatto via WhatsApp o email in base al canale configurato.",
};

const contactHighlights = [
  "Coaching 1:1 personalizzato",
  "Supporto diretto e rapido",
  "Obiettivo chiaro fin dal primo contatto",
];

export default function ContattaciPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black pt-20 md:pt-32 lg:pt-[216px]">
        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:py-20">
          <div>
            <p
              className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#F47B00]"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Contatto diretto
            </p>
            <h1
              className="mt-4 text-4xl uppercase tracking-tight text-white md:text-5xl"
              style={{ fontFamily: "var(--font-fjalla)" }}
            >
              Parlami del tuo obiettivo
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base" style={{ fontFamily: "var(--font-barlow)" }}>
              Se vuoi capire se il coaching 1:1 fa per te, compila il form con la tua situazione attuale e il risultato che vuoi ottenere.
              Prepariamo subito il messaggio nel canale configurato, così il contatto non resta bloccato dentro una pagina finta.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {contactHighlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/78"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 rounded-[28px] border border-white/10 bg-white/[0.03] p-5 sm:p-6">
              <p
                className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#F47B00]"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Cosa conviene scrivere
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white/68" style={{ fontFamily: "var(--font-barlow)" }}>
                <li>• livello attuale e abitudini di allenamento</li>
                <li>• obiettivo principale: massa, definizione, ricomposizione o performance</li>
                <li>• tempi realistici e ostacoli che ti stanno bloccando</li>
              </ul>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-[#0E0E0E] p-5 sm:p-7">
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
