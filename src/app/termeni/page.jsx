import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import legal from "@/content/legal";

export const metadata = { title: legal.terms.title };

export default function TermsPage() {
  return (
    <Section>
      <div className="max-w-3xl">
        <Heading level={1} size="h1">
          {legal.terms.title}
        </Heading>
        <p className="text-muted mt-6 whitespace-pre-line text-base leading-relaxed">
          {legal.terms.body}
        </p>
      </div>
    </Section>
  );
}
