import Container from "./Container";

const TONES = {
  default: "bg-surface",
  alt: "bg-surface-alt",
  brand: "bg-brand text-surface",
  earth: "bg-earth text-surface",
};

/**
 * `data-tone` is not decoration — globals.css uses it to collapse the doubled
 * padding between two ADJACENT sections that share a background. Where the
 * background changes, the gap is legible rhythm; where it does not, the same
 * gap is just dead space with nothing in it.
 *
 * `spacious` opts a section into the larger rhythm. Reserved for pieces that
 * genuinely need room to land — the phase elevation and the blueprint band —
 * rather than applied by default.
 */
export default function Section({
  id,
  tone = "default",
  spacious = false,
  className = "",
  children,
  ...props
}) {
  const rhythm = spacious ? "py-16 md:py-24 lg:py-28" : "py-12 md:py-16 lg:py-20";

  return (
    <section
      id={id}
      data-tone={tone}
      className={`${TONES[tone]} ${rhythm} ${id ? "scroll-mt-24" : ""} ${className}`}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}
