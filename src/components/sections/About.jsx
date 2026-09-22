import Image from "next/image";
import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import despre from "@/content/despre";

export default function About() {
  return (
    <Section id="despre" tone="alt">
      <Reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Photograph with an offset navy block behind it, following the
            treatment in the client's reference image. The block is decorative
            and sits behind, so it never crops the subject. */}
        <div className="relative max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="bg-brand absolute -bottom-5 -right-5 top-10 w-2/3 rounded-sm"
          />
          <Image
            src="/images/consultanta.webp"
            alt="Consultant Cadar Consulting în discuție cu un client"
            width={742}
            height={872}
            className="relative w-full rounded-sm object-cover"
          />
        </div>

        <div>
          <Eyebrow>{despre.eyebrow}</Eyebrow>
          <Heading level={2}>{despre.title}</Heading>
          <p className="text-muted mt-6 text-base leading-relaxed">{despre.body}</p>
        </div>
      </Reveal>
    </Section>
  );
}
