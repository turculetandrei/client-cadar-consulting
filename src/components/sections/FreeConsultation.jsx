import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Card from "@/components/ui/Card";
import Reveal from "@/components/motion/Reveal";
import ConsultationForm from "@/components/forms/ConsultationForm";
import hero from "@/content/hero";

export default function FreeConsultation() {
  return (
    <Section>
      <Reveal className="grid items-start gap-10 md:grid-cols-2 lg:gap-16">
        <div>
          <Heading level={2}>{hero.freeConsultation.title}</Heading>
          <p className="text-muted mt-4 text-base leading-relaxed">
            {hero.freeConsultation.body}
          </p>
        </div>
        <Card className="bg-surface-alt">
          <ConsultationForm />
        </Card>
      </Reveal>
    </Section>
  );
}
