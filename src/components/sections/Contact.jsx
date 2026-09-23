import Section from "@/components/layout/Section";
import TechnicalField from "@/components/ui/TechnicalField";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Card from "@/components/ui/Card";
import Reveal from "@/components/motion/Reveal";
import CallbackForm from "@/components/forms/CallbackForm";
import contact from "@/content/contact";
import site from "@/content/site";

export default function Contact() {
  return (
    <Section id="contact" tone="brand" className="relative isolate overflow-hidden">
      <TechnicalField className="opacity-60" />
      <div className="relative">
      <Reveal className="grid items-start gap-10 md:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow>{contact.eyebrow}</Eyebrow>
          <Heading level={2} className="text-surface">{contact.title}</Heading>
          <p className="text-surface/75 mt-4 text-base leading-relaxed">{contact.body}</p>

          <dl className="mt-8 flex flex-col gap-4 text-sm">
            <div>
              <dt className="text-surface font-medium">Telefon</dt>
              <dd className="text-surface/75 mt-1 flex flex-col gap-1">
                {site.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="hover:text-accent inline-flex min-h-11 items-center transition-colors"
                  >
                    {phone}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-surface font-medium">Email</dt>
              <dd className="text-surface/75 mt-1">{site.pending.email}</dd>
            </div>
            <div>
              <dt className="text-surface font-medium">Adresă</dt>
              <dd className="text-surface/75 mt-1">{site.pending.address}</dd>
            </div>
          </dl>
        </div>

        <Card data-tone="default" className="bg-surface">
          <CallbackForm />
        </Card>
      </Reveal>
      </div>
    </Section>
  );
}
