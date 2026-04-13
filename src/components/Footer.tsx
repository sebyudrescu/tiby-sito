import Image from "next/image";
import Link from "next/link";

const footerLinks = {
  info: [
    { label: "Chi siamo", href: "/#chi-siamo" },
    { label: "Come si ordina", href: "/come-si-ordina" },
    { label: "Contattaci", href: "/contattaci" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Termini di servizio", href: "/termini-di-servizio" },
  ],
  tiberiu: [
    { label: "Powerbuilding", href: "/products/power-building" },
    { label: "Protocollo Principianti", href: "/products/protocollo-begginer" },
    { label: "Protocollo Parabellum", href: "/products/protocollo-parabellum" },
    { label: "Protocollo Berserker", href: "/products/protocollo-berseker" },
    { label: "Protocollo Taurus", href: "/products/protocollo-taurus" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#000000] text-white pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div className="md:col-span-1">
            <Image
              src="/images/logo-tiberiu.png"
              alt="Tiberiu Udrescu Fitness Coach"
              width={130}
              height={195}
              className="h-32 w-auto object-contain mb-5"
            />
            <p className="text-white/50 text-sm leading-relaxed" style={{ fontFamily: "var(--font-barlow)" }}>
              Coaching personalizzato firmato Tiberiu Udrescu: allenamento, nutrizione, mindset e supporto costante per risultati reali.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-5 text-[#F47B00]" style={{ fontFamily: "var(--font-fjalla)" }}>
              Info
            </h4>
            <ul className="space-y-2">
              {footerLinks.info.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/50 text-sm hover:text-[#F47B00] transition-colors" style={{ fontFamily: "var(--font-barlow)" }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-5 text-[#F47B00]" style={{ fontFamily: "var(--font-fjalla)" }}>
              Tiberiu
            </h4>
            <ul className="space-y-2">
              {footerLinks.tiberiu.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/50 text-sm hover:text-[#F47B00] transition-colors" style={{ fontFamily: "var(--font-barlow)" }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 pb-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-3 items-center flex-wrap justify-center md:justify-start">
            <div className="bg-white rounded px-2 py-1 text-[10px] font-bold text-[#1A1F71] tracking-wider">VISA</div>
            <div className="flex items-center gap-0 rounded overflow-hidden">
              <div className="w-5 h-5 rounded-full bg-[#EB001B] opacity-90"></div>
              <div className="w-5 h-5 rounded-full bg-[#F79E1B] -ml-2 opacity-90"></div>
            </div>
            <div className="bg-[#003087] rounded px-2 py-1 text-[10px] font-bold text-white tracking-wider">PayPal</div>
            <div className="bg-[#006FCF] rounded px-2 py-1 text-[10px] font-bold text-white tracking-wider">AMEX</div>
          </div>
          <p className="text-xs text-white/30" style={{ fontFamily: "var(--font-barlow)" }}>
            © {new Date().getFullYear()} Tiberiu Udrescu Coaching. Tutti i diritti riservati.
          </p>
        </div>
      </div>
    </footer>
  );
}
