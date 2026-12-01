import { useEffect, type RefObject } from "react";
import { gsap, ScrollTrigger } from "./motion";
import { splitWords } from "./splitWords";

/**
 * Attaches a restrained, single-run scroll reveal to an editorial section.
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

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Target elements: either custom selector or standard data-reveal elements
        const targets = el.querySelectorAll(
          options?.itemsSelector || "[data-reveal], header, article, .vellum-section-content",
        );

        if (targets.length > 0) gsap.from(targets, {
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            once: true,
          },
          autoAlpha: 0,
          y: 50,
          duration: 0.6,
          stagger: options?.stagger ?? 0.1,
          ease: "power2.out",
          clearProps: "all",
        });

        // Blur/fade reveal. Elements below the fold are scrubbed to scroll
        // position; elements already on screen at load or refresh (e.g. a
        // restored scroll position inside About) play a timed intro instead,
        // and elements already scrolled past snap to their final state.
        const restores: Array<() => void> = [];
        const cleanups: Array<() => void> = [];
        const reveal = (
          block: HTMLElement,
          parts: gsap.TweenTarget,
          from: gsap.TweenVars,
          to: gsap.TweenVars,
          end: string,
          stagger = 0,
          rotateFrom = 0,
        ) => {
          const tl = gsap.timeline({ paused: true });
          if (rotateFrom) {
            tl.fromTo(
              block,
              { rotate: rotateFrom, transformOrigin: "0% 50%" },
              { rotate: 0, ease: "none", duration: 1 },
              0,
            );
          }
          tl.fromTo(parts, from, { ...to, ease: "none", stagger, duration: 1 }, 0);

          tl.progress(0);

          // Decide the mode only after layout, fonts and the browser's
          // scroll restoration have settled, so a refresh inside a section
          // plays the intro instead of snapping to its finished state.
          let cancelled = false;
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
              ScrollTrigger.create({
                trigger: block,
                start: "top bottom-=8%",
                end,
                scrub: 1,
                animation: tl,
              });
            }
          };
          const settle = () =>
            requestAnimationFrame(() => requestAnimationFrame(decide));
          if (document.readyState === "complete") settle();
          else window.addEventListener("load", settle, { once: true });
          cleanups.push(() => {
            cancelled = true;
            window.removeEventListener("load", settle);
          });
        };

        el.querySelectorAll<HTMLElement>(
          ".section-title, .section-description, [data-blur]",
        ).forEach((block) => {
          const { words, restore } = splitWords(block);
          restores.push(restore);
          const isTitle = block.matches(".section-title, h3");
          reveal(
            block,
            words,
            { opacity: 0.1, filter: "blur(4px)" },
            { opacity: 1, filter: "blur(0px)" },
            isTitle ? "bottom center+=10%" : "bottom center+=25%",
            0.05,
            isTitle ? 3 : 1.5,
          );
        });

        // Block-level variant for elements whose inner layout (flex rows,
        // cards) can't be split into words.
        el.querySelectorAll<HTMLElement>("[data-blur-block]").forEach((block) => {
          reveal(
            block,
            block,
            { opacity: 0.1, filter: "blur(4px)" },
            { opacity: 1, filter: "blur(0px)" },
            "top center+=20%",
          );
        });
        return () => {
          cleanups.forEach((c) => c());
          restores.forEach((r) => r());
        };
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [sectionRef, options?.itemsSelector, options?.stagger]);
}
