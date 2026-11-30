"use client";

import Image from "next/image";
import { m, useAnimationFrame, useMotionValue, useReducedMotion, useTransform, useVelocity, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

type ClientLogo = { name: string; src: string; alt: string; width: number; height: number };

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/**
 * Scene 7 — trusted by. An endless row of client logos that drifts on its
 * own and speeds up (or reverses) with the visitor's scroll. Hover pauses it.
 */
export function ClientMarquee({ logos }: { logos: ClientLogo[] }) {
  const reduce = useReducedMotion();
  const base = useMotionValue(0);
  const paused = useRef(false);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [-1500, 0, 1500], [-4, 0, 4], { clamp: false });
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce || paused.current) return;
    base.set(base.get() - (delta / 1000) * (1.4 + Math.abs(boost.get())) * (boost.get() < 0 ? -1 : 1));
  });

  const row = (hidden: boolean) =>
    logos.map((l) => (
      <li key={`${l.name}-${hidden}`} className="flex h-28 w-48 shrink-0 items-center justify-center px-8 sm:w-56" aria-hidden={hidden || undefined}>
        <Image
          src={l.src}
          alt={hidden ? "" : l.alt}
          width={l.width}
          height={l.height}
          sizes="160px"
          className="max-h-12 w-auto object-contain opacity-60 mix-blend-multiply grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
        />
      </li>
    ));

  return (
    <section className="relative overflow-hidden border-y border-ink/10 py-16 sm:py-20" aria-labelledby="clients-title">
      <div className="container-site flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
        <h2 id="clients-title" className="eyebrow flex items-center gap-3 text-brand">
          <span className="h-px w-8 bg-brand/50" aria-hidden="true" />
          Trusted by
        </h2>
        <p className="text-steel-600">Developers, architects and industry across India.</p>
      </div>
      <div
        className="mt-10 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
        onPointerEnter={() => (paused.current = true)}
        onPointerLeave={() => (paused.current = false)}
      >
        <m.ul className={reduce ? "flex flex-wrap justify-center" : "flex w-max"} style={reduce ? undefined : { x }}>
          {row(false)}
          {!reduce && row(true)}
        </m.ul>
      </div>
    </section>
  );
}
