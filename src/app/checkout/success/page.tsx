import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SuccessClient from "@/components/SuccessClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ordine confermato – Tiberiu Udrescu Coaching",
  description: "Il tuo acquisto è andato a buon fine.",
};

export default function SuccessPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-32 lg:pt-[216px] bg-black min-h-screen">
        <SuccessClient />
      </main>
      <Footer />
    </>
  );
}
