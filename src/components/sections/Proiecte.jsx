import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import DraftTag from "@/components/ui/DraftTag";
import Button from "@/components/ui/Button";
import PendingTag from "@/components/ui/PendingTag";
import ImageSlot from "@/components/ui/ImageSlot";
import Reveal from "@/components/motion/Reveal";
import Stagger, { StaggerItem } from "@/components/motion/Stagger";
import { proiecte } from "@/content/homepage";

export default function Proiecte() {
  return (
    <Section id="proiecte">
      <Reveal className="max-w-3xl">
        <Eyebrow>{proiecte.eyebrow}</Eyebrow>
        <Heading level={2}>{proiecte.title}</Heading>
        <p className="text-muted mt-4 text-base leading-relaxed">{proiecte.body}</p>
        <DraftTag className="mt-4" />
      </Reveal>

      <Stagger className="mt-12 grid gap-8 md:grid-cols-3">
        {proiecte.items.map((project) => (
          <StaggerItem key={project.id}>
            <article data-pending={project.pending || project.demo ? "true" : undefined} className="border-line group flex h-full flex-col border">
              {/* Image region. Holds the technical field until the client
                  supplies a photograph; 4:3, so nothing shifts when it does. */}
              <ImageSlot
                src={project.image}
                alt={project.imageAlt}
                variant={project.graphic}
                label={project.image ? undefined : "[poză proiect finalizat]"}
                ratio="aspect-[4/3]"
                sizes="(min-width: 768px) 33vw, 100vw"
              />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3">
                  <span className="text-accent font-mono text-xs tracking-[0.2em]">
                    {project.year} · {project.programme}
                  </span>
                  {(project.demo || project.pending) && (
                    <PendingTag>{project.demo ? "date demo" : "exemplu"}</PendingTag>
                  )}
                </div>

                <h3 className="text-h3 text-brand mt-3 font-medium">{project.title}</h3>
                <p className="text-muted mt-3 flex-1 text-sm leading-relaxed">{project.summary}</p>

                <dl className="border-line text-muted font-mono mt-5 grid grid-cols-2 gap-2 border-t pt-4 text-xs">
                  <div>
                    <dt className="sr-only">Client</dt>
                    <dd>{project.client}</dd>
                  </div>
                  <div>
                    <dt className="sr-only">Domeniu și valoare</dt>
                    <dd className="text-right">{project.domain} · {project.value}</dd>
                  </div>
                </dl>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="mt-12">
        <Button as="a" href="#contact" variant="secondary">
          {proiecte.cta}
        </Button>
      </Reveal>
    </Section>
  );
}
