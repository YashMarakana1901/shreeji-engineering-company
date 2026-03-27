import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ProductGallery from "@/components/ProductGallery";
import Industries from "@/components/Industries";
import Brands from "@/components/Brands";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <ProductGallery />
        <Industries />
        <Brands />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
