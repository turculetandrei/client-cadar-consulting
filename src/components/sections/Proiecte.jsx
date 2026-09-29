import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import DraftTag from "@/components/ui/DraftTag";
import Button from "@/components/ui/Button";
import ProjectCard from "@/components/proiecte/ProjectCard";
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
          <StaggerItem key={project.slug}>
            <ProjectCard project={project} sizes="(min-width: 768px) 33vw, 100vw" />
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
