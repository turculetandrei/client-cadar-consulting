import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import Stagger, { StaggerItem } from "@/components/motion/Stagger";
import servicii, { proces } from "@/content/servicii";

export default function Process() {
  return (
    <Section id="cum-lucram">
      <Reveal className="max-w-3xl">
        <Eyebrow>{proces.eyebrow}</Eyebrow>
        <Heading level={2}>{proces.title}</Heading>
      </Reveal>

      <Stagger className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {servicii.phases.map((phase) => (
          <StaggerItem key={phase.id}>
            <div className="border-line border-t pt-5">
              <span className="text-accent font-display text-3xl">{phase.step}</span>
              <h3 className="text-h3 mt-2 font-medium">{phase.title}</h3>
              <p className="text-muted mt-2 text-sm leading-relaxed">{phase.summary}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
