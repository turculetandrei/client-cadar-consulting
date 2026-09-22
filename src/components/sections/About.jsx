import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Card from "@/components/ui/Card";
import Reveal from "@/components/motion/Reveal";
import Stagger, { StaggerItem } from "@/components/motion/Stagger";
import despre from "@/content/despre";

export default function About() {
  return (
    <Section id="despre" tone="alt">
      <Reveal className="max-w-3xl">
        <Eyebrow>{despre.eyebrow}</Eyebrow>
        <Heading level={2}>{despre.title}</Heading>
        <p className="text-muted mt-6 text-base leading-relaxed">{despre.body}</p>
      </Reveal>

      <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
        {despre.values.map((value) => (
          <StaggerItem key={value.id}>
            <Card className="h-full">
              <Heading level={3}>{value.title}</Heading>
              <p className="text-muted mt-3 text-sm leading-relaxed">{value.body}</p>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
