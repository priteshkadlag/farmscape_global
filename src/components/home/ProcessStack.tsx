"use client";

import { useRef } from "react";
import { useScrollScene } from "@/lib/scroll-scene";
import { RevealHeading } from "./RevealHeading";

type Step = { id: string; title: string; text: string };

/**
 * Scene — how we work. Each step is a card that sticks near the top of the
 * screen; as the next card slides over it, the one beneath shrinks back and
 * dims, so the process builds into a stack. Without JS the cards simply
 * stack as you scroll (CSS sticky), still in order.
 */
export function ProcessStack({ steps }: { steps: readonly Step[] }) {
  const root = useRef<HTMLElement>(null);

  useScrollScene(root, ({ gsap }, el) => {
    const cards = gsap.utils.toArray<HTMLElement>("[data-step]", el);
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      // fromTo with brightness(1): tweening from "none" would start at brightness(0).
      gsap.fromTo(card.querySelector("[data-step-inner]"), { scale: 1, filter: "brightness(1)" }, {
        scale: 0.9,
        filter: "brightness(0.55)",
        ease: "none",
        scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
      });
    });
    // Each step title rises in as its card arrives.
    cards.forEach((card) =>
      gsap.from(card.querySelector("[data-step-title]"), {
        yPercent: 60,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 75%" },
      }),
    );
  });

  return (
    <section ref={root} className="on-dark relative bg-ink py-28 text-paper sm:py-36" aria-labelledby="process-title">
      <div className="bg-blueprint-dark absolute inset-0" aria-hidden="true" />
      <div className="container-site relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-lime">
              <span className="h-px w-8 bg-lime/60" aria-hidden="true" />
              How we work
            </p>
            <RevealHeading id="process-title" className="mt-5 max-w-[16ch]">
              From brief to building site, in seven steps.
            </RevealHeading>
          </div>
          <p className="max-w-md text-lg text-steel-300 lg:col-span-4 lg:col-start-9">
            The same disciplined method on every project — so a structure is checked twice before it is ever drawn.
          </p>
        </div>

        <ol className="mt-16 sm:mt-24">
          {steps.map((s, i) => (
            <li
              key={s.id}
              data-step
              className="sticky mb-6 last:mb-0"
              style={{ top: `calc(var(--header-h) + 1.5rem + ${i * 14}px)` }}
            >
              <div
                data-step-inner
                className="grid min-h-[44svh] origin-top gap-8 border border-paper/10 bg-graphite p-8 shadow-2xl shadow-black/30 will-change-transform sm:p-12 lg:grid-cols-12 lg:gap-12"
              >
                <span className="font-display text-[clamp(4rem,10vw,9rem)] font-bold leading-none tracking-tighter text-lime lg:col-span-4">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col justify-end lg:col-span-7 lg:col-start-6">
                  <h3 data-step-title className="font-display text-[clamp(1.8rem,3.4vw,3.2rem)] font-semibold leading-tight tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-steel-300">{s.text}</p>
                  <span className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-steel-400">
                    Step {i + 1} of {steps.length}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
