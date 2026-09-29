import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import Section from "@/components/layout/Section";
import DraftTag from "@/components/ui/DraftTag";
import PendingTag from "@/components/ui/PendingTag";
import FinalCta from "@/components/sections/FinalCta";
import Reveal from "@/components/motion/Reveal";
import articole, { intro, sortedArticles } from "@/content/articole";
import { formatDate, readingMinutes } from "@/lib/format";

const allDemo = articole.every((a) => a.demo);

export const metadata = {
  title: intro.title,
  description: intro.lead,
  ...(allDemo && { robots: { index: false, follow: true } }),
};

export default function ArticlesPage() {
  const list = sortedArticles();

  return (
    <>
      <PageHeader eyebrow="Articole" title={intro.title} lead={intro.lead}>
        <DraftTag className="mt-4" />
      </PageHeader>

      <Section>
        <ol className="mx-auto max-w-4xl">
          {list.map((article) => (
            <li key={article.slug}>
              <Reveal>
                <article
                  data-pending={article.demo ? "true" : undefined}
                  className="border-line group relative grid gap-3 border-t py-8 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10"
                >
                  <div className="text-muted font-mono flex flex-wrap items-center gap-x-3 gap-y-2 text-xs md:flex-col md:items-start">
                    <time dateTime={article.date}>{formatDate(article.date)}</time>
                    <span>{readingMinutes(article.body)} min de citit</span>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-label font-mono text-xs uppercase tracking-[0.2em]">
                        {article.category}
                      </span>
                      {article.demo && <PendingTag>date demo</PendingTag>}
                    </div>
                    <h2 className="text-h3 mt-3 font-medium leading-snug">
                      <Link
                        href={`/articole/${article.slug}`}
                        className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="text-muted mt-3 text-base leading-relaxed">{article.excerpt}</p>
                    <p aria-hidden="true" className="text-brand mt-4 text-sm font-medium">
                      Citește articolul →
                    </p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <FinalCta href="/contact" />
    </>
  );
}
