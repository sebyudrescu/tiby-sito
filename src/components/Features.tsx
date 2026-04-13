const features = [
  {
    num: "01",
    icon: (
      <svg className="w-8 h-8 text-[#F47B00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "coaching 1:1 personalizzato",
    description: "Percorso completo con allenamento su misura, piano alimentare, check periodici e aggiornamenti costanti.",
  },
  {
    num: "02",
    icon: (
      <svg className="w-8 h-8 text-[#F47B00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: "supporto diretto su whatsapp",
    description: "Presenza quasi giornaliera, monitoraggio continuo e check ogni 2-3 settimane per restare sempre sul pezzo.",
  },
  {
    num: "03",
    icon: (
      <svg className="w-8 h-8 text-[#F47B00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    title: "risultati concreti",
    description: "Miglioramenti visibili già nel primo mese, con cambiamenti marcati in 3-4 mesi se segui il percorso con costanza.",
  },
];

export default function Features() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Intestazione sezione */}
        <div className="flex items-center gap-4 mb-14">
          <div className="w-8 h-[2px] bg-[#F47B00]" />
          <span
            className="text-[#F47B00] text-xs font-bold uppercase tracking-[0.25em]"
            style={{ fontFamily: "var(--font-barlow)" }}
          >
            Perché scegliermi
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="relative flex flex-col p-8 border border-black/10 hover:border-[#F47B00]/50 transition-colors overflow-hidden group"
            >
              {/* Numero decorativo di sfondo */}
              <span
                className="absolute top-4 right-5 text-7xl font-bold text-[#F47B00]/8 select-none leading-none group-hover:text-[#F47B00]/14 transition-colors"
                style={{ fontFamily: "var(--font-fjalla)" }}
              >
                {feature.num}
              </span>

              <div className="mb-5 relative z-10">{feature.icon}</div>
              <h3
                className="text-black text-lg uppercase tracking-wide mb-3 relative z-10"
                style={{ fontFamily: "var(--font-fjalla)" }}
              >
                {feature.title}
              </h3>
              <p className="text-black/55 text-sm leading-relaxed relative z-10" style={{ fontFamily: "var(--font-barlow)" }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
