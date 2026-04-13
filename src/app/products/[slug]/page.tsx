import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products, getProductBySlug, getRelatedProducts } from "@/lib/products";
import AddToCartButton from "@/components/AddToCartButton";

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Prodotto non trovato" };
  return {
    title: `${product.title} – Tiberiu Udrescu Coaching`,
    description: product.description.slice(0, 160),
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-32 lg:pt-[216px] bg-black min-h-screen">

        {/* Breadcrumb */}
        <div className="bg-[#0B051D] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-2 text-xs text-white/40" style={{ fontFamily: "var(--font-barlow)" }}>
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href={`/collections/${product.category}`} className="hover:text-white transition-colors capitalize">{product.category}</Link>
            <span>/</span>
            <span className="text-white/70">{product.title}</span>
          </div>
        </div>

        {/* Product section */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* Images */}
            <div className="space-y-4">
              <div className="relative aspect-square bg-[#1D1C1C] overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover"
                  priority
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 bg-[#F47B00] text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
                    {product.badge}
                  </span>
                )}
              </div>
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.map((img, i) => (
                    <div key={i} className="relative aspect-square bg-[#1D1C1C] overflow-hidden border border-white/10">
                      <Image src={img} alt={`${product.title} ${i + 1}`} fill className="object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product info */}
            <div>
              {/* Category */}
              <p className="text-[#F47B00] text-xs font-bold uppercase tracking-widest mb-3" style={{ fontFamily: "var(--font-barlow)" }}>
                Programmi Tiberiu
              </p>

              {/* Title */}
              <h1
                className="text-3xl md:text-4xl text-white uppercase tracking-tight mb-4 leading-tight"
                style={{ fontFamily: "var(--font-fjalla)" }}
              >
                {product.title}
              </h1>

              {/* Duration badge */}
              {product.duration && (
                <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 mb-5">
                  <svg className="w-4 h-4 text-[#F47B00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-white text-xs font-semibold uppercase tracking-wider" style={{ fontFamily: "var(--font-barlow)" }}>
                    {product.duration}
                  </span>
                </div>
              )}

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                <span
                  className="text-4xl font-bold text-white"
                  style={{ fontFamily: "var(--font-fjalla)" }}
                >
                  {product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-white/40 line-through text-xl" style={{ fontFamily: "var(--font-barlow)" }}>
                    {product.originalPrice}
                  </span>
                )}
              </div>

              {/* Add to cart */}
              <div className="space-y-3 mb-8">
                <AddToCartButton product={product} />
                <Link
                  href="/cart"
                  className="block w-full border border-white/30 text-white py-4 text-sm font-bold uppercase tracking-widest hover:border-white hover:bg-white/5 transition-colors text-center"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  Acquista ora
                </Link>
              </div>

              {/* Description */}
              <div className="border-t border-white/10 pt-6 mb-6">
                <p className="text-white/70 text-sm leading-relaxed" style={{ fontFamily: "var(--font-barlow)" }}>
                  {product.description}
                </p>
              </div>

              {/* Features */}
              <div className="border-t border-white/10 pt-6 mb-6">
                <h3
                  className="text-white text-sm font-bold uppercase tracking-wider mb-4"
                  style={{ fontFamily: "var(--font-fjalla)" }}
                >
                  Cosa include
                </h3>
                <ul className="space-y-2">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg className="w-4 h-4 text-[#F47B00] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-white/70 text-sm" style={{ fontFamily: "var(--font-barlow)" }}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Target & Equipment */}
              <div className="border-t border-white/10 pt-6 space-y-4">
                <div>
                  <h4 className="text-[#F47B00] text-xs font-bold uppercase tracking-wider mb-1" style={{ fontFamily: "var(--font-fjalla)" }}>
                    ✅ A chi è rivolto
                  </h4>
                  <p className="text-white/60 text-sm" style={{ fontFamily: "var(--font-barlow)" }}>{product.target}</p>
                </div>
                <div>
                  <h4 className="text-[#F47B00] text-xs font-bold uppercase tracking-wider mb-1" style={{ fontFamily: "var(--font-fjalla)" }}>
                    🏋️ Attrezzatura necessaria
                  </h4>
                  <p className="text-white/60 text-sm" style={{ fontFamily: "var(--font-barlow)" }}>{product.equipment}</p>
                </div>
              </div>

              {/* Trust badges */}
              <div className="border-t border-white/10 pt-6 mt-6 grid grid-cols-3 gap-4">
                {[
                  { icon: "🔒", text: "Checkout sicuro" },
                  { icon: "📱", text: "Download immediato" },
                  { icon: "⭐", text: "Qualità garantita" },
                ].map((badge) => (
                  <div key={badge.text} className="text-center">
                    <div className="text-2xl mb-1">{badge.icon}</div>
                    <p className="text-white/40 text-xs uppercase tracking-wide" style={{ fontFamily: "var(--font-barlow)" }}>{badge.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Related products */}
        {related.length > 0 && (
          <section className="bg-[#1D1C1C] py-14">
            <div className="max-w-7xl mx-auto px-6">
              <h2
                className="text-2xl md:text-3xl text-white uppercase tracking-tight mb-8"
                style={{ fontFamily: "var(--font-fjalla)" }}
              >
                Potrebbe interessarti anche
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {related.map((rel) => (
                  <Link key={rel.slug} href={`/products/${rel.slug}`} className="group block bg-black overflow-hidden hover:shadow-xl transition-shadow">
                    <div className="relative aspect-square overflow-hidden">
                      <Image
                        src={rel.image}
                        alt={rel.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {rel.badge && (
                        <span className="absolute top-2 left-2 bg-[#F47B00] text-white text-xs font-bold px-2 py-0.5 uppercase">
                          {rel.badge}
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="text-white text-xs font-semibold mb-2 uppercase leading-tight group-hover:text-[#F47B00] transition-colors" style={{ fontFamily: "var(--font-barlow)" }}>
                        {rel.title}
                      </h3>
                      <p className="text-[#F47B00] font-bold" style={{ fontFamily: "var(--font-fjalla)" }}>{rel.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
