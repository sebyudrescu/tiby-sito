import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Products from "@/components/Products";
import About from "@/components/About";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-32 lg:pt-[216px]">
        <Hero />
        <Features />
        <Products />
        <About />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
