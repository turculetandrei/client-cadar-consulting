import Section from "@/components/layout/Section";
import ImageSlot from "@/components/ui/ImageSlot";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import despre from "@/content/despre";

export default function About() {
  return (
    <Section id="despre" tone="earth">
      <Reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Drawn rather than photographed: the subject is the funding file Cadar
            produces, which says more about the work than the supplied stock
            photograph did. Offset frame is the treatment from the client's
            own reference board. */}
        <div className="relative max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="border-accent/55 absolute -bottom-4 -right-4 top-8 w-2/3 rounded-sm border"
          />
          <ImageSlot
            src={despre.image}
            alt={despre.imageAlt}
            variant="dossier"
            ratio="aspect-[4/3]"
          />
        </div>

        <div>
          <Eyebrow>{despre.eyebrow}</Eyebrow>
          <Heading level={2} className="text-surface">{despre.title}</Heading>
          <p className="text-surface/75 mt-6 text-base leading-relaxed">{despre.body}</p>
        </div>
      </Reveal>
    </Section>
  );
}
