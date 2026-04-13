import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section id="chi-siamo" className="bg-[#F5F5F5] py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Immagine */}
          <div className="relative aspect-[4/3] overflow-hidden shadow-2xl">
            <Image
              src="/images/product-tiberiu-1-v2.jpg"
              alt="Tiberiu Udrescu - Personal Trainer"
              fill
              className="object-cover"
            />
            {/* Bordo arancio angolo */}
            <div className="absolute bottom-0 left-0 w-16 h-1 bg-[#F47B00]" />
          </div>

          {/* Contenuto */}
          <div>
            {/* Etichetta */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-[2px] bg-[#F47B00]" />
              <span
                className="text-[#F47B00] text-xs font-bold uppercase tracking-[0.25em]"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Chi è Tiberiu
              </span>
            </div>

            <h2
              className="text-3xl md:text-4xl text-black uppercase tracking-tight mb-3"
              style={{ fontFamily: "var(--font-fjalla)" }}
            >
              Coaching personalizzato<br />ad alta intensità
            </h2>

            <p className="text-black/60 leading-relaxed mb-5 text-sm" style={{ fontFamily: "var(--font-barlow)" }}>
              Tiberiu Udrescu lavora con persone ambiziose che vogliono cambiare davvero: più disciplina, più risultati, più consapevolezza.
              Il percorso unisce allenamento personalizzato, piano alimentare adattato e supporto diretto su WhatsApp.
            </p>
            <p className="text-black/60 leading-relaxed mb-10 text-sm" style={{ fontFamily: "var(--font-barlow)" }}>
              Si parte con valutazione iniziale e foto di partenza, poi il programma viene monitorato e aggiornato nel tempo.
              L'obiettivo è portarti al massimo del tuo potenziale con intensità reale, mentalità e presenza costante.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/collections/tiberiu"
                className="inline-flex items-center justify-center bg-[#F47B00] text-white px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-[#d96e00] transition-colors"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Programmi Tiberiu
              </Link>
              <Link
                href="/contattaci"
                className="inline-flex items-center justify-center border-2 border-black text-black px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Supporto su WhatsApp
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
