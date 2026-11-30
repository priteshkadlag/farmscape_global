"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, m, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useState, type PointerEvent } from "react";

type ServiceRow = { id: string; title: string; summary: string; href: string; image?: { src: string; alt: string } };

/**
 * Scene 5 — what we engineer. An index of services. With a mouse, a
 * photograph of the hovered service trails the pointer on a spring.
 */
export function ServicesIndex({ items }: { items: ServiceRow[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 180, damping: 22, mass: 0.6 });

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    // Centre the 288×224 preview on the pointer (Motion owns the transform).
    x.set(e.clientX - r.left - 144);
    y.set(e.clientY - r.top - 112);
  };

  const current = active !== null ? items[active] : null;

  return (
    <section className="relative py-28 sm:py-36" aria-labelledby="services-title">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow flex items-center gap-3 text-brand">
            <span className="h-px w-8 bg-brand/50" aria-hidden="true" />
            Capabilities
          </p>
          <h2 id="services-title" className="mt-5 max-w-[12ch] font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            What we engineer.
          </h2>
          <p className="mt-6 max-w-sm text-lg text-steel-600">
            From the first structural concept to drawings a site team can build from — in concrete, steel and composite.
          </p>
        </div>

        <div className="relative lg:col-span-8" onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
          <ul className="border-t border-ink/15">
            {items.map((s, i) => (
              <li key={s.id} className="border-b border-ink/15">
                <Link
                  href={s.href}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  className="group relative grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-6 sm:py-7"
                >
                  <span className="font-mono text-xs text-steel-500">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-display text-[clamp(1.4rem,2.6vw,2.3rem)] font-semibold tracking-[-0.02em] transition-[color,transform] duration-500 ease-[var(--ease-precise)] group-hover:translate-x-3 group-hover:text-brand">
                      {s.title}
                    </span>
                    <span className="mt-1 block max-w-xl text-sm text-steel-600 transition-transform duration-500 ease-[var(--ease-precise)] group-hover:translate-x-3 sm:text-base">
                      {s.summary}
                    </span>
                  </span>
                  <span className="flex size-11 items-center justify-center border border-ink/15 transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-lime">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {!reduce && (
            <m.div
              className="pointer-events-none absolute left-0 top-0 z-10 hidden h-56 w-72 lg:block"
              style={{ x: sx, y: sy }}
              aria-hidden="true"
            >
              <AnimatePresence>
                {current?.image && (
                  <m.div
                    key={current.id}
                    className="absolute inset-0 overflow-hidden shadow-2xl shadow-ink/25"
                    initial={{ opacity: 0, scale: 0.85, clipPath: "inset(50% 0% 50% 0%)" }}
                    animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image src={current.image.src} alt="" fill sizes="288px" className="object-cover" />
                  </m.div>
                )}
              </AnimatePresence>
            </m.div>
          )}
        </div>
      </div>
    </section>
  );
}
