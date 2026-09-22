import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import PendingTag from "@/components/ui/PendingTag";
import Reveal from "@/components/motion/Reveal";
import Stagger, { StaggerItem } from "@/components/motion/Stagger";
import { testimoniale, clienti } from "@/content/homepage";

export default function Testimoniale() {
  return (
    <Section>
      <Reveal className="max-w-3xl">
        <Eyebrow>{testimoniale.eyebrow}</Eyebrow>
        <Heading level={2}>{testimoniale.title}</Heading>
      </Reveal>

      <Stagger className="mt-12 grid gap-8 md:grid-cols-3">
        {testimoniale.items.map((item) => (
          <StaggerItem key={item.id}>
            <figure className="border-line flex h-full flex-col border-t pt-6">
              <span aria-hidden="true" className="text-accent font-display text-4xl leading-none">
                &ldquo;
              </span>
              <blockquote className="text-ink mt-3 flex-1 text-sm leading-relaxed">
                {item.quote}
              </blockquote>
              <figcaption className="mt-5 flex items-center justify-between gap-3">
                <span className="text-muted font-mono text-xs">
                  {item.author} · {item.company}
                </span>
                {item.pending && <PendingTag />}
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>

      {/* Client logo row. Neutral slots until real marks arrive. */}
      <Reveal className="border-line mt-16 border-t pt-10">
        <p className="text-muted font-mono text-xs uppercase tracking-[0.18em]">{clienti.title}</p>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {clienti.items.map((client) => (
            <li
              key={client.id}
              className="border-line text-muted flex h-20 items-center justify-center border border-dashed text-xs"
            >
              {client.name}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
