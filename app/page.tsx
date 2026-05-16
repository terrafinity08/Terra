import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Collections from "./components/Collections";
import Craft from "./components/Craft";
import Philosophy from "./components/Philosophy";
import Atelier from "./components/Atelier";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a1208] text-[#f5f0e8] overflow-x-hidden">
      <Navbar />
      <Hero />
      <Collections />
      <Craft />
      <Philosophy />
      <Atelier />
      <Footer />
    </main>
  );
}
