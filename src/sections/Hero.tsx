import { useLayoutEffect, useRef } from "react";
import { Portrait } from "@/layout/ProfileSidebar";
import { AccentRule } from "@/components/vellum/VellumComponents";
import { Keyword } from "@/components/Keyword";
import { gsap } from "@/lib/motion";
import { revealTitle } from "@/lib/useSectionReveal";

export default function Hero() {
  const facts = [
    { label: "Discipline", value: "Full-Stack & Backend Systems" },
    { label: "Specialization", value: "Legacy Modernization" },
    { label: "Location", value: "Semarang, Central Java" },
    { label: "Availability", value: "Open to Opportunities" },
  ];

  const heroRef = useRef<HTMLElement>(null);

  // Layout effect: the hidden start state must be set before the first paint, or the hero blinks.
  useLayoutEffect(() => {
    if (!heroRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out", clearProps: "all" },
        });
        tl.from(
          "[data-hero-header], [data-hero-kicker], [data-hero-rule], [data-hero-facts], [data-hero-actions]",
          {
            autoAlpha: 0,
            y: 28,
            duration: 0.9,
            stagger: 0.12,
            delay: 0.15,
          },
        );

        const title = heroRef.current?.querySelector<HTMLElement>("[data-hero-title]");
        return title ? revealTitle(title) : undefined;
      }, heroRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="vellum-section flex flex-col justify-center min-h-dvh print:min-h-0 pt-28 sm:pt-36 pb-20"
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
          Software Engineer · Backend & System Design
        </span>
      </header>

      {/* Main Cover Body */}
      <div className="flex flex-col items-start">
        {/* Name & Credentials */}
        <div className="flex flex-col items-start">
          <Portrait className="lg:hidden mb-8" />

          <h1
            data-hero-title
            className="hero-title not-italic"
            style={{ color: "var(--c-fg)" }}
          >
            Kevin Van Diesel Chansa.
          </h1>

          {/* No fade-in: this paragraph is the LCP element, and hiding it delays LCP by seconds. */}
          <p className="hero-description">
            I’m a software developer focused on{" "}
            <Keyword>reliable business systems</Keyword>—from replacing{" "}
            <Keyword>legacy accounting software</Keyword> to maintaining the
            applications teams depend on every day.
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
