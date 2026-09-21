import Link from "next/link";
import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";

export const metadata = { title: "Pagina nu a fost găsită" };

export default function NotFound() {
  return (
    <Section>
      <div className="max-w-2xl">
        <Heading level={1} size="h1">
          Pagina nu a fost găsită
        </Heading>
        <p className="text-muted mt-4 text-base">
          Adresa accesată nu există sau a fost mutată.
        </p>
        <Button as={Link} href="/" className="mt-8">
          Înapoi la pagina principală
        </Button>
      </div>
    </Section>
  );
}
