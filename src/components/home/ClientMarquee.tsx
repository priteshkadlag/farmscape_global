"use client";

import Image from "next/image";
import { m, useAnimationFrame, useMotionValue, useReducedMotion, useTransform, useVelocity, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

type ClientLogo = { name: string; src: string; alt: string; width: number; height: number };

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

function Logo({ l, hidden }: { l: ClientLogo; hidden: boolean }) {
  return (
    <li className="flex h-24 w-44 shrink-0 items-center justify-center px-7 sm:w-52" aria-hidden={hidden || undefined}>
      <Image
        src={l.src}
        alt={hidden ? "" : l.alt}
        width={l.width}
        height={l.height}
        sizes="180px"
        className="max-h-12 max-w-full w-auto object-contain opacity-60 mix-blend-multiply grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
      />
    </li>
  );
}

/** One endless row. Drifts on its own; scroll speeds it up or reverses it; hover pauses it. */
function Row({ logos, direction }: { logos: ClientLogo[]; direction: 1 | -1 }) {
  const base = useMotionValue(0);
  const paused = useRef(false);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [-1500, 0, 1500], [-4, 0, 4], { clamp: false });
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (paused.current) return;
    const b = boost.get();
    base.set(base.get() - direction * (delta / 1000) * (1.2 + Math.abs(b)) * (b < 0 ? -1 : 1));
  });

  return (
    <div onPointerEnter={() => (paused.current = true)} onPointerLeave={() => (paused.current = false)}>
      <m.ul className="flex w-max" style={{ x }}>
        {logos.map((l) => (
          <Logo key={l.src} l={l} hidden={false} />
        ))}
        {logos.map((l) => (
          <Logo key={`${l.src}-copy`} l={l} hidden />
        ))}
      </m.ul>
    </div>
  );
}

/**
 * Trusted by — every client logo, in two endless rows drifting in opposite
 * directions. Scroll speed pushes them along; hovering a row pauses it.
 * Reduced motion shows a static wrapped grid.
 */
export function ClientMarquee({ logos }: { logos: ClientLogo[] }) {
  const reduce = useReducedMotion();
  const half = Math.ceil(logos.length / 2);

  return (
    <section className="relative overflow-hidden border-y border-ink/10 py-16 sm:py-20" aria-labelledby="clients-title">
      <div className="container-site flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
        <h2 id="clients-title" className="eyebrow flex items-center gap-3 text-brand">
          <span className="h-px w-8 bg-brand/50" aria-hidden="true" />
          Trusted by {logos.length}+ clients
        </h2>
        <p className="text-steel-600">Developers, architects, hospitality and industry across India.</p>
      </div>
      {reduce ? (
        <ul className="container-site mt-10 flex flex-wrap justify-center">
          {logos.map((l) => (
            <Logo key={l.src} l={l} hidden={false} />
          ))}
        </ul>
      ) : (
        <div className="mt-10 flex flex-col gap-2 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <Row logos={logos.slice(0, half)} direction={1} />
          <Row logos={logos.slice(half)} direction={-1} />
        </div>
      )}
    </section>
  );
}
