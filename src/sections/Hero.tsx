import { useEffect, useRef } from "react";
import { AccentRule } from "@/components/vellum/VellumComponents";
import { gsap } from "@/lib/motion";
import { splitWords } from "@/lib/splitWords";

export default function Hero() {
  const facts = [
    { label: "Discipline", value: "Full-Stack & Backend Systems" },
    { label: "Specialization", value: "Legacy Modernization" },
    { label: "Location", value: "Semarang, Central Java" },
    { label: "Availability", value: "Open to Opportunities" },
  ];

  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out", clearProps: "all" },
        });
        tl.from(
          "[data-hero-header], [data-hero-kicker], [data-hero-lead], [data-hero-rule], [data-hero-facts], [data-hero-actions]",
          {
            autoAlpha: 0,
            y: 28,
            duration: 0.9,
            stagger: 0.12,
            delay: 0.15,
          },
        );

        // Headline: words rise in one by one, un-blurring as they land.
        const title = heroRef.current?.querySelector<HTMLElement>("[data-hero-title]");
        let restoreTitle: (() => void) | undefined;
        if (title) {
          const { words, restore } = splitWords(title);
          restoreTitle = restore;
          gsap.from(words, {
            y: 60,
            opacity: 0,
            filter: "blur(10px)",
            rotate: 4,
            transformOrigin: "0% 100%",
            duration: 0.9,
            stagger: 0.1,
            delay: 0.1,
            ease: "expo.out",
            clearProps: "transform,opacity,filter",
          });
        }
        return () => restoreTitle?.();
      }, heroRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="vellum-section flex flex-col min-h-dvh print:min-h-0 pt-28 sm:pt-36 pb-20"
    >
      {/* Top chapter identifier */}
      <header
        data-hero-header
        className="flex items-baseline justify-between border-b pb-3 mb-12 sm:mb-16"
        style={{ borderColor: "var(--c-border)" }}
      >
        <span
          className="font-mono text-xs uppercase tracking-widest font-medium"
          style={{ color: "var(--c-accent)" }}
        >
          Curriculum Vitae · Software Engineer
        </span>
      </header>

      {/* Main Cover Body */}
      <div className="flex flex-col items-start">
        {/* Name & Credentials */}
        <div className="flex flex-col items-start">
          <h1
            data-hero-title
            className="hero-title not-italic"
            style={{ color: "var(--c-fg)" }}
          >
            Kevin Van Diesel Chansa.
          </h1>

          <p
            data-hero-lead
            className="hero-description"
          >
            Building <em>practical software</em> that replaces legacy
            workarounds. I single-handedly replaced a decade-old DOS ledger
            for a pension fund and shipped it to production.
          </p>

          <div data-hero-rule>
            <AccentRule />
          </div>

          {/* Fact bar */}
          <div
            data-hero-facts
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full py-5 mb-8 border-y border-[var(--c-border)]"
          >
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col">
                <span
                  className="font-mono text-[13px] uppercase tracking-wider mb-1"
                  style={{ color: "var(--c-accent)" }}
                >
                  {f.label}
                </span>
                <span
                  className="font-sans text-xs sm:text-sm font-medium"
                  style={{ color: "var(--c-fg)" }}
                >
                  {f.value}
                </span>
              </div>
            ))}
          </div>

          {/* Direct actions */}
          <div data-hero-actions className="flex flex-wrap gap-4 items-center">
            <a href="#/projects" className="vellum-btn-solid">
              View Projects
            </a>
            <a
              href={`${import.meta.env.BASE_URL}cv-kevin-chansa.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="vellum-btn-accent"
            >
              Download CV (PDF)
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
