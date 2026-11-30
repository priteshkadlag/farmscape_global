import { Mail, Phone } from "lucide-react";
import { contact } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

export function ContactCTA({
  title = "Have a structure to design?",
  intro = "Tell us what you’re building. We’ll show you what makes it possible.",
}: {
  title?: string;
  intro?: string;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink py-20 text-paper sm:py-28" aria-labelledby="cta-title">
      <div className="bg-blueprint-dark absolute inset-0 -z-10" aria-hidden="true" />
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow mb-6 text-brand-300">Start a project</p>
          <h2 id="cta-title" className="display-xl text-balance">
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-lg text-steel-300">{intro}</p>
        </Reveal>
        <Reveal delay={0.1} className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
          <ButtonLink href="/request-a-quote" variant="accent" className="sm:col-span-2">
            Request a Quote
          </ButtonLink>
          <ButtonLink href={contact.phoneHref} variant="outline-light" icon={<Phone className="size-4" />}>
            Call {contact.phoneDisplay}
          </ButtonLink>
          <ButtonLink href={`mailto:${contact.email}`} variant="outline-light" icon={<Mail className="size-4" />}>
            Email us
          </ButtonLink>
          <ButtonLink
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline-light"
            className="sm:col-span-2"
            icon={<WhatsAppIcon className="size-4" />}
          >
            Enquire on WhatsApp
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
