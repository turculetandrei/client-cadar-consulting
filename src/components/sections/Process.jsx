import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import DraftTag from "@/components/ui/DraftTag";
import Reveal from "@/components/motion/Reveal";
import PhaseTrack from "@/components/motion/PhaseTrack";
import servicii, { proces } from "@/content/servicii";

export default function Process() {
  return (
    <Section id="cum-lucram" spacious>
      <Reveal className="max-w-3xl">
        <Eyebrow>{proces.eyebrow}</Eyebrow>
        <Heading level={2}>{proces.title}</Heading>
        <DraftTag className="mt-4" />
      </Reveal>

      <PhaseTrack phases={servicii.phases} />
    </Section>
  );
}
