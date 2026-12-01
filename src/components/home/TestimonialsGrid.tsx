"use client";

import { m, useReducedMotion } from "motion/react";
import type { Testimonial } from "@/content/types";
import { RevealHeading } from "./RevealHeading";

const initials = (name?: string) =>
  (name ?? "")
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/**
 * Testimonials — three cards in a row on a light background. The cards rise
 * in one after another and lift on hover.
 */
export function TestimonialsGrid({ items }: { items: Testimonial[] }) {
  const reduce = useReducedMotion();

  return (
    <section className="relative py-28 sm:py-36" aria-labelledby="voices-title">
      <div className="container-site">
        <p className="eyebrow flex items-center gap-3 text-brand">
          <span className="h-px w-8 bg-brand/50" aria-hidden="true" />
          Testimonials
        </p>
        <RevealHeading id="voices-title" className="mt-5">
          In our clients’ words.
        </RevealHeading>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {items.map((t, i) => (
            <m.li
              key={i}
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
            >
              <figure className="group relative flex h-full flex-col border border-ink/10 bg-white p-8 transition duration-500 ease-precise hover:-translate-y-2 hover:border-ink/25 hover:shadow-[0_30px_60px_-30px_rgb(46_59_71/0.35)] sm:p-10">
                {/* Lime rule draws across the top on hover */}
                <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-lime transition-transform duration-500 ease-precise group-hover:scale-x-100" aria-hidden="true" />
                <span className="font-display text-6xl leading-[0.6] text-brand" aria-hidden="true">
                  “
                </span>
                <blockquote className="mt-6 flex-1">
                  <p className="text-lg leading-relaxed text-ink">{t.quote}</p>
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4 border-t border-ink/10 pt-6">
                  <span className="grid size-11 shrink-0 place-items-center bg-ink font-display text-sm font-bold text-lime" aria-hidden="true">
                    {initials(t.person)}
                  </span>
                  <span>
                    <span className="block font-medium">{t.person ?? "Client"}</span>
                    {(t.role || t.company) && <span className="block text-sm text-steel-600">{[t.role, t.company].filter(Boolean).join(", ")}</span>}
                  </span>
                </figcaption>
              </figure>
            </m.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
