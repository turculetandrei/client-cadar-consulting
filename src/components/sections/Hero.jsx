import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";
import TechnicalField from "@/components/ui/TechnicalField";
import HeroGraphic from "@/components/ui/HeroGraphic";
import FadeIn from "@/components/motion/FadeIn";
import hero from "@/content/hero";

export default function Hero() {
  return (
    // Full-bleed midnight field. `src` on TechnicalField takes a real
    // photograph the moment the client supplies one — no layout change.
    <section className="bg-brand-dark relative isolate overflow-hidden py-20 md:py-28 lg:py-32">
      {/* Ambient grid stays as the field the drawing sits on. */}
      <TechnicalField className="opacity-50" />

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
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
            <p className="text-surface/75 mt-6 max-w-xl text-base leading-relaxed md:text-lg">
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

          {/* The drawing carries the right column. Hidden below md: at phone
              width the linework shrinks past the point where it reads, and
              the headline is the stronger thing to lead with there. */}
          <div className="hidden md:block">
            <HeroGraphic />
          </div>
        </div>
      </Container>
    </section>
  );
}
