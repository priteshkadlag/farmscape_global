"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { MARK_PATHS } from "@/components/layout/Logo";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Runs before hydration so the intro covers the very first paint of a full
// page load. Skipped only for reduced motion.
const decide = `try{var d=document.documentElement;d.dataset.intro=matchMedia("(prefers-reduced-motion: reduce)").matches?"skip":"play";delete d.dataset.introState}catch(e){document.documentElement.dataset.intro="skip"}`;

// Critical rules ship inline with the markup so they apply on the first paint.
// The failsafe hides the intro if JS never runs; the page stays usable.
const styles = `
.intro{display:none}
html[data-intro="play"]:not([data-intro-state="done"]) .intro{position:fixed;inset:0;z-index:100;display:block;animation:intro-failsafe 0s linear 12s forwards}
html[data-intro="play"]:not([data-intro-state]){overflow:hidden}
@keyframes intro-failsafe{to{visibility:hidden}}
`;

const WORDMARK = "Formscape Global";
const TAGLINE = "Rethinking Structural Engineering";
const MAX_WAIT_MS = 3500;

/**
 * Opening animation. On slate, the new mark is drawn as a line and filled,
 * the lime member slides home along its own axis, a rule rises, the wordmark
 * and brand line set themselves, and the lime underline is drawn. Then a lime
 * curtain sweeps up and both panels lift away to reveal the opening film,
 * whose title rises in on "intro:done".
 */
export function HomeIntro() {
  const root = useRef<HTMLDivElement>(null);

  // Plays every time the home page opens. On a client-side navigation the
  // pre-hydration script does not run, so arm the intro here, before paint.
  useLayoutEffect(() => {
    const doc = document.documentElement;
    if (doc.dataset.intro === "play" && !doc.dataset.introState) return;
    if (prefersReducedMotion()) return;
    doc.dataset.intro = "play";
    delete doc.dataset.introState;
  }, []);

  useEffect(() => {
    const doc = document.documentElement;
    const el = root.current;
    const release = () => {
      doc.dataset.intro = "skip";
      doc.dataset.introState = "done";
    };
    if (doc.dataset.intro !== "play" || !el) {
      release();
      return;
    }

    let cancelled = false;
    let kill = () => {};

    import("gsap")
      .then(({ gsap }) => {
        if (cancelled) return;
        const q = gsap.utils.selector(el);
        const loaded = new Promise<void>((resolve) => {
          if (document.readyState === "complete") return resolve();
          window.addEventListener("load", () => resolve(), { once: true });
          window.setTimeout(resolve, MAX_WAIT_MS);
        });

        const finish = () => {
          doc.dataset.introState = "reveal";
          window.dispatchEvent(new Event("intro:done"));
        };

        // The mark is built alone in the centre of the screen, then glides
        // into its place in the lockup as the wordmark arrives.
        const lockup = q("[data-lockup]")[0].getBoundingClientRect();
        const mark = q("[data-mark]")[0].getBoundingClientRect();
        const centreOffset = lockup.left + lockup.width / 2 - (mark.left + mark.width / 2);

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl
          .set(q("[data-mark]"), { x: centreOffset }, 0)
          .to(q("[data-mark]"), { x: 0, duration: 0.9, ease: "power3.inOut" }, 1.25)
          // Grid and frame lines set out.
          .from(q("[data-grid]"), { opacity: 0, duration: 1.2, ease: "power1.out" }, 0)
          .fromTo(q("[data-outline]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, ease: "power2.inOut" }, 0.15)
          // The frame fills in ivory.
          .fromTo(q("[data-frame]"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 0.95)
          .to(q("[data-outline]"), { opacity: 0, duration: 0.4 }, 1.15)
          // The lime member slides home along the isometric axis and seats.
          .fromTo(q("[data-member]"), { x: 70, y: -35, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.8 }, 1.05)
          // A pulse ring leaves the member's outline as it seats. immediateRender: false
          // keeps it hidden until then (fromTo would otherwise draw its start state at once).
          .fromTo(q("[data-seat]"), { opacity: 0.9, scale: 1 }, { opacity: 0, scale: 1.35, duration: 0.7, ease: "power2.out", transformOrigin: "50% 50%", immediateRender: false }, 1.6)
          // Rule, wordmark, brand line, underline.
          .fromTo(q("[data-rule]"), { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: "power3.inOut" }, 1.85)
          .from(q("[data-char]"), { yPercent: 110, duration: 0.9, stagger: 0.025 }, 1.95)
          .fromTo(q("[data-tagline]"), { opacity: 0, letterSpacing: "0.6em" }, { opacity: 1, letterSpacing: "0.28em", duration: 1.1, ease: "power3.out" }, 2.4)
          .fromTo(q("[data-underline]"), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power3.inOut" }, 2.7)
          .addLabel("built", 3.4)
          // Hold until the page has loaded (or MAX_WAIT_MS), then exit.
          .add(() => {
            tl.pause();
            void loaded.then(() => {
              if (!cancelled) tl.play();
            });
          }, "built")
          .to(q("[data-lockup]"), { scale: 0.96, opacity: 0, duration: 0.5, ease: "power2.in" }, "built+=0.05")
          .fromTo(q("[data-curtain]"), { yPercent: 100, visibility: "visible" }, { yPercent: 0, duration: 0.7, ease: "expo.inOut" }, "built+=0.2")
          .set(q("[data-stage]"), { visibility: "hidden" })
          .to(q("[data-curtain]"), { yPercent: -100, duration: 0.8, ease: "expo.inOut" })
          .add(finish, "<0.15")
          .add(() => void (doc.dataset.introState = "done"), "+=0.9");

        kill = () => tl.kill();
      })
      .catch(release);

    return () => {
      cancelled = true;
      kill();
      // Dev StrictMode remounts reuse this node; a real unmount (leaving the
      // page mid-intro) must release the page.
      window.setTimeout(() => {
        if (!el.isConnected) release();
      }, 0);
    };
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <script type={typeof window === "undefined" ? "text/javascript" : "text/plain"} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: decide }} />
      <div ref={root} className="intro" aria-hidden="true">
        <div data-stage className="absolute inset-0 overflow-hidden bg-ink text-paper">
          <div data-grid className="bg-blueprint-dark absolute inset-0" />

          <div className="absolute inset-0 grid place-items-center px-6">
            <div data-lockup className="flex items-center gap-[clamp(0.9rem,2.4vw,2rem)]">
              <svg data-mark viewBox="-20 -20 294 366" className="h-[clamp(4.5rem,13vw,9rem)] w-auto shrink-0 overflow-visible">
                <path data-outline d={MARK_PATHS.frame} pathLength={1} fill="none" stroke="var(--color-lime)" strokeWidth="2" strokeDasharray="1" strokeDashoffset="1" />
                <path data-frame d={MARK_PATHS.frame} fill="var(--color-paper)" opacity="0" />
                <path data-seat d={MARK_PATHS.lime} fill="none" stroke="var(--color-lime)" strokeWidth="2" opacity="0" />
                <path data-member d={MARK_PATHS.lime} fill="var(--color-lime)" opacity="0" />
              </svg>

              <span data-rule className="block h-[clamp(4rem,11vw,8rem)] w-px origin-bottom scale-y-0 bg-paper/40" />

              <div className="flex flex-col">
                <p className="flex overflow-hidden pb-[0.12em] font-display text-[clamp(1.5rem,5.2vw,4.25rem)] font-bold leading-none tracking-[-0.02em]">
                  {Array.from(WORDMARK).map((c, i) => (
                    <span key={i} data-char className="inline-block whitespace-pre">
                      {c}
                    </span>
                  ))}
                </p>
                <p data-tagline className="mt-[0.9em] whitespace-nowrap text-[clamp(0.5rem,1.25vw,0.95rem)] font-medium uppercase tracking-[0.28em] text-paper/80 opacity-0">
                  {TAGLINE}
                </p>
                <span data-underline className="mt-[clamp(0.6rem,1.4vw,1.1rem)] block h-[2px] w-[38%] origin-left scale-x-0 bg-lime" />
              </div>
            </div>
          </div>
        </div>
        <div data-curtain className="invisible absolute inset-0 bg-lime" />
      </div>
    </>
  );
}
