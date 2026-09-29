import Link from "next/link";
import Container from "./Container";
import Heading from "@/components/ui/Heading";
import TechnicalField from "@/components/ui/TechnicalField";

/**
 * The opening band of every page other than the homepage: midnight ground,
 * the drawn grid, breadcrumbs and the page's one h1. It is the hero's
 * treatment at a smaller scale, so moving from the homepage into a page
 * reads as the same site.
 *
 * `crumbs` excludes the current page — it is the h1 below, and repeating it
 * as a link to itself would be a link to nowhere.
 *
 * data-tone="brand" switches --label/--annotation to their dark-ground
 * values, so any DraftTag or PendingTag passed in as children stays legible.
 */
export default function PageHeader({ crumbs = [], eyebrow, title, lead, children }) {
  return (
    <section data-tone="brand" className="bg-brand-dark relative isolate overflow-hidden">
      <TechnicalField className="opacity-40" />

      <Container className="relative py-12 md:py-16 lg:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="text-surface/60 font-mono flex flex-wrap items-center gap-x-2 text-xs">
            <li>
              <Link href="/" className="hover:text-surface inline-flex min-h-11 items-center transition-colors">
                Acasă
              </Link>
            </li>
            {crumbs.map((crumb) => (
              <li key={crumb.href} className="flex items-center gap-x-2">
                <span aria-hidden="true">/</span>
                <Link
                  href={crumb.href}
                  className="hover:text-surface inline-flex min-h-11 items-center transition-colors"
                >
                  {crumb.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-4 max-w-3xl">
          {eyebrow && (
            <p className="text-accent font-mono text-xs uppercase tracking-[0.22em]">{eyebrow}</p>
          )}
          <Heading level={1} size="h1" className="text-surface mt-4">
            {title}
          </Heading>
          {lead && (
            <p className="text-surface/75 mt-5 text-base leading-relaxed md:text-lg">{lead}</p>
          )}
          {children}
        </div>
      </Container>
    </section>
  );
}
