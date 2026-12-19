import { useEffect, type RefObject } from "react";
import { gsap, ScrollTrigger } from "./motion";
import { splitWords } from "./splitWords";

/**
 * The one title transition: words sharpen and the line settles, once, as the
 * title enters. Returns a cleanup that puts the original markup back.
 */
export function revealTitle(title: HTMLElement) {
  const { words, restore } = splitWords(title);
  const tl = gsap
    .timeline({ scrollTrigger: { trigger: title, start: "top 88%", once: true } })
    .from(title, { rotate: 3, transformOrigin: "0% 50%", duration: 0.9, ease: "power2.out", clearProps: "transform" }, 0)
    .from(words, { opacity: 0, filter: "blur(4px)", duration: 0.7, stagger: 0.06, ease: "power2.out", clearProps: "opacity,filter" }, 0);
  return () => {
    tl.revert();
    restore();
  };
}

/**
 * Scroll reveals for an editorial section: section titles get revealTitle, all
 * other text a single fade + rise as it enters.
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

    const setup = () => mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const cleanups: Array<() => void> = [];

        const titles = Array.from(el.querySelectorAll<HTMLElement>(".section-title"));
        cleanups.push(...titles.map(revealTitle));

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
        };
      },
    );

    // Sections below the fold set up as they come near, so first load doesn't pay for all of them at once.
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        near.disconnect();
        setup();
      },
      { rootMargin: "0px 0px 50% 0px" },
    );
    if (el.getBoundingClientRect().top < window.innerHeight) setup();
    else near.observe(el);

    return () => {
      near.disconnect();
      mm.revert();
    };
  }, [sectionRef, options?.itemsSelector, options?.stagger]);
}
