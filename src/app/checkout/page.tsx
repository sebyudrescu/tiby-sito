import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CheckoutClient from "@/components/CheckoutClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout – Tiberiu Udrescu Coaching",
  description: "Completa l'acquisto dei tuoi programmi di allenamento.",
};

export default function CheckoutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-32 lg:pt-[216px] bg-black min-h-screen">
        <CheckoutClient />
      </main>
      <Footer />
    </>
  );
}
