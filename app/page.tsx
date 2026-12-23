import Studio from "../components/sections/Studio";
import TechMarquee from "../components/sections/TechMarquee";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";

export default function Page() {
  return (
    <Studio
      about={
        <>
          <About />
          <div className="mt-12">
            <TechMarquee />
          </div>
        </>
      }
      contact={<Contact />}
    />
  );
}
