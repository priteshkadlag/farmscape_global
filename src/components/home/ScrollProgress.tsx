"use client";

import { m, useReducedMotion, useScroll, useSpring } from "motion/react";

/** A hairline of Electric Lime across the top of the screen that fills as you scroll the page. */
export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  if (reduce) return null;
  return <m.div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-lime" style={{ scaleX }} aria-hidden="true" />;
}
