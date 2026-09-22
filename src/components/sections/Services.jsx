import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Accordion from "@/components/ui/Accordion";
import Reveal from "@/components/motion/Reveal";
import servicii from "@/content/servicii";

export default function Services() {
  return (
    <Section id="servicii" tone="alt">
      <Reveal className="max-w-3xl">
        <Eyebrow>{servicii.eyebrow}</Eyebrow>
        <Heading level={2}>{servicii.title}</Heading>
      </Reveal>

      <div className="mt-12 flex flex-col gap-12 md:gap-16">
        {servicii.phases.map((phase) => (
          <Reveal key={phase.id}>
            <div className="bg-brand relative isolate overflow-hidden rounded-sm p-8 md:p-10 lg:grid lg:grid-cols-[minmax(0,17rem)_1fr] lg:gap-12">
              <div>
                <span className="text-accent font-mono block text-xs tracking-[0.2em]">{phase.step}</span>
                <h3 className="text-h3 text-surface mt-3 font-medium">{phase.title}</h3>
              </div>
              <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:mt-0 lg:grid-cols-2">
                {phase.items.map((item) => (
                  <li key={item} className="text-surface/80 flex gap-3 text-sm leading-relaxed">
                    <span aria-hidden="true" className="text-accent mt-1 shrink-0">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 max-w-3xl">
        <Heading level={3}>{servicii.optionalTitle}</Heading>
        <Accordion
          className="mt-6"
          items={[
            {
              id: "optionale",
              title: servicii.optionalToggle.replace("{count}", servicii.optional.length),
              content: (
                <ul className="grid gap-2 sm:grid-cols-2">
                  {servicii.optional.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="text-accent shrink-0">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ),
            },
          ]}
        />
      </div>
    </Section>
  );
}
