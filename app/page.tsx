import Header from "../components/sections/Header";
import Hero from "../components/sections/Hero";
import Projects from "../components/sections/Projects";
import TechMarquee from "../components/sections/TechMarquee";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";
import Footer from "../components/sections/Footer";
import Background from "../components/ui/Background";
import Reveal from "../components/ui/Reveal";

export default function Page() {
  return (
    <Background>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <Header />
        <main className="flex flex-col gap-10 pb-12 sm:gap-14 lg:gap-20">
          <Hero />

          <Reveal delay={50}>
            <Projects />
          </Reveal>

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
    </Background>
  );
}
