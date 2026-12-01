"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { m, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import type { ReactNode } from "react";

/** Fades the footer's main row up into place once, as it comes into view. */
export function FooterReveal({ className, children }: { className?: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <m.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}

/** A link that slides right on hover while a lime arrow and rule draw in. */
export function FooterLink({ href, children, small }: { href: string; children: ReactNode; small?: boolean }) {
  return (
    <Link href={href} className={`group/fl relative inline-flex min-h-9 items-center gap-2 ${small ? "text-xs text-steel-400" : "text-sm text-steel-300"} transition-colors duration-300 hover:text-white`}>
      <span className="relative transition-transform duration-300 ease-precise group-hover/fl:translate-x-1">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-lime transition-transform duration-500 ease-precise group-hover/fl:scale-x-100" />
      </span>
      <ArrowUpRight className="size-3.5 -translate-x-1 text-lime opacity-0 transition duration-300 group-hover/fl:translate-x-1 group-hover/fl:opacity-100" aria-hidden="true" />
    </Link>
  );
}

/** Back to top, wrapped in a ring that fills with how far down the page you are. */
export function ScrollTopRing() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const dash = useTransform(progress, (v) => `${v * 100} 100`);
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
      className="group relative grid size-12 shrink-0 place-items-center text-paper"
      aria-label="Scroll back to the top of the page"
    >
      <svg viewBox="0 0 36 36" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
        <circle cx="18" cy="18" r="16" fill="none" stroke="rgb(255 255 255 / 0.15)" strokeWidth="1.5" />
        <m.circle cx="18" cy="18" r="16" fill="none" stroke="var(--color-lime)" strokeWidth="1.5" pathLength={100} style={{ strokeDasharray: dash }} />
      </svg>
      <span className="grid size-8 place-items-center rounded-full transition-colors duration-300 group-hover:bg-lime group-hover:text-ink">
        <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.75} aria-hidden="true" />
      </span>
    </button>
  );
}
