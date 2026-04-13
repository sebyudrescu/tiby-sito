import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products } from "@/lib/products";

const collectionMeta: Record<string, { title: string; description: string }> = {
  tiberiu: {
    title: "Programmi di Tiberiu",
    description: "Programmi strutturati per migliorare composizione corporea, performance e costanza.",
  },
  logbook: {
    title: "Accessori training",
    description: "Strumenti utili per completare il tuo allenamento con più ordine e costanza.",
  },
};

const collectionSlugs = Object.keys(collectionMeta);

export async function generateStaticParams() {
  return collectionSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const meta = collectionMeta[slug];
  if (!meta) return { title: "Collezione non trovata" };
  return { title: `${meta.title} – Tiberiu Udrescu Coaching`, description: meta.description };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const meta = collectionMeta[slug];
  if (!meta) notFound();

  const collectionProducts = slug === "tiberiu" ? products.filter((p) => p.category === "tiberiu") : products;

  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-32 lg:pt-[216px] bg-black min-h-screen">
        <div className="bg-[#0B051D] py-16 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h1
              className="text-4xl md:text-5xl text-white uppercase tracking-tight mb-4"
              style={{ fontFamily: "var(--font-fjalla)" }}
            >
              {meta.title}
            </h1>
            <div className="w-16 h-1 bg-[#F47B00] mx-auto mb-5"></div>
            <p className="text-white/60 max-w-xl mx-auto text-sm" style={{ fontFamily: "var(--font-barlow)" }}>
              {meta.description}
            </p>
          </div>
        </div>

        <section className="max-w-7xl mx-auto px-6 py-14">
          <p className="text-white/40 text-sm mb-8" style={{ fontFamily: "var(--font-barlow)" }}>
            {collectionProducts.length} prodotti
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {collectionProducts.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group block bg-[#1D1C1C] overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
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
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span
                      className="bg-[#F47B00] text-white text-xs font-bold px-6 py-3 uppercase tracking-widest"
                      style={{ fontFamily: "var(--font-barlow)" }}
                    >
                      Scopri
                    </span>
                  </div>
                </div>
                <div className="p-4">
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
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
