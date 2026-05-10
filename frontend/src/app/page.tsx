import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Agents from "@/components/Agents";
import Regions from "@/components/Regions";
import Demo from "@/components/Demo";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Agents />
      <Regions />
      <Demo />
      <Footer />
    </main>
  );
}
