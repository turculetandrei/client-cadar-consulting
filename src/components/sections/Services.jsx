import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import servicii from "@/content/servicii";

function ServiceList({ items, className = "" }) {
  return (
    <ul className={`grid gap-x-8 gap-y-3 sm:grid-cols-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed">
          <span aria-hidden="true" className="text-accent mt-1 shrink-0">
            —
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Services() {
  return (
    <Section id="servicii" tone="alt">
      <Reveal className="max-w-3xl">
        <Eyebrow>{servicii.eyebrow}</Eyebrow>
        <Heading level={2}>{servicii.title}</Heading>
      </Reveal>

      <div className="mt-12 flex flex-col gap-6 md:gap-8">
        {servicii.phases.map((phase) => (
          <Reveal key={phase.id}>
            <div data-tone="brand" className="bg-brand rounded-sm p-8 md:p-10 lg:grid lg:grid-cols-[minmax(0,17rem)_1fr] lg:gap-12">
              <div>
                <span className="text-label font-mono block text-xs tracking-[0.2em]">
                  {phase.step}
                </span>
                <h3 className="text-h3 text-surface mt-3 font-medium">{phase.title}</h3>
                <p className="text-surface/60 mt-3 text-sm leading-relaxed">{phase.summary}</p>
              </div>
              <ServiceList items={phase.items} className="text-surface/80 mt-8 lg:mt-0" />
            </div>
          </Reveal>
        ))}
      </div>

      {/* Previously behind an accordion. All 14 are listed outright — hiding
          the most substantive content on the page behind a click was the
          wrong call, and the old site simply showed them. */}
      <Reveal className="mt-14 md:mt-20">
        <div className="border-line border-t pt-10">
          <Heading level={3}>{servicii.optionalTitle}</Heading>
          <p className="text-muted font-mono mt-2 text-xs tracking-[0.12em]">
            ╎ {servicii.optional.length} servicii
          </p>
          <ServiceList items={servicii.optional} className="text-ink mt-8 lg:grid-cols-3" />
        </div>
      </Reveal>
    </Section>
  );
}
