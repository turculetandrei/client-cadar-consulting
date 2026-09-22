import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";
import TechnicalField from "@/components/ui/TechnicalField";
import FadeIn from "@/components/motion/FadeIn";
import hero from "@/content/hero";

export default function Hero() {
  return (
    // Full-bleed midnight field. `src` on TechnicalField takes a real
    // photograph the moment the client supplies one — no layout change.
    <section className="bg-brand-dark relative isolate overflow-hidden py-24 md:py-32 lg:py-40">
      <TechnicalField />

      {/* Softens the grid behind the type without washing out the field. */}
      <div
        aria-hidden="true"
        className="from-brand-dark via-brand-dark/80 to-brand-dark/0 absolute inset-0 bg-gradient-to-r"
      />

      <Container className="relative">
        <div className="max-w-3xl">
          <FadeIn>
            <p className="text-accent font-mono text-xs uppercase tracking-[0.22em]">
              {hero.eyebrow}
            </p>
          </FadeIn>

          <FadeIn delay={0.06}>
            <Heading level={1} size="display" className="text-surface mt-6">
              {hero.title}
            </Heading>
          </FadeIn>

          <FadeIn delay={0.12}>
            <p className="text-surface/75 mt-6 max-w-2xl text-base leading-relaxed md:text-lg">
              {hero.subtitle}
            </p>
          </FadeIn>

          <FadeIn delay={0.18}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button as="a" href="#contact">
                {hero.cta}
              </Button>
              <Button as="a" href="#servicii" variant="ghostOnDark">
                Vezi serviciile
              </Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
