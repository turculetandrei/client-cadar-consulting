import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/layout/PageHeader";
import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Button from "@/components/ui/Button";
import PendingTag from "@/components/ui/PendingTag";
import DemoBanner from "@/components/ui/DemoBanner";
import ImageSlot from "@/components/ui/ImageSlot";
import Reveal from "@/components/motion/Reveal";
import proiecte, { getProject } from "@/content/proiecte";
import servicii from "@/content/servicii";
import { proiecte as section, testimoniale } from "@/content/homepage";

// Section labels inside the article column: headings for the outline, styled
// as the eyebrow so they read as labels rather than competing with the h1.
const LABEL = "text-label font-body mb-4 text-xs font-semibold uppercase tracking-[0.18em]";

// Only the slugs in src/content/proiecte.js exist; anything else is a 404
// rather than an empty page rendered on demand.
export const dynamicParams = false;

export function generateStaticParams() {
  return proiecte.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    // Invented projects must never be indexed as the firm's real work.
    ...(project.demo && { robots: { index: false, follow: true } }),
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = proiecte.indexOf(project);
  const prev = proiecte[index - 1];
  const next = proiecte[index + 1];
  const phases = servicii.phases.filter((phase) => project.phases.includes(phase.id));
  const quote = testimoniale.items.find((t) => t.id === project.testimonial);

  const facts = [
    ["Client", project.client],
    ["Domeniu", project.domain],
    ["Program", project.programme],
    ["An", project.year],
    ["Valoare", project.value],
    ["Locație", project.location],
    ["Durată", project.duration],
  ].filter(([, value]) => value);

  return (
    <>
      {project.demo && (
        <DemoBanner>
          Proiectul, clientul și cifrele de pe această pagină sunt inventate, pentru prezentarea
          designului.
        </DemoBanner>
      )}

      <PageHeader
        crumbs={[{ href: "/proiecte", label: "Proiecte" }]}
        eyebrow={`${project.year} · ${project.programme}`}
        title={project.title}
        lead={project.summary}
      >
        {project.demo && <PendingTag className="mt-4">date demo</PendingTag>}
      </PageHeader>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div data-pending={project.demo ? "true" : undefined} className="flex flex-col gap-12">
            <ImageSlot
              src={project.image}
              alt={project.imageAlt}
              variant={project.graphic}
              label={project.image ? undefined : "[poză proiect finalizat]"}
              ratio="aspect-[16/9]"
              sizes="(min-width: 1024px) 60vw, 100vw"
            />

            <div>
              <h2 className={LABEL}>Provocarea</h2>
              <p className="text-ink text-base leading-relaxed md:text-lg">{project.challenge}</p>
            </div>

            <div>
              <h2 className={LABEL}>Soluția</h2>
              <ol className="flex flex-col gap-5">
                {project.solution.map((step, i) => (
                  <li key={step} className="flex gap-5">
                    <span className="text-label font-mono shrink-0 pt-1 text-xs tracking-[0.2em]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-ink text-base leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className={LABEL}>Rezultate</h2>
              <dl className="bg-line grid gap-px sm:grid-cols-3">
                {project.results.map((result) => (
                  <div key={result.label} className="bg-surface-alt flex flex-col-reverse p-6">
                    <dt className="text-muted mt-3 text-sm">{result.label}</dt>
                    <dd className="text-brand font-display text-h2 leading-none">{result.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border-line border p-6">
              <h2 className="text-brand text-h3 font-medium">Pe scurt</h2>
              <dl className="mt-5 flex flex-col text-sm">
                {facts.map(([label, value]) => (
                  <div
                    key={label}
                    className="border-line flex justify-between gap-4 border-t py-3 first:border-t-0 first:pt-0"
                  >
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-ink text-right font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6">
                <Button as={Link} href="/contact" className="w-full">
                  {section.cta}
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {phases.length > 0 && (
        <Section tone="alt">
          <Reveal className="max-w-3xl">
            <Eyebrow>Servicii</Eyebrow>
            <Heading level={2}>Ce am făcut în acest proiect</Heading>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {phases.map((phase) => (
              <div key={phase.id} data-tone="brand" className="bg-brand rounded-sm p-8">
                <span className="text-label font-mono block text-xs tracking-[0.2em]">
                  {phase.step}
                </span>
                <h3 className="text-h3 text-surface mt-3 font-medium">{phase.title}</h3>
                <ul className="text-surface/80 mt-5 flex flex-col gap-2 text-sm leading-relaxed">
                  {phase.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="text-accent shrink-0">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      )}

      {quote && (
        <Section tone="earth">
          <figure
            data-pending={quote.demo ? "true" : undefined}
            className="mx-auto max-w-3xl text-center"
          >
            <span aria-hidden="true" className="text-accent font-display text-5xl leading-none">
              &ldquo;
            </span>
            <blockquote className="text-surface font-display text-h3 mt-2 leading-snug">
              {quote.quote}
            </blockquote>
            <figcaption className="text-annotation font-mono mt-6 flex flex-col items-center gap-3 text-xs">
              <span>
                {quote.author} · {quote.company}
              </span>
              {quote.demo && <PendingTag>date demo</PendingTag>}
            </figcaption>
          </figure>
        </Section>
      )}

      <Section>
        <nav
          aria-label="Alte proiecte"
          className="border-line grid gap-4 border-t pt-8 md:grid-cols-3 md:items-center"
        >
          <div>
            {prev && (
              <Link
                href={`/proiecte/${prev.slug}`}
                className="group inline-flex min-h-11 flex-col justify-center"
              >
                <span className="text-muted font-mono text-xs">← Proiectul anterior</span>
                <span className="text-brand mt-1 font-medium underline-offset-4 group-hover:underline">
                  {prev.title}
                </span>
              </Link>
            )}
          </div>
          <div className="md:text-center">
            <Button as={Link} href="/proiecte" variant="secondary">
              Toate proiectele
            </Button>
          </div>
          <div className="md:text-right">
            {next && (
              <Link
                href={`/proiecte/${next.slug}`}
                className="group inline-flex min-h-11 flex-col justify-center md:items-end"
              >
                <span className="text-muted font-mono text-xs">Proiectul următor →</span>
                <span className="text-brand mt-1 font-medium underline-offset-4 group-hover:underline">
                  {next.title}
                </span>
              </Link>
            )}
          </div>
        </nav>
      </Section>
    </>
  );
}
