import PageHeader from "@/components/layout/PageHeader";
import FreeConsultation from "@/components/sections/FreeConsultation";
import Contact from "@/components/sections/Contact";
import contact from "@/content/contact";

export const metadata = {
  title: "Contact",
  description: contact.body,
};

// Both forms and the phone numbers, as on the homepage — no copy here is new.
export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Cadar Consulting" title="Contact" lead={contact.body} />
      <FreeConsultation />
      <Contact />
    </>
  );
}
