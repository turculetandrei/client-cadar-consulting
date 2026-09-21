import Container from "./Container";

const TONES = {
  default: "bg-surface",
  alt: "bg-surface-alt",
  brand: "bg-brand text-surface",
};

export default function Section({
  id,
  tone = "default",
  className = "",
  children,
  ...props
}) {
  return (
    <section
      id={id}
      className={`${TONES[tone]} py-16 md:py-24 lg:py-32 ${id ? "scroll-mt-24" : ""} ${className}`}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}
