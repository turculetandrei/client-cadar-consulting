import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import DraftTag from "@/components/ui/DraftTag";
import Button from "@/components/ui/Button";
import TechnicalField from "@/components/ui/TechnicalField";
import Reveal from "@/components/motion/Reveal";
import { finalCta } from "@/content/homepage";

// `href` defaults to the in-page form on the homepage. Pages without a
// Contact section pass "/contact".
export default function FinalCta({ href = "#contact" }) {
  return (
    <Section tone="brand" className="relative isolate overflow-hidden">
      <TechnicalField className="opacity-60" />
      <Reveal className="relative mx-auto max-w-2xl text-center">
        <Heading level={2} className="text-surface">
          {finalCta.title}
        </Heading>
        <p className="text-surface/75 mx-auto mt-4 max-w-xl text-base leading-relaxed">
          {finalCta.body}
        </p>
        <DraftTag className="mt-5" />
        <div className="mt-8 flex justify-center">
          <Button as="a" href={href}>
            {finalCta.cta}
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
