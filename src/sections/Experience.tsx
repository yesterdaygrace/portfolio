import { useRef } from "react";
import { useSectionReveal } from "@/lib/useSectionReveal";
import { experiences } from "@/data/experience";

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section id="experience" ref={sectionRef} className="vellum-section">
      {/* ── Section Header (Normalized Rhythm) ────────────────────────────── */}
      <header className="section-header">
        <span className="section-label">EXPERIENCE · 2024 TO PRESENT</span>
        <h2 className="section-title">
          Where I&rsquo;ve <em>worked</em>.
        </h2>
      </header>

      <div className="space-y-12">
        {experiences.map((exp) => (
          <article
            key={exp.id}
            className="grid grid-cols-1 @3xl:grid-cols-12 gap-3 @3xl:gap-12 border-t border-[var(--c-border)] pt-8 first:border-t-0 first:pt-0"
          >
            <span
              className="@3xl:col-span-3 font-mono text-xs @3xl:pt-2"
              style={{ color: "var(--c-accent)" }}
            >
              {exp.period.replace(/\s*–\s*/, " to ")}
            </span>

            <div className="@3xl:col-span-9">
              <h3
                data-blur
                className="text-2xl sm:text-[34px] font-semibold not-italic leading-[1.10] tracking-tight mb-2"
                style={{ color: "var(--c-fg)" }}
              >
                {exp.role}
              </h3>
              <p
                className="font-mono text-[13px] mb-4"
                style={{ color: "var(--c-fg-2)" }}
              >
                {exp.company} · {exp.location} · {exp.type}
              </p>

              <p
                data-blur-block
                className="font-sans text-sm sm:text-base leading-relaxed text-[var(--c-fg)] mb-3"
              >
                {exp.summary}
              </p>
              <ul className="list-disc pl-5 space-y-2 marker:text-[var(--c-accent)]">
                {exp.description.map((d) => (
                  <li
                    data-blur-block
                    key={d}
                    className="font-sans text-sm sm:text-base leading-relaxed text-[var(--c-fg-2)]"
                  >
                    {d}
                  </li>
                ))}
              </ul>

              <ul aria-label="Tech used" className="mt-5 flex items-center gap-2 flex-wrap">
                {exp.tech.map((t) => (
                  <li
                    key={t}
                    className="font-mono text-xs px-2 py-0.5 border border-[var(--c-border)]"
                    style={{ color: "var(--c-fg-2)" }}
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
