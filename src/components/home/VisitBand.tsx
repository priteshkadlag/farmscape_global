"use client";

import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { padMasks, useScrollScene } from "@/lib/scroll-scene";

type Address = { lines: readonly string[]; landmark: string };

/**
 * Scene 8 — the invitation. The photograph grows from a framed print to the
 * full screen as you arrive, then the line rises word by word over it.
 */
export function VisitBand({
  image,
  address,
  mapLink,
  phoneDisplay,
  phoneHref,
}: {
  image: { src: string; alt: string };
  address: Address;
  mapLink: string;
  phoneDisplay: string;
  phoneHref: string;
}) {
  const root = useRef<HTMLElement>(null);

  useScrollScene(root, ({ gsap, SplitText }, el) => {
    const band = el.querySelector("[data-band]");
    gsap.fromTo(band, { clipPath: "inset(10% 6% 10% 6%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: band, start: "top bottom", end: "top 15%", scrub: true } });
    gsap.fromTo(el.querySelector("[data-band] img"), { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: band, start: "top bottom", end: "bottom top", scrub: true } });
    const split = padMasks(SplitText.create(el.querySelector("[data-visit-title]"), { type: "words", mask: "words" }));
    gsap.from(split.words, { yPercent: 110, duration: 1.1, stagger: 0.06, ease: "power4.out", scrollTrigger: { trigger: band, start: "top 40%" } });
    gsap.from(el.querySelectorAll("[data-visit-follow]"), { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: band, start: "top 30%" } });
  });

  return (
    <section ref={root} className="relative" aria-labelledby="visit-title">
      <div data-band className="on-dark relative flex min-h-svh items-end overflow-hidden bg-ink text-paper">
        <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/50 to-ink/10" aria-hidden="true" />
        <div className="container-site relative pb-20 pt-40 sm:pb-28">
          <h2 id="visit-title" data-visit-title className="max-w-[15ch] font-display text-[clamp(2.4rem,6vw,5.8rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
            Some structures are best discussed in person.
          </h2>
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div data-visit-follow className="flex flex-wrap gap-3 lg:col-span-7">
              <ButtonLink href="/request-a-quote" variant="accent" magnetic>
                Request a Quote
              </ButtonLink>
              <ButtonLink href={phoneHref} variant="outline-light" icon={<Phone className="size-4" />}>
                {phoneDisplay}
              </ButtonLink>
            </div>
            <a
              data-visit-follow
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex gap-4 text-steel-300 transition-colors hover:text-paper lg:col-span-5 lg:justify-self-end"
            >
              <MapPin className="mt-1 size-5 shrink-0 text-lime" aria-hidden="true" />
              <span>
                <span className="block font-medium text-paper">Visit our office</span>
                {address.lines.join(", ")}
                <span className="block text-sm">{address.landmark} · Get directions ↗</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
