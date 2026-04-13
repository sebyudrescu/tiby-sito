import Image from "next/image";
import Link from "next/link";

const mobileTrustPoints = [
  "Coaching 1:1 reale",
  "Supporto diretto su WhatsApp",
  "Programmi costruiti su di te",
];

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] lg:min-h-screen bg-black overflow-hidden">

      {/* Layout desktop: split 55/45 — testo sx, immagine dx */}
      <div className="relative z-10 flex min-h-[100svh] flex-col lg:min-h-screen lg:flex-row">

        {/* Colonna testo */}
        <div className="flex flex-col justify-center px-5 sm:px-6 md:px-16 lg:px-20 pt-24 pb-12 md:pt-36 md:pb-20 lg:py-0 lg:w-[55%] lg:pr-10">
          {/* Linea arancio + etichetta editoriale */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-[3px] bg-[#F47B00]" />
            <span
              className="text-[#F47B00] text-xs font-bold uppercase tracking-[0.25em]"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Personal Trainer · Coaching Online
            </span>
          </div>

          {/* Nome */}
          <h1
            className="text-[2.9rem] sm:text-6xl md:text-7xl xl:text-8xl font-bold uppercase leading-[0.88] tracking-tight mb-5 text-white"
            style={{ fontFamily: "var(--font-fjalla)" }}
          >
            Tiberiu
            <br />
            <span className="text-white/90">Udrescu</span>
          </h1>

          {/* Sottotitolo */}
          <p
            className="max-w-xl text-sm sm:text-base md:text-lg text-white/68 mb-6 leading-relaxed uppercase tracking-[0.24em]"
            style={{ fontFamily: "var(--font-barlow)", fontWeight: 500 }}
          >
            Coaching 1:1 online e programmi di allenamento pensati per trasformare fisico, disciplina e costanza.
          </p>

          <div className="mb-8 flex flex-wrap gap-2.5">
            {mobileTrustPoints.map((point) => (
              <span
                key={point}
                className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/78"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                {point}
              </span>
            ))}
          </div>

          <div className="mb-8 rounded-2xl border border-[#F47B00]/20 bg-white/[0.03] p-4 sm:max-w-lg">
            <p
              className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#F47B00]"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Per chi vuole risultati veri
            </p>
            <p
              className="mt-2 text-sm leading-relaxed text-white/72 sm:text-[15px]"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Parti con una valutazione iniziale, ricevi un piano costruito su di te e vieni seguito con aggiornamenti costanti.
            </p>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <Link
              href="/contattaci"
              className="inline-flex min-h-14 items-center justify-center bg-[#F47B00] text-white px-6 sm:px-10 py-4 text-sm font-bold uppercase tracking-[0.22em] hover:bg-[#d96e00] transition-colors shadow-[0_18px_50px_rgba(244,123,0,0.2)]"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Prenota un colloquio
            </Link>
            <Link
              href="/collections/tiberiu"
              className="inline-flex min-h-14 items-center justify-center border-2 border-white/30 text-white px-6 sm:px-10 py-4 text-sm font-bold uppercase tracking-[0.22em] hover:border-white hover:bg-white hover:text-black transition-colors"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Scopri i programmi
            </Link>
          </div>

          <p
            className="mt-4 text-xs uppercase tracking-[0.22em] text-white/45"
            style={{ fontFamily: "var(--font-barlow)" }}
          >
            Risposta rapida • supporto diretto • percorso personalizzato
          </p>

          {/* Stats strip */}
          <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-sm">
            {[
              { num: "13+", label: "Anni esperienza" },
              { num: "1:1", label: "Coaching diretto" },
              { num: "100%", label: "Personalizzato" },
            ].map((stat) => (
              <div key={stat.label}>
                <p
                  className="text-[1.75rem] sm:text-2xl font-bold text-[#F47B00]"
                  style={{ fontFamily: "var(--font-fjalla)" }}
                >
                  {stat.num}
                </p>
                <p
                  className="text-white/40 text-xs uppercase tracking-wider mt-1"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Colonna immagine — desktop */}
        <div className="hidden lg:block lg:w-[45%] relative">
          <Image
            src="/images/warfit-hero.jpg"
            alt="Tiberiu Udrescu Coaching"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Sfumatura laterale sinistra per blend col testo */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-transparent" />
          {/* Vignette basso */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        {/* Immagine mobile — full bleed overlay */}
        <div className="absolute inset-0 z-0 lg:hidden">
          <Image
            src="/images/warfit-hero.jpg"
            alt="Tiberiu Udrescu Coaching"
            fill
            className="object-cover object-center opacity-25"
            priority
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce hidden lg:flex flex-col items-center gap-2">
        <div className="w-[1px] h-8 bg-white/20" />
        <svg className="w-4 h-4 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
