import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/layout/PageHeader";
import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import PendingTag from "@/components/ui/PendingTag";
import DemoBanner from "@/components/ui/DemoBanner";
import ImageSlot from "@/components/ui/ImageSlot";
import ArticleBody from "@/components/articole/ArticleBody";
import FinalCta from "@/components/sections/FinalCta";
import articole, { getArticle, sortedArticles } from "@/content/articole";
import { formatDate, readingMinutes } from "@/lib/format";

// Only the slugs in src/content/articole.js exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return articole.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    ...(article.demo && { robots: { index: false, follow: true } }),
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const others = sortedArticles()
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  return (
    <>
      {article.demo && (
        <DemoBanner>
          Articol scris de noi pentru prezentarea designului. Clientul nu l-a citit și nu l-a
          aprobat.
        </DemoBanner>
      )}

      <PageHeader
        crumbs={[{ href: "/articole", label: "Articole" }]}
        eyebrow={article.category}
        title={article.title}
        lead={article.excerpt}
      >
        <div className="text-surface/60 font-mono mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{readingMinutes(article.body)} min de citit</span>
          <span aria-hidden="true">·</span>
          <span>{article.author}</span>
          {article.demo && <PendingTag>date demo</PendingTag>}
        </div>
      </PageHeader>

      <Section>
        <article data-pending={article.demo ? "true" : undefined} className="mx-auto max-w-3xl">
          {/* Articles do not need photographs: without one the drawing is the
              intended artwork, so the slot carries no "waiting" label. */}
          <ImageSlot
            src={article.cover}
            alt={article.coverAlt}
            variant={article.graphic}
            ratio="aspect-[16/9]"
            sizes="(min-width: 768px) 48rem, 100vw"
          />
          <div className="mt-12">
            <ArticleBody blocks={article.body} />
          </div>
          <div className="border-line mt-14 border-t pt-6">
            <Link
              href="/articole"
              className="text-brand inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 hover:underline"
            >
              ← Toate articolele
            </Link>
          </div>
        </article>
      </Section>

      {others.length > 0 && (
        <Section tone="alt">
          <Heading level={2}>Alte articole</Heading>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {others.map((other) => (
              <li key={other.slug}>
                <article className="border-line bg-surface group relative h-full border p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <time dateTime={other.date} className="text-muted font-mono text-xs">
                      {formatDate(other.date)}
                    </time>
                    {other.demo && <PendingTag>date demo</PendingTag>}
                  </div>
                  <h3 className="text-h3 mt-3 font-medium leading-snug">
                    <Link
                      href={`/articole/${other.slug}`}
                      className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                    >
                      {other.title}
                    </Link>
                  </h3>
                  <p className="text-muted mt-3 text-sm leading-relaxed">{other.excerpt}</p>
                </article>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <FinalCta href="/contact" />
    </>
  );
}
