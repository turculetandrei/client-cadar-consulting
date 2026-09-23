/**
 * Marks copy WE wrote that the client has not approved.
 *
 * Distinct from PendingTag, which marks content that is missing entirely.
 * This marks text that is present and reads as finished but was authored to
 * fill a structural gap — section headings, intros, phase summaries.
 *
 * It is on the page rather than only in HANDOFF.md because a note in a
 * document does not stop someone screenshotting the site and treating every
 * word on it as approved. If you are removing these, it should be because
 * the client has signed off on the copy, not because the page looks tidier
 * without them.
 */
export default function DraftTag({ className = "" }) {
  return (
    <span
      title="Text scris de noi — de confirmat cu clientul"
      className={`border-annotation/50 text-annotation font-mono inline-flex items-center rounded-sm border border-dashed px-2 py-0.5 text-2xs uppercase tracking-[0.16em] ${className}`}
    >
      text propus
    </span>
  );
}
