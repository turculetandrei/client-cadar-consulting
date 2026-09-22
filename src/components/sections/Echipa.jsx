import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import PendingTag from "@/components/ui/PendingTag";
import TechnicalGraphic from "@/components/ui/TechnicalGraphic";
import Reveal from "@/components/motion/Reveal";
import Stagger, { StaggerItem } from "@/components/motion/Stagger";
import { echipa } from "@/content/homepage";

export default function Echipa() {
  return (
    <Section tone="alt">
      <Reveal className="max-w-3xl">
        <Eyebrow>{echipa.eyebrow}</Eyebrow>
        <Heading level={2}>{echipa.title}</Heading>
        <p className="text-muted mt-4 text-base leading-relaxed">{echipa.body}</p>
      </Reveal>

      <Stagger className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {echipa.items.map((person) => (
          <StaggerItem key={person.id}>
            <div data-pending={person.pending || person.demo ? "true" : undefined}>
              {/* Portrait region, 3:4. */}
              <div className="bg-brand-dark relative aspect-[3/4] overflow-hidden">
                <TechnicalGraphic variant={person.graphic} />
              </div>
              <div className="mt-5 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-h3 text-brand font-medium">{person.name}</h3>
                  <p className="text-muted mt-1 text-sm">{person.role}</p>
                </div>
                {(person.demo || person.pending) && (
                  <PendingTag>{person.demo ? "date demo" : "exemplu"}</PendingTag>
                )}
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
