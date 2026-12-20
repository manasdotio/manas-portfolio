import Header from "../components/sections/Header";
import Hero from "../components/sections/Hero";
import Projects from "../components/sections/Projects";
import TechMarquee from "../components/sections/TechMarquee";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";
import Footer from "../components/sections/Footer";
import Background from "../components/ui/Background";
import ScrollProgress from "../components/ui/ScrollProgress";
import Reveal from "../components/ui/Reveal";

export default function Page() {
  return (
    <Background>
      <ScrollProgress />
      <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-16 pt-2">
        <Header />
        <main className="flex flex-col space-y-14 sm:space-y-16 md:space-y-20 lg:space-y-22 pb-20">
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
