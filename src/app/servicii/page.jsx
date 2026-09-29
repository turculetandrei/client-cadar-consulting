import PageHeader from "@/components/layout/PageHeader";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import FinalCta from "@/components/sections/FinalCta";
import hero from "@/content/hero";

export const metadata = {
  title: "Servicii",
  description: hero.title,
};

// The homepage sections, as they are — no copy here is new.
export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow={hero.eyebrow} title="Servicii" />
      <Services />
      <Process />
      <FinalCta href="/contact" />
    </>
  );
}
