import { useEffect, type RefObject } from "react";
import { gsap, ScrollTrigger } from "./motion";
import { splitWords } from "./splitWords";

/**
 * Scroll reveals for an editorial section: section titles get a scroll-linked
 * word blur (desktop), all other text a single fade + rise as it enters.
 * Automatically respects prefers-reduced-motion and cleans up on unmount.
 */
export function useSectionReveal(
  sectionRef: RefObject<HTMLElement | null>,
  options?: {
    triggerSelector?: string;
    itemsSelector?: string;
    stagger?: number;
  },
) {
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 768px)",
      },
      (mmCtx) => {
        const { motion, desktop } = mmCtx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;

        const restores: Array<() => void> = [];
        const cleanups: Array<() => void> = [];

        // Section titles keep the signature scroll-linked word blur on desktop.
        // Elements below the fold are scrubbed to scroll position; elements
        // already on screen at load play a timed intro; elements scrolled past
        // snap to their final state.
        const titles = desktop
          ? Array.from(el.querySelectorAll<HTMLElement>(".section-title"))
          : [];
        titles.forEach((block) => {
          const { words, restore } = splitWords(block);
          restores.push(restore);
          const tl = gsap.timeline({ paused: true });
          tl.fromTo(
            block,
            { rotate: 3, transformOrigin: "0% 50%" },
            { rotate: 0, ease: "none", duration: 1 },
            0,
          );
          tl.fromTo(
            words,
            { opacity: 0.1, filter: "blur(4px)" },
            { opacity: 1, filter: "blur(0px)", ease: "none", stagger: 0.05, duration: 1 },
            0,
          );
          tl.progress(0);

          let cancelled = false;
          let st: ScrollTrigger | undefined;
          const decide = () => {
            if (cancelled) return;
            const r = block.getBoundingClientRect();
            const vh = window.innerHeight;
            if (r.bottom < 0) {
              tl.progress(1);
            } else if (r.top < vh * 0.92) {
              tl.tweenTo(tl.duration(), {
                duration: 1.1,
                delay: 0.1 + (Math.max(0, r.top) / vh) * 0.5,
                ease: "power2.out",
              });
            } else {
              st = ScrollTrigger.create({
                trigger: block,
                start: "top bottom-=8%",
                end: "bottom center+=10%",
                scrub: 1.2,
                animation: tl,
              });
            }
          };
          const settle = () => requestAnimationFrame(() => requestAnimationFrame(decide));
          if (document.readyState === "complete") settle();
          else window.addEventListener("load", settle, { once: true });
          cleanups.push(() => {
            cancelled = true;
            window.removeEventListener("load", settle);
            st?.kill();
            tl.kill();
          });
        });

        // All other text: one play-once fade + rise when it enters, staggered
        // with whatever enters alongside it. Only leaf matches animate, so a
        // card and the paragraph inside it never animate twice.
        const candidates = Array.from(
          el.querySelectorAll<HTMLElement>(
            options?.itemsSelector ||
              "h2, h3, h4, p, li, .section-label, [data-blur], [data-blur-block], a:has(picture), .vellum-btn, .vellum-btn-solid, .vellum-btn-accent",
          ),
        ).filter((n) => !titles.some((t) => t === n || t.contains(n)) && !n.closest("button"));
        const items = candidates.filter((n) => !candidates.some((o) => o !== n && n.contains(o)));

        if (items.length > 0) {
          gsap.set(items, { autoAlpha: 0, y: 24 });
          const batch = ScrollTrigger.batch(items, {
            start: "top 88%",
            once: true,
            onEnter: (batchEls) =>
              gsap.to(batchEls, {
                autoAlpha: 1,
                y: 0,
                duration: 0.8,
                stagger: options?.stagger ?? 0.08,
                ease: "power3.out",
                overwrite: true,
                // Inline transform would otherwise override the buttons' CSS hover lift.
                clearProps: "opacity,visibility,transform",
              }),
          });
          cleanups.push(() => {
            batch.forEach((t) => t.kill());
            gsap.set(items, { clearProps: "opacity,visibility,transform" });
          });
        }

        return () => {
          cleanups.forEach((c) => c());
          restores.forEach((r) => r());
        };
      },
    );

    return () => mm.revert();
  }, [sectionRef, options?.itemsSelector, options?.stagger]);
}
