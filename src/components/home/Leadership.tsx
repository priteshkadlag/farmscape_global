"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { useScrollScene } from "@/lib/scroll-scene";

type Director = { name: string; role: string; line: string };

/**
 * Scene 6 — the people. The portrait opens like a shutter as it arrives and
 * drifts slower than the page; the names follow.
 */
export function Leadership({ image, directors }: { image: { src: string; alt: string }; directors: Director[] }) {
  const root = useRef<HTMLElement>(null);

  useScrollScene(root, ({ gsap }, el) => {
    const frame = el.querySelector("[data-portrait]");
    gsap.fromTo(frame, { clipPath: "inset(18% 12% 18% 12%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: frame, start: "top 90%", end: "center 55%", scrub: true } });
    gsap.fromTo(el.querySelector("[data-portrait] img"), { scale: 1.25, yPercent: -4 }, { scale: 1, yPercent: 4, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(el.querySelectorAll("[data-person]"), { y: 40, autoAlpha: 0, duration: 1, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: el.querySelector("[data-people]"), start: "top 80%" } });
  });

  return (
    <section ref={root} className="relative bg-white py-28 sm:py-36" aria-labelledby="people-title">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div data-portrait className="relative aspect-[4/5] overflow-hidden bg-concrete-100">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-top" />
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow flex items-center gap-3 text-brand">
            <span className="h-px w-8 bg-brand/50" aria-hidden="true" />
            Leadership
          </p>
          <h2 id="people-title" className="mt-5 max-w-[14ch] font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Two engineers. One standard.
          </h2>

          <ul data-people className="mt-12 grid gap-10 sm:grid-cols-2">
            {directors.map((d) => (
              <li key={d.name} data-person className="border-t border-ink/15 pt-6">
                <p className="font-display text-xl font-semibold tracking-tight">{d.name}</p>
                <p className="mt-1 eyebrow text-steel-500">{d.role}</p>
                <p className="mt-4 leading-relaxed text-steel-600">{d.line}</p>
              </li>
            ))}
          </ul>

          <Link href="/about-us" className="group mt-12 inline-flex items-center gap-2 font-medium text-ink hover:text-brand">
            About Formscape Global
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
