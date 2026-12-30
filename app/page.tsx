import Header from "../components/sections/Header";
import Hero from "../components/sections/Hero";
import Projects from "../components/sections/Projects";
import TechMarquee from "../components/sections/TechMarquee";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";
import Footer from "../components/sections/Footer";
import Reveal from "../components/ui/Reveal";

export default function Page() {
  return (
    <>
      <div className="mx-auto w-full max-w-[1248px] px-5 sm:px-10 lg:px-16">
        <Header />
        <main className="portfolio">
          <Hero />

          <Projects />

          <Reveal delay={50}>
            <TechMarquee />
          </Reveal>

          <Reveal delay={50}>
            <About />
          </Reveal>

          <Reveal delay={50}>
            <Contact />
          </Reveal>
        </main>
      </div>
      <Footer />
    </>
  );
}
