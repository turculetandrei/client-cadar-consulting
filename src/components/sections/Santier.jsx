import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import DraftTag from "@/components/ui/DraftTag";
import TechnicalField from "@/components/ui/TechnicalField";
import Reveal from "@/components/motion/Reveal";
import BlueprintBuilding from "@/components/motion/BlueprintBuilding";

// The bridge between "here is our process" and "here is what got built".
// Deliberately sparse: the drawing is the content, the copy just frames it.
export default function Santier() {
  return (
    <Section tone="brand" spacious className="relative isolate overflow-hidden">
      <TechnicalField className="opacity-40" />

      <div className="relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>De la dosar la teren</Eyebrow>
          <Heading level={2} className="text-surface">
            Proiectele noastre se termină cu ceva construit
          </Heading>
          <DraftTag className="mt-5" />
        </Reveal>

        <div className="mt-12 md:mt-16">
          <BlueprintBuilding />
        </div>
      </div>
    </Section>
  );
}
