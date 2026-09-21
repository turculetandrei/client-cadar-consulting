export default function Accordion({ items, className = "" }) {
  return (
    <div className={`border-line divide-line divide-y border-y ${className}`}>
      {items.map((item) => (
        <details key={item.id} name="accordion" className="group">
          <summary className="text-ink hover:text-brand flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-medium transition-colors">
            <span>{item.title}</span>
            <span
              aria-hidden="true"
              className="text-accent shrink-0 text-xl transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="text-muted pb-5 text-sm leading-relaxed">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
