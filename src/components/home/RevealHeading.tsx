"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { padMasks, useScrollScene } from "@/lib/scroll-scene";

const headingClass = "font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.03em]";

/**
 * A section heading whose lines rise out of a mask as it scrolls into view.
 * Server-rendered as plain text, so it reads fine without JS.
 */
export function RevealHeading({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useScrollScene(ref, ({ gsap, SplitText }, el) => {
    const split = padMasks(SplitText.create(el, { type: "lines,words", mask: "lines" }));
    gsap.from(split.lines, {
      yPercent: 110,
      rotate: 2.5,
      transformOrigin: "0% 100%",
      duration: 1.1,
      stagger: 0.09,
      ease: "power4.out",
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
    return () => split.revert();
  });

  return (
    <h2 ref={ref} id={id} className={cn(headingClass, className)}>
      {children}
    </h2>
  );
}
