import Link from "next/link";
import PendingTag from "@/components/ui/PendingTag";
import ImageSlot from "@/components/ui/ImageSlot";

/**
 * One project, as a card that opens its page. Shared by the homepage section
 * and /proiecte, so the two can never drift apart.
 *
 * The whole card is the target, but only the title is the link: its ::after
 * is stretched over the card. Wrapping the card in <a> instead would make the
 * link's accessible name every word on the card, badge and client included.
 */
export default function ProjectCard({ project, headingLevel = 3, sizes }) {
  const Title = `h${headingLevel}`;

  return (
    <article
      data-pending={project.pending || project.demo ? "true" : undefined}
      className="border-line hover:border-brand/40 focus-within:border-brand/40 group relative flex h-full flex-col border transition-colors"
    >
      {/* Image region. Holds the technical field until the client supplies a
          photograph; 4:3, so nothing shifts when it does. */}
      <ImageSlot
        src={project.image}
        alt={project.imageAlt}
        variant={project.graphic}
        label={project.image ? undefined : "[poză proiect finalizat]"}
        ratio="aspect-[4/3]"
        sizes={sizes}
      />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <span className="text-label font-mono text-xs tracking-[0.2em]">
            {project.year} · {project.programme}
          </span>
          {(project.demo || project.pending) && (
            <PendingTag>{project.demo ? "date demo" : "exemplu"}</PendingTag>
          )}
        </div>

        <Title className="text-h3 text-brand mt-3 font-medium">
          <Link
            href={`/proiecte/${project.slug}`}
            className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            {project.title}
          </Link>
        </Title>
        <p className="text-muted mt-3 flex-1 text-sm leading-relaxed">{project.summary}</p>

        <dl className="border-line text-muted font-mono mt-5 grid grid-cols-2 gap-2 border-t pt-4 text-xs">
          <div>
            <dt className="sr-only">Client</dt>
            <dd>{project.client}</dd>
          </div>
          <div>
            <dt className="sr-only">Domeniu și valoare</dt>
            <dd className="text-right">
              {project.domain} · {project.value}
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
