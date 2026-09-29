import PageHeader from "@/components/layout/PageHeader";
import About from "@/components/sections/About";
import Trust from "@/components/sections/Trust";
import Echipa from "@/components/sections/Echipa";
import FinalCta from "@/components/sections/FinalCta";
import despre from "@/content/despre";

export const metadata = {
  title: "Despre noi",
  description: despre.values[0].body,
};

// The homepage sections, as they are — no copy here is new.
export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="Cadar Consulting" title="Despre noi" />
      <About />
      <Trust />
      <Echipa />
      <FinalCta href="/contact" />
    </>
  );
}
