import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Technologies from "@/components/Technologies";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Team from "@/components/Team";

export default function Home() {
  return (
    <main className="min-h-screen bg-darker overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Process />
      <Portfolio />
      <Technologies />
      <Team />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
