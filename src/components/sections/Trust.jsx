import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import DraftTag from "@/components/ui/DraftTag";
import PendingTag from "@/components/ui/PendingTag";
import Reveal from "@/components/motion/Reveal";
import Stagger, { StaggerItem } from "@/components/motion/Stagger";
import { trust } from "@/content/homepage";

export default function Trust() {
  return (
    <Section tone="alt">
      <Reveal className="max-w-3xl">
        <Eyebrow>{trust.eyebrow}</Eyebrow>
        <Heading level={2}>{trust.title}</Heading>
        <DraftTag className="mt-4" />
      </Reveal>

      <Stagger className="mt-12 grid gap-px md:grid-cols-2 lg:grid-cols-4">
        {trust.items.map((item, i) => (
          <StaggerItem key={item.id}>
            <div className="border-line h-full border-t pt-6">
              <span className="text-label font-mono block text-xs tracking-[0.2em]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-h3 text-brand mt-3 font-medium">{item.label}</h3>
              <p className="text-muted mt-3 text-sm leading-relaxed">{item.body}</p>
              {(item.demo || item.pending) && (
                <PendingTag className="mt-4">{item.demo ? "date demo" : "de completat"}</PendingTag>
              )}
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
