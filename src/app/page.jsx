import Hero from "@/components/sections/Hero";
import Trust from "@/components/sections/Trust";
import FreeConsultation from "@/components/sections/FreeConsultation";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Santier from "@/components/sections/Santier";
import Proiecte from "@/components/sections/Proiecte";
import Echipa from "@/components/sections/Echipa";
import Testimoniale from "@/components/sections/Testimoniale";
import FinalCta from "@/components/sections/FinalCta";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Trust />
      <About />
      <Services />
      <Process />
      <Santier />
      <Proiecte />
      <Echipa />
      <Testimoniale />
      <FreeConsultation />
      <FinalCta />
      <Contact />
    </>
  );
}
