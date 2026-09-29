import PageHeader from "@/components/layout/PageHeader";
import Section from "@/components/layout/Section";
import DraftTag from "@/components/ui/DraftTag";
import ProjectCard from "@/components/proiecte/ProjectCard";
import FinalCta from "@/components/sections/FinalCta";
import Stagger, { StaggerItem } from "@/components/motion/Stagger";
import proiecte from "@/content/proiecte";
import { proiecte as section } from "@/content/homepage";

// While every project is invented, the listing is too: keep it out of
// search results until at least one real project is in.
const allDemo = proiecte.every((p) => p.demo);

export const metadata = {
  title: "Proiecte",
  description: section.body,
  ...(allDemo && { robots: { index: false, follow: true } }),
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader eyebrow={section.eyebrow} title={section.title} lead={section.body}>
        <DraftTag className="mt-4" />
      </PageHeader>

      <Section>
        <Stagger className="grid gap-8 md:grid-cols-2">
          {proiecte.map((project) => (
            <StaggerItem key={project.slug}>
              <ProjectCard
                project={project}
                headingLevel={2}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <FinalCta href="/contact" />
    </>
  );
}
