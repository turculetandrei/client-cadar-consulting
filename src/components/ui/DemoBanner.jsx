/**
 * Sits above the page header on every project or article page built from
 * demo content. A "date demo" badge on a card is easy to miss once someone
 * has clicked through to a full page of convincing detail — this says it
 * before they read a word of it.
 *
 * Rendered only when the entry is `demo: true`. Replacing the content and
 * dropping the flag removes it; never remove it any other way.
 */
export default function DemoBanner({ children }) {
  return (
    <div data-tone="alt" className="border-line bg-surface-alt border-b">
      <p className="text-ink mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-1 px-5 py-3 text-sm md:px-8">
        <span className="border-annotation/50 text-annotation font-mono inline-flex items-center rounded-sm border border-dashed px-2 py-0.5 text-2xs uppercase tracking-[0.18em]">
          pagină exemplu
        </span>
        <span>{children}</span>
      </p>
    </div>
  );
}
