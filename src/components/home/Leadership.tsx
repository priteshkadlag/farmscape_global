"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { useScrollScene } from "@/lib/scroll-scene";
import { RevealHeading } from "./RevealHeading";

type Director = { name: string; role: string; line: string };

/**
 * Leadership — photograph and text side by side. The photograph opens like a
 * shutter as it arrives and drifts slower than the page; the text and the
 * directors' names follow in. Static and complete without JS.
 */
export function Leadership({ image, intro, directors }: { image: { src: string; alt: string }; intro: string; directors: Director[] }) {
  const root = useRef<HTMLElement>(null);

  useScrollScene(root, ({ gsap }, el) => {
    const frame = el.querySelector("[data-portrait]");
    gsap.fromTo(
      frame,
      { clipPath: "inset(14% 10% 14% 10%)" },
      { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: frame, start: "top 90%", end: "center 55%", scrub: true } },
    );
    gsap.fromTo(
      el.querySelector("[data-portrait] img"),
      { scale: 1.2, yPercent: -5 },
      { scale: 1, yPercent: 5, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } },
    );
    gsap.from(el.querySelectorAll("[data-follow]"), {
      y: 32,
      autoAlpha: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: el.querySelector("[data-copy]"), start: "top 75%" },
    });
  });

  return (
    <section ref={root} className="relative bg-white py-28 sm:py-36" aria-labelledby="people-title">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <div data-portrait className="relative aspect-[4/5] overflow-hidden bg-concrete-100">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-top" />
            <span className="absolute left-5 top-5 bg-paper/90 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink backdrop-blur">
              Formscape Global · Goa
            </span>
          </div>
        </div>

        <div data-copy className="lg:col-span-6">
          <p className="eyebrow flex items-center gap-3 text-brand">
            <span className="h-px w-8 bg-brand/50" aria-hidden="true" />
            Leadership
          </p>
          <RevealHeading id="people-title" className="mt-5 max-w-[14ch]">
            Two engineers. One standard.
          </RevealHeading>
          <p data-follow className="mt-8 max-w-xl text-lg leading-relaxed text-steel-600">
            {intro}
          </p>

          <ul className="mt-12 border-t border-ink/15">
            {directors.map((d) => (
              <li key={d.name} data-follow className="group grid gap-2 border-b border-ink/15 py-6 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
                <div>
                  <p className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-brand">{d.name}</p>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-steel-600">{d.line}</p>
                </div>
                <span className="eyebrow text-steel-500 sm:text-right">{d.role}</span>
              </li>
            ))}
          </ul>

          <Link data-follow href="/about-us" className="group mt-10 inline-flex items-center gap-2 font-medium text-ink hover:text-brand">
            About Formscape Global
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
