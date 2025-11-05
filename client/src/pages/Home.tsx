import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Curriculum from "@/components/Curriculum";
import Benefits from "@/components/Benefits";
import Audience from "@/components/Audience";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import AboutMe from "@/components/AboutMe";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <Navigation />

      {/* Main content */}
      <main className="pt-20">
        <section id="hero">
          <Hero />
        </section>
        <section id="sobre">
          <About />
        </section>
        <section id="conteudo">
          <Curriculum />
        </section>
        <section id="por-que">
          <Benefits />
        </section>
        <section id="para-quem">
          <Audience />
        </section>
        <section id="depoimentos">
          <Testimonials />
        </section>
        <section id="preco">
          <Pricing />
        </section>
        <section id="quem-sou">
          <AboutMe />
        </section>
        <Footer />
      </main>
    </div>
  );
}
