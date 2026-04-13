import CartPageClient from "@/components/CartPageClient";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Carrello – Tiberiu Udrescu Coaching",
  description: "Il tuo carrello su Tiberiu Udrescu Coaching. Acquista schede di allenamento professionali.",
};

export default function CartPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-32 lg:pt-[216px] bg-black min-h-screen">
        <CartPageClient />
      </main>
      <Footer />
    </>
  );
}
