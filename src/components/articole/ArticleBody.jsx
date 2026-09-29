/**
 * Renders an article's `body` blocks (see src/content/articole.js for the
 * shapes). An unknown block type throws rather than silently vanishing, so
 * a typo in the content file fails the build instead of dropping a
 * paragraph from the published article.
 */
export default function ArticleBody({ blocks }) {
  return (
    <div className="text-ink flex flex-col gap-6 text-base leading-relaxed md:text-lg">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p":
            return <p key={i}>{block.text}</p>;
          case "h2":
            return (
              <h2 key={i} className="text-h2 mt-6 leading-tight">
                {block.text}
              </h2>
            );
          case "list":
            return (
              <ul key={i} className="flex flex-col gap-3">
                {block.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="text-brand shrink-0">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="border-accent text-brand font-display text-h3 border-l-2 py-1 pl-6 leading-snug"
              >
                {block.text}
              </blockquote>
            );
          default:
            throw new Error(`ArticleBody: unknown block type "${block.type}"`);
        }
      })}
    </div>
  );
}
