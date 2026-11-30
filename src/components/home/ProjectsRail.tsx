"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { useScrollScene } from "@/lib/scroll-scene";

export type RailProject = {
  slug: string;
  name: string;
  meta: string;
  status?: string;
  image: { src: string; alt: string };
};

/**
 * Scene 4 — selected work. On large screens the section pins and vertical
 * scroll drives the row of projects sideways, each photograph sliding inside
 * its frame for depth. On small screens it is a swipeable row.
 */
export function ProjectsRail({ items, total }: { items: RailProject[]; total: string }) {
  const root = useRef<HTMLElement>(null);

  useScrollScene(root, ({ gsap }, el) => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const track = el.querySelector<HTMLElement>("[data-track]");
      if (!track) return;
      // Native sideways scrolling is the no-JS fallback; the pin takes over here.
      gsap.set(el.querySelector("[data-scroller]"), { overflow: "visible" });
      const distance = () => track.scrollWidth - window.innerWidth;
      const move = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      el.querySelectorAll("[data-card] img").forEach((img) =>
        gsap.fromTo(
          img,
          { xPercent: -8 },
          { xPercent: 8, ease: "none", scrollTrigger: { trigger: img.closest("[data-card]"), containerAnimation: move, start: "left right", end: "right left", scrub: true } },
        ),
      );
      gsap.fromTo(el.querySelector("[data-rail-progress]"), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: () => `+=${distance()}`, scrub: true } });
    });
    return () => mm.revert();
  });

  return (
    <section ref={root} className="relative overflow-hidden bg-paper py-24 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0" aria-labelledby="work-title">
      <div className="container-site flex items-end justify-between gap-6 lg:pt-[var(--header-h)]">
        <div>
          <p className="eyebrow flex items-center gap-3 text-brand">
            <span className="h-px w-8 bg-brand/50" aria-hidden="true" />
            Selected work
          </p>
          <h2 id="work-title" className="mt-5 font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Structures we stand behind.
          </h2>
        </div>
        <Link href="/projects" className="group hidden items-center gap-2 font-medium text-ink hover:text-brand sm:inline-flex">
          All projects
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>

      <div data-scroller className="mt-12 overflow-x-auto overscroll-x-contain [scrollbar-width:none] lg:mt-14">
        <ul data-track className="flex w-max snap-x snap-mandatory gap-5 px-4 sm:px-6 lg:snap-none lg:gap-8 lg:px-10">
          {items.map((p, i) => (
            <li key={p.slug} data-card className="w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[30vw]">
              <Link href={`/projects/${p.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-concrete-100 lg:aspect-auto lg:h-[50svh]">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 80vw"
                    className="scale-[1.18] object-cover transition-[filter] duration-500 group-hover:brightness-90"
                  />
                  {p.status && (
                    <span className="absolute left-4 top-4 bg-paper/90 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ink backdrop-blur">
                      {p.status}
                    </span>
                  )}
                  <span className="absolute bottom-4 right-4 flex size-11 translate-y-2 items-center justify-center bg-lime text-ink opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-5 flex gap-4">
                  <span className="font-mono text-xs text-steel-500">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-brand sm:text-2xl">{p.name}</h3>
                    <p className="mt-1 text-sm text-steel-600">{p.meta}</p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
          <li className="flex w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[26vw]">
            <Link
              href="/projects"
              className="group flex w-full flex-col justify-between bg-ink p-8 text-paper transition-colors hover:bg-graphite lg:h-[50svh]"
            >
              <span className="font-display text-[clamp(3rem,5vw,5rem)] font-semibold leading-none tracking-[-0.04em]">
                {total}
                <span className="text-lime">+</span>
              </span>
              <span>
                <span className="block text-lg text-steel-300">Projects across Goa, Maharashtra, Gujarat and beyond.</span>
                <span className="mt-6 inline-flex items-center gap-2 font-medium text-lime">
                  View all projects
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </li>
        </ul>
      </div>

      <div className="container-site mt-10 hidden lg:block">
        <span className="relative block h-px w-full bg-ink/10" aria-hidden="true">
          <span data-rail-progress className="absolute inset-0 origin-left scale-x-0 bg-ink" />
        </span>
      </div>
    </section>
  );
}
