"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { useScrollScene } from "@/lib/scroll-scene";

type Stat = { value: number; suffix: string; label: string };

/** Counts up once when it enters view. Server-renders the final figure. */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (!inView) {
      el.textContent = "0";
      return;
    }
    const controls = animate(0, value, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = String(Math.round(v))),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span className="tabular-nums">
      <span ref={ref}>{value}</span>
      <span className="text-brand">{suffix}</span>
    </span>
  );
}

/**
 * Scene 2 — the statement. Read as you scroll: each word brightens from faint
 * to full as it passes the reading line. Static and fully legible without JS.
 */
export function Manifesto({ eyebrow, statement, stats }: { eyebrow: string; statement: string; stats: Stat[] }) {
  const root = useRef<HTMLElement>(null);

  useScrollScene(root, ({ gsap, SplitText }, el) => {
    const split = SplitText.create(el.querySelector("[data-statement]"), { type: "words" });
    gsap.fromTo(
      split.words,
      { opacity: 0.14 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: el.querySelector("[data-statement]"), start: "top 78%", end: "bottom 45%", scrub: true },
      },
    );
    gsap.from(el.querySelectorAll("[data-rule]"), {
      scaleX: 0,
      transformOrigin: "left",
      duration: 1.4,
      ease: "expo.out",
      stagger: 0.12,
      scrollTrigger: { trigger: el.querySelector("[data-stats]"), start: "top 85%" },
    });
  });

  return (
    <section ref={root} className="relative py-28 sm:py-40" aria-labelledby="manifesto-title">
      <div className="container-site">
        <p className="eyebrow flex items-center gap-3 text-brand">
          <span className="h-px w-8 bg-brand/50" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 id="manifesto-title" className="sr-only">
          {eyebrow}
        </h2>
        <p
          data-statement
          className="mt-10 max-w-[22ch] font-display text-[clamp(2rem,4.6vw,4.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink"
        >
          {statement}
        </p>

        <dl data-stats className="mt-24 grid gap-12 sm:mt-32 sm:grid-cols-3 sm:gap-8">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col">
              <span data-rule className="block h-px w-full bg-ink/20" aria-hidden="true" />
              {/* dt precedes dd in the markup; the label is shown under the figure */}
              <dt className="order-last mt-3 eyebrow text-steel-600">{s.label}</dt>
              <dd className="mt-6 font-display text-[clamp(3.5rem,7vw,6.5rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
