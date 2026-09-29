// "2026-06-12" → "12 iunie 2026". Parsed and formatted in UTC so the date
// cannot slip a day depending on where the build runs.
export function formatDate(iso) {
  return new Intl.DateTimeFormat("ro-RO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

const WORDS_PER_MINUTE = 200;

// Counted from the article body, so it stays right when the text changes.
export function readingMinutes(blocks) {
  const text = blocks
    .flatMap((block) => (block.items ? block.items : [block.text ?? ""]))
    .join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
