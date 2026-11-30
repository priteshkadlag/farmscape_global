"use client";

import Image from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { useScrollScene } from "@/lib/scroll-scene";

type Principle = { title: string; text: string; image: { src: string; alt: string } };

/**
 * Scene 3 — three principles. On large screens the photograph holds still on
 * the left and changes, with an iris wipe, as each principle reaches the
 * middle of the screen. On small screens each principle carries its own image.
 */
export function Principles({ title, items }: { title: string; items: Principle[] }) {
  const root = useRef<HTMLElement>(null);

  useScrollScene(root, ({ gsap, ScrollTrigger }, el) => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const q = gsap.utils.selector(el);
      const frames = q("[data-frame]");
      const blocks = q("[data-block]");
      const marks = q("[data-mark]");
      gsap.set(frames.slice(1), { clipPath: "circle(0% at 50% 50%)" });

      blocks.forEach((block, i) => {
        ScrollTrigger.create({
          trigger: block,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (st) => {
            gsap.to(marks[i], { scaleX: st.isActive ? 1 : 0, duration: 0.6, ease: "expo.out" });
            gsap.to(block, { opacity: st.isActive ? 1 : 0.28, duration: 0.5 });
          },
        });
        if (i === 0) return;
        gsap.to(frames[i], {
          clipPath: "circle(75% at 50% 50%)",
          ease: "power2.inOut",
          scrollTrigger: { trigger: block, start: "top 85%", end: "top 45%", scrub: true },
        });
      });
      gsap.set(blocks, { opacity: 0.28 });

      // Slow drift inside the frame.
      q("[data-frame] img").forEach((img) =>
        gsap.fromTo(img, { yPercent: -6, scale: 1.12 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }),
      );
    });
    return () => mm.revert();
  });

  return (
    <section ref={root} className="relative bg-white py-28 sm:py-36" aria-labelledby="principles-title">
      <div className="container-site">
        <h2 id="principles-title" className="max-w-[16ch] font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
          {title}
        </h2>

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          {/* Sticky photograph (large screens) */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-[calc(var(--header-h)+2rem)] aspect-[4/5] max-h-[calc(100svh-var(--header-h)-4rem)] w-full overflow-hidden bg-concrete-100">
              {items.map((p, i) => (
                <div key={p.title} data-frame className="absolute inset-0 overflow-hidden" style={{ zIndex: i }}>
                  <Image src={p.image.src} alt={p.image.alt} fill sizes="45vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          <ol className="lg:col-span-5 lg:col-start-8">
            {items.map((p, i) => (
              <li key={p.title} data-block className={cn("flex flex-col justify-center lg:min-h-[80svh]", i > 0 && "mt-16 lg:mt-0")}>
                <div className="relative mb-8 aspect-[4/3] overflow-hidden lg:hidden">
                  <Image src={p.image.src} alt={p.image.alt} fill sizes="100vw" className="object-cover" />
                </div>
                <span className="font-mono text-sm text-steel-500">0{i + 1}</span>
                <span className="relative mt-4 block h-0.5 w-16 bg-ink/10" aria-hidden="true">
                  <span data-mark className="absolute inset-0 origin-left scale-x-0 bg-lime" />
                </span>
                <h3 className="mt-6 font-display text-[clamp(2.4rem,4vw,3.8rem)] font-semibold tracking-[-0.03em]">{p.title}</h3>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-steel-600">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
