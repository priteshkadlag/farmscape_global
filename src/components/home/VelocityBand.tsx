"use client";

import { Fragment, useRef } from "react";
import { m, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { LogoMark } from "@/components/layout/Logo";
import { cn } from "@/lib/cn";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/** One endless row. Drifts by itself; scrolling speeds it up, reverses it and leans the type. */
function Row({ words, direction, outline }: { words: string[]; direction: 1 | -1; outline?: boolean }) {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [-2000, 0, 2000], [-5, 0, 5], { clamp: false });
  const skew = useTransform(velocity, [-2000, 0, 2000], [8, 0, -8]);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef<1 | -1>(direction);

  useAnimationFrame((_, delta) => {
    const f = factor.get();
    if (f < -0.05) dir.current = -direction as 1 | -1;
    else if (f > 0.05) dir.current = direction;
    base.set(base.get() + dir.current * -1.6 * (delta / 1000) * (1 + Math.abs(f)));
  });

  const set = (hidden: boolean) =>
    words.map((w) => (
      <Fragment key={`${w}-${hidden}`}>
        <span
          className={cn(
            "px-[0.3em] font-display text-[clamp(1.9rem,5.2vw,4.75rem)] font-bold uppercase leading-[1.05] tracking-[-0.04em]",
            outline ? "text-outline text-ink/70" : "text-ink",
          )}
        >
          {w}
        </span>
        <LogoMark className="mx-[0.2em] h-[clamp(1.3rem,3.2vw,2.9rem)] w-auto shrink-0" />
      </Fragment>
    ));

  return (
    <m.div className="flex w-max items-center whitespace-nowrap" style={{ x, skewX: skew }}>
      {set(false)}
      <span className="contents" aria-hidden="true">
        {set(true)}
      </span>
    </m.div>
  );
}

/**
 * Interlude — capabilities in motion. Two bands of oversized type run in
 * opposite directions and react to the visitor's scroll speed.
 */
export function VelocityBand({ top, bottom }: { top: string[]; bottom: string[] }) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <p className="container-site py-16 font-display text-3xl font-bold uppercase tracking-tight text-ink/80">{[...top, ...bottom].join(" · ")}</p>
    );
  }
  return (
    <section className="relative overflow-hidden bg-concrete-100 py-10 sm:py-14" aria-label={[...top, ...bottom].join(", ")}>
      <div aria-hidden="true" className="flex flex-col gap-2">
        <Row words={top} direction={1} />
        <Row words={bottom} direction={-1} outline />
      </div>
    </section>
  );
}
