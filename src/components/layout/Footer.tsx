import { Mail, MapPin, Phone } from "lucide-react";
import { company, contact, socials } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon, socialIcon } from "@/components/ui/icons";
import { CopyrightYear } from "./CopyrightYear";
import { Logo } from "./Logo";
import { FooterLink, FooterReveal, ScrollTopRing } from "./FooterMotion";

const links = [
  { label: "About Us", href: "/about-us" },
  { label: "Methodology", href: "/structural-design-methodology" },
  { label: "Bespoke Services", href: "/bespoke-services" },
  { label: "Projects", href: "/projects" },
  { label: "Sample Drawings", href: "/sample-drawing" },
  { label: "Contact Us", href: "/contact-us" },
];

/** Compact site footer: brand and call to action, key links, contact details, and a bottom bar. */
export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-ink text-paper">
      <div className="bg-blueprint-dark absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-site relative">
        <FooterReveal className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <div className="sm:col-span-2 lg:col-span-5">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-steel-300">{company.shortDescription}</p>
            <ButtonLink href="/request-a-quote" variant="accent" magnetic className="mt-6 min-h-11 px-5 text-sm">
              Request a Quote
            </ButtonLink>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="eyebrow mb-4 text-steel-400">Explore</h2>
            <ul className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
              {links.map((l) => (
                <li key={l.href}>
                  <FooterLink href={l.href}>{l.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="eyebrow mb-4 text-steel-400">Get in touch</h2>
            <ul className="grid gap-2 text-sm">
              <li>
                <a href={contact.phoneHref} className="flex min-h-9 items-center gap-3 font-display text-lg font-semibold tracking-tight transition-colors hover:text-lime">
                  <Phone className="size-4 text-lime" aria-hidden="true" />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="flex min-h-9 items-center gap-3 break-all text-steel-300 transition-colors hover:text-white">
                  <Mail className="size-4 shrink-0 text-lime" aria-hidden="true" />
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex min-h-9 items-center gap-3 text-steel-300 transition-colors hover:text-white">
                  <WhatsAppIcon className="size-4 text-lime" />
                  WhatsApp us
                </a>
              </li>
              <li>
                <a href={contact.mapLink} target="_blank" rel="noopener noreferrer" className="flex gap-3 pt-1 leading-relaxed text-steel-300 transition-colors hover:text-white">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
                  <address className="not-italic">{contact.address.lines.join(", ")}</address>
                </a>
              </li>
            </ul>
          </div>
        </FooterReveal>

        {/* Right padding keeps the floating WhatsApp button clear of the back-to-top ring */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-6 pb-24 sm:flex-row sm:items-center sm:justify-between sm:pb-6 sm:pr-20">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-steel-400">
            <p>
              © <CopyrightYear /> {company.name}
            </p>
            <FooterLink href="/privacy-policy" small>
              Privacy Policy
            </FooterLink>
            <FooterLink href="/terms" small>
              Terms
            </FooterLink>
          </div>
          <div className="flex items-center justify-between gap-4">
            <ul className="flex gap-2" aria-label="Social media">
              {socials.map((s) => {
                const Icon = socialIcon[s.icon];
                return (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex size-10 items-center justify-center border border-white/15 text-steel-300 transition duration-300 hover:-translate-y-0.5 hover:border-lime hover:bg-lime hover:text-ink"
                    >
                      <Icon className="size-4" />
                      <span className="sr-only">{s.label} (opens in a new tab)</span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <ScrollTopRing />
          </div>
        </div>
      </div>
    </footer>
  );
}
