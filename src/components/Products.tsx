import Image from "next/image";
import Link from "next/link";

const tiberiuProducts = [
  {
    title: "Scheda per gli addominali (12 settimane)",
    price: "€17,99",
    image: "/images/product-addome.jpg",
    href: "/products/scheda-addome",
    badge: null,
  },
  {
    title: "Protocollo Berserker",
    price: "€34,99",
    image: "/images/product-berserker.png",
    href: "/products/protocollo-berseker",
    badge: "BESTSELLER",
  },
  {
    title: "Protocollo Principianti",
    price: "€24,90",
    image: "/images/product-tiberiu-1-v2.jpg",
    href: "/products/protocollo-begginer",
    badge: null,
  },
  {
    title: "Allenamento full body a corpo libero (uomo)",
    price: "€17,90",
    image: "/images/warkout-cover.jpg",
    href: "/products/allenamento-full-body-a-corpo-libero",
    badge: null,
  },
];

function ProductCard({ product }: { product: typeof tiberiuProducts[0] }) {
  return (
    <Link href={product.href} className="group block bg-[#1A1A1A] overflow-hidden hover:shadow-2xl transition-shadow duration-300">
      <div className="relative aspect-square overflow-hidden bg-black">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[#F47B00] text-white text-xs font-bold px-2 py-1 uppercase tracking-wider">
            {product.badge}
          </span>
        )}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="bg-[#F47B00] text-white text-xs font-bold px-6 py-3 uppercase tracking-widest" style={{ fontFamily: "var(--font-barlow)" }}>
            Acquista ora
          </span>
        </div>
      </div>
      <div className="p-4 border-t border-white/5">
        <h3
          className="text-white text-sm font-semibold mb-2 leading-tight group-hover:text-[#F47B00] transition-colors uppercase"
          style={{ fontFamily: "var(--font-barlow)" }}
        >
          {product.title}
        </h3>
        <p className="text-[#F47B00] font-bold text-base" style={{ fontFamily: "var(--font-fjalla)" }}>
          {product.price}
        </p>
      </div>
    </Link>
  );
}

export default function Products() {
  return (
    <section className="bg-[#111111] py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-14">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-[2px] bg-[#F47B00]" />
            <span
              className="text-[#F47B00] text-xs font-bold uppercase tracking-[0.25em]"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Shop
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl text-white uppercase tracking-tight"
            style={{ fontFamily: "var(--font-fjalla)" }}
          >
            Qui troverai solo schede già pronte,<br className="hidden md:block" /> scegli quella più adatta a te
          </h2>
        </div>

        <div>
          <div className="flex items-center justify-between mb-8">
            <h3
              className="text-xl md:text-2xl text-white/80 uppercase tracking-tight"
              style={{ fontFamily: "var(--font-fjalla)" }}
            >
              Programmi di allenamento Tiberiu
            </h3>
            <Link
              href="/collections/tiberiu"
              className="text-[#F47B00] text-xs font-bold uppercase tracking-wider hover:text-white transition-colors hidden sm:flex items-center gap-1"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Visualizza tutto <span>→</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {tiberiuProducts.map((product) => (
              <ProductCard key={product.title} product={product} />
            ))}
          </div>
          <div className="mt-5 sm:hidden">
            <Link
              href="/collections/tiberiu"
              className="block text-center text-[#F47B00] text-xs font-bold uppercase tracking-wider"
            >
              Visualizza tutto →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
