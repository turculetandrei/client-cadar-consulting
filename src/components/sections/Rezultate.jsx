import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import PendingTag from "@/components/ui/PendingTag";
import TechnicalField from "@/components/ui/TechnicalField";
import Reveal from "@/components/motion/Reveal";
import { rezultate } from "@/content/homepage";

export default function Rezultate() {
  return (
    <Section tone="brand" className="relative isolate overflow-hidden">
      <TechnicalField className="opacity-60" />
      <div className="relative">
        <Reveal className="max-w-3xl">
          <Eyebrow>{rezultate.eyebrow}</Eyebrow>
          <Heading level={2} className="text-surface">
            {rezultate.title}
          </Heading>
        </Reveal>

        <Reveal className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {rezultate.items.map((stat) => (
            <div key={stat.id} className="border-accent/40 border-t pt-6">
              <p className="text-display text-accent font-display leading-none">{stat.value}</p>
              <p className="text-surface/70 mt-4 text-sm">{stat.label}</p>
              {(stat.demo || stat.pending) && (
                <PendingTag className="mt-3">{stat.demo ? "date demo" : "de completat"}</PendingTag>
              )}
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
