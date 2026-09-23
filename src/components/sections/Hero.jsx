import Image from "next/image";
import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";
import DraftTag from "@/components/ui/DraftTag";
import TechnicalField from "@/components/ui/TechnicalField";
import HeroGraphic from "@/components/ui/HeroGraphic";
import FadeIn from "@/components/motion/FadeIn";
import hero from "@/content/hero";

/**
 * Two modes, chosen by whether `hero.image` is set in content.
 *
 * WITH a photograph: the image fills the left half and bleeds off the edge,
 * with the copy on a midnight panel to the right — the treatment from the
 * client's reference board.
 *
 * WITHOUT one: the technical drawing takes the right column instead. The
 * page is complete either way, so nothing is blocked on photography
 * arriving.
 */
export default function Hero() {
  const hasPhoto = Boolean(hero.image);

  return (
    // data-tone is what switches --label/--annotation to their dark-ground
    // values (see globals.css). The hero is not a <Section>, so without it the
    // DraftTag below would inherit the light-band colour and sit at 2:1 on
    // midnight. It also pairs with the adjacency rule, harmlessly: the band
    // after the hero is never `brand`.
    <section data-tone="brand" className="bg-brand-dark relative isolate overflow-hidden">
      {!hasPhoto && <TechnicalField className="hero-grid-in opacity-50" />}

      {hasPhoto && (
        <>
          {/* Photo bleeds off the left edge, full height. */}
          <div className="absolute inset-y-0 left-0 hidden w-[52%] lg:block">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              priority
              sizes="52vw"
              className="object-cover"
            />
            {/* Feathers the photo into the midnight field so there is no hard
                seam down the middle of the hero. */}
            <div
              aria-hidden="true"
              className="from-brand-dark/0 via-brand-dark/0 to-brand-dark absolute inset-0 bg-gradient-to-r"
            />
          </div>

          {/* Below lg the photo sits behind everything, heavily dimmed, so the
              copy stays legible without a separate mobile crop. */}
          <div className="absolute inset-0 lg:hidden">
            <Image src={hero.image} alt="" fill priority sizes="100vw" className="object-cover" />
            <div aria-hidden="true" className="bg-brand-dark/85 absolute inset-0" />
          </div>
        </>
      )}

      <Container className="relative py-20 md:py-28 lg:py-32">
        <div
          className={
            hasPhoto
              ? "lg:ml-[52%] lg:pl-12"
              : "grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16"
          }
        >
          <div>
            <FadeIn delay={0.22}>
              <p className="text-accent font-mono text-xs uppercase tracking-[0.22em]">
                {hero.eyebrow}
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <Heading level={1} size="display" className="text-surface mt-6">
                {hero.title}
              </Heading>
            </FadeIn>

            <FadeIn delay={0.38}>
              <p className="text-surface/75 mt-6 max-w-xl text-base leading-relaxed md:text-lg">
                {hero.subtitle}
              </p>
              <DraftTag className="mt-4" />
            </FadeIn>

            <FadeIn delay={0.46}>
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

          {!hasPhoto && (
            // Hidden below md: the linework shrinks past the point where it
            // reads, and the headline is the stronger thing to lead with.
            <div className="hidden md:block">
              <HeroGraphic />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
