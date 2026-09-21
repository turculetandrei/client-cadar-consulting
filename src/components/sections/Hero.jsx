import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/motion/FadeIn";
import hero from "@/content/hero";

export default function Hero() {
  return (
    <section className="bg-surface-alt relative overflow-hidden py-20 md:py-28 lg:py-36">
      <Container>
        <div className="max-w-3xl">
          <FadeIn>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </FadeIn>
          <FadeIn delay={0.1}>
            <Heading level={1} size="display">
              {hero.title}
            </Heading>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-muted mt-6 max-w-2xl text-base leading-relaxed md:text-lg">
              {hero.subtitle}
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button as="a" href="#contact">
                {hero.cta}
              </Button>
              <Button as="a" href="#servicii" variant="secondary">
                Vezi serviciile
              </Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
