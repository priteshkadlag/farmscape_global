"use client";

import Image from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { useScrollScene } from "@/lib/scroll-scene";

export type FilmScene = { image: { src: string; alt: string }; line: string };

/**
 * Scene 1 — the opening film. The hero is pinned and scrolling plays it like
 * footage: each photograph wipes up over the last with a slow camera push,
 * while one short line at a time blurs into focus over it.
 *
 * Without JS (or with reduced motion) it is a still: the first photograph and
 * the title. The same frame is the film's first frame, so nothing jumps when
 * GSAP takes over. To swap in real footage later, replace the scenes' images.
 */
export function FilmHero({ title, scenes }: { title: string; scenes: FilmScene[] }) {
  const root = useRef<HTMLElement>(null);

  useScrollScene(root, ({ gsap }, el) => {
    const q = gsap.utils.selector(el);
    const layers = q("[data-scene]");
    const imgs = q("[data-img]");
    const lines = q("[data-line]");
    const count = q("[data-count]")[0];
    const n = layers.length;

    gsap.set(layers.slice(1), { visibility: "visible", clipPath: "inset(100% 0% 0% 0%)" });
    // Explicit brightness(1): tweening from "none" would start the dim at brightness(0).
    gsap.set(imgs, { scale: 1.18, transformOrigin: "50% 60%", filter: "brightness(1)" });
    gsap.set(lines, { autoAlpha: 0, filter: "blur(16px)", yPercent: 30 });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: el,
        start: "top top",
        end: () => `+=${window.innerHeight * (n + 0.4)}`,
        pin: true,
        scrub: 0.9,
        anticipatePin: 1,
        onUpdate: (st) => {
          if (count) count.textContent = String(Math.min(n, Math.floor(st.progress * n) + 1)).padStart(2, "0");
        },
      },
    });

    // The title dissolves as the film starts.
    tl.to(q("[data-title]"), { autoAlpha: 0, filter: "blur(18px)", yPercent: -25, duration: 0.45, ease: "power1.in" }, 0.1);
    tl.to(q("[data-cue]"), { autoAlpha: 0, duration: 0.2 }, 0);

    layers.forEach((layer, i) => {
      const at = i; // one unit of scroll per scene
      // Slow camera push on every frame while it is on screen.
      tl.to(imgs[i], { scale: 1, duration: 1.6 }, Math.max(0, at - 0.6));
      if (i > 0) {
        tl.to(layer, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power2.inOut" }, at - 0.6);
        // The outgoing frame sinks and darkens a little under the wipe.
        tl.to(imgs[i - 1], { yPercent: -6, filter: "brightness(0.6)", duration: 0.6, ease: "power2.inOut" }, at - 0.6);
      }
      const line = lines[i - 1];
      if (!line) return;
      tl.to(line, { autoAlpha: 1, filter: "blur(0px)", yPercent: 0, duration: 0.35, ease: "power2.out" }, at - 0.15);
      if (i < n - 1) tl.to(line, { autoAlpha: 0, filter: "blur(16px)", yPercent: -30, duration: 0.3, ease: "power2.in" }, at + 0.5);
    });

    tl.fromTo(q("[data-progress]"), { scaleX: 0 }, { scaleX: 1, duration: tl.duration() }, 0);
  });

  return (
    <section
      ref={root}
      data-header-overlay
      className="on-dark relative h-svh min-h-140 overflow-hidden bg-ink text-paper"
      aria-labelledby="film-title"
    >
      {scenes.map((s, i) => (
        <div key={s.image.src} data-scene className={cn("absolute inset-0 overflow-hidden", i > 0 && "invisible")}>
          <Image
            data-img
            src={s.image.src}
            alt={i === 0 ? s.image.alt : ""}
            fill
            preload={i === 0}
            loading={i === 0 ? undefined : "eager"}
            sizes="100vw"
            quality={80}
            className="object-cover will-change-transform"
          />
        </div>
      ))}

      {/* Grade: keeps type legible on any frame */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/85 via-ink/15 to-ink/45" aria-hidden="true" />

      <div className="container-site absolute inset-x-0 bottom-0 pb-24 sm:pb-28">
        <div data-intro-rise className="grid">
          <h1
            id="film-title"
            data-title
            className="col-start-1 row-start-1 max-w-[14ch] self-end font-display text-[clamp(2.6rem,7vw,6.5rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em] [text-shadow:0_2px_40px_rgb(0_0_0/0.35)]"
          >
            {title}
          </h1>
          {scenes.slice(1).map((s) => (
            <p
              key={s.line}
              data-line
              className="invisible col-start-1 row-start-1 max-w-[16ch] self-end font-display text-[clamp(2.3rem,6vw,5.5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] [text-shadow:0_2px_40px_rgb(0_0_0/0.35)]"
            >
              {s.line}
            </p>
          ))}
        </div>
      </div>

      {/* Film chrome: counter, progress and cue */}
      <div className="container-site absolute inset-x-0 bottom-0 flex items-center gap-5 pb-8 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-paper/75">
        <span>
          <span data-count>01</span> / {String(scenes.length).padStart(2, "0")}
        </span>
        <span className="relative h-px flex-1 bg-paper/20" aria-hidden="true">
          <span data-progress className="absolute inset-0 origin-left scale-x-0 bg-lime" />
        </span>
        <span data-cue className="flex items-center gap-3">
          Scroll to explore
          <span className="relative block h-8 w-px overflow-hidden bg-paper/20" aria-hidden="true">
            <span className="absolute inset-0 animate-scroll-cue bg-lime" />
          </span>
        </span>
      </div>
    </section>
  );
}
