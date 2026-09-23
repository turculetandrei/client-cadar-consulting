import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import DraftTag from "@/components/ui/DraftTag";
import PendingTag from "@/components/ui/PendingTag";
import Reveal from "@/components/motion/Reveal";
import Stagger, { StaggerItem } from "@/components/motion/Stagger";
import { testimoniale } from "@/content/homepage";

// On the burnished-leather band: the quotes are the one piece of content
// that is somebody else's voice, so they get the warm ground rather than
// sharing the white of the sections that surround them. Paired with Despre,
// it puts the brown at roughly the thirds of the page instead of once.
// Quotes only. The "Au lucrat cu noi" logo row that previously lived here is
// deliberately not rendered — its content is still unsupplied.
export default function Testimoniale() {
  return (
    <Section tone="earth">
      <Reveal className="max-w-3xl">
        <Eyebrow>{testimoniale.eyebrow}</Eyebrow>
        <Heading level={2} className="text-surface">{testimoniale.title}</Heading>
        <DraftTag className="mt-4" />
      </Reveal>

      <Stagger className="mt-12 grid gap-8 md:grid-cols-3">
        {testimoniale.items.map((item) => (
          <StaggerItem key={item.id}>
            <figure
              data-pending={item.demo || item.pending ? "true" : undefined}
              className="border-surface/25 flex h-full flex-col border-t pt-6"
            >
              <span aria-hidden="true" className="text-accent font-display text-4xl leading-none">
                &ldquo;
              </span>

              <blockquote className="text-surface mt-3 flex-1 text-sm leading-relaxed">
                {item.quote}
              </blockquote>

              <figcaption className="mt-6 flex items-end justify-between gap-3">
                <span className="text-annotation font-mono text-xs leading-relaxed">
                  {item.author}
                  <span className="block">{item.company}</span>
                </span>
                {(item.demo || item.pending) && (
                  <PendingTag>{item.demo ? "date demo" : "exemplu"}</PendingTag>
                )}
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
