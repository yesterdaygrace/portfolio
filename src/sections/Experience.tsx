import { useRef } from "react";
import { useSectionReveal } from "@/lib/useSectionReveal";
import { experiences } from "@/data/experience";

// Data marks emphasis as **text**; render it instead of stripping it.
function renderBold(text: string) {
  return text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-[var(--c-fg)]">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section id="experience" ref={sectionRef} className="vellum-section">
      {/* ── Section Header (Normalized Rhythm) ────────────────────────────── */}
      <header className="section-header">
        <span className="section-label">CHRONOLOGICAL RECORD · 2024 — 2025</span>
        <h2 className="section-title">
          Production engineering with <em>documented impact</em>.
        </h2>
        <p className="section-description">
          Documented history of architectural delivery, contract
          responsibilities, and verified operational milestones.
        </p>
      </header>

      <div className="space-y-16">
        {experiences.map((exp, idx) => (
          <article
            key={exp.id}
            className="border-t border-[var(--c-border)] pt-8 first:border-t-0 first:pt-0"
          >
            {/* Header: Entry Index + Period + Role */}
            <div className="grid grid-cols-1 @3xl:grid-cols-12 gap-6 @3xl:gap-12 items-baseline mb-6">
              <div className="@3xl:col-span-3">
                <span
                  className="font-mono text-xs uppercase tracking-widest block mb-1 font-semibold"
                  style={{ color: "var(--c-emphasis)" }}
                >
                  ENTRY 0{idx + 1}
                </span>
                <span
                  className="font-mono text-xs block"
                  style={{ color: "var(--c-accent)" }}
                >
                  {exp.period.replace(/\s*–\s*/, " — ")}
                </span>
                <span
                  className="font-mono text-[13px] block mt-1"
                  style={{ color: "var(--c-fg-2)" }}
                >
                  {exp.company} · {exp.location}
                </span>
              </div>

              <div className="@3xl:col-span-9">
                <h3
                  data-blur
                  className="text-2xl sm:text-[34px] font-semibold not-italic leading-[1.10] tracking-tight mb-3"
                  style={{ color: "var(--c-fg)" }}
                >
                  {exp.role}
                </h3>
                <div
                  className="font-mono text-xs tracking-wider flex items-center gap-3 flex-wrap"
                  style={{ color: "var(--c-fg-2)" }}
                >
                  <span>ROLE TYPE: {exp.type.toUpperCase()}</span>
                </div>
              </div>
            </div>

            {/* Metrics if present */}
            {exp.metrics && exp.metrics.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6 py-5 border-y border-[var(--c-border)] bg-[var(--c-bg-deep)] px-6">
                {exp.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col">
                    <span
                      className="font-display not-italic font-semibold text-2xl sm:text-3xl mb-1 tracking-tight"
                      style={{ color: "var(--c-emphasis)" }}
                    >
                      {m.value.replace(/–/g, " – ")}
                    </span>
                    <span
                      className="font-mono text-[13px] uppercase tracking-wider"
                      style={{ color: "var(--c-accent)" }}
                    >
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Content List: Key highlights & description */}
            <div className="grid grid-cols-1 @3xl:grid-cols-12 gap-6 @3xl:gap-12 mt-6">
              <div className="@3xl:col-span-3">
                <span
                  className="font-mono text-[13px] uppercase tracking-widest block"
                  style={{ color: "var(--c-accent)" }}
                >
                  Key Contributions
                </span>
              </div>

              <div className="@3xl:col-span-9">
                {(() => {
                  const highlights = exp.highlights ?? [];
                  return (
                    <div className="space-y-6 mb-6">
                      {highlights.length > 0 && (
                        <div>
                          <span className="font-mono text-[13px] uppercase tracking-wider text-[var(--c-emphasis)] block mb-3 font-semibold">
                            Key System Deliverables:
                          </span>
                          <ul className="space-y-3">
                            {highlights.map((h, i) => (
                              <li
                                data-blur-block
                                key={i}
                                className="flex items-start gap-3 font-sans text-sm sm:text-base leading-relaxed text-[var(--c-fg)]"
                              >
                                <span className="font-mono text-xs flex-shrink-0 mt-1 text-[var(--c-accent)] font-medium">
                                  0{i + 1}.
                                </span>
                                <span>{renderBold(h)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {exp.description.length > 0 && (
                        <div className="pt-4 border-t border-[var(--c-border)]">
                          <span className="font-mono text-[13px] uppercase tracking-wider text-[var(--c-accent)] block mb-3 font-medium">
                            Infrastructure &amp; Operational Scope:
                          </span>
                          <ul className="space-y-2.5">
                            {exp.description.map((d, i) => (
                              <li
                                data-blur-block
                                key={i}
                                className="flex items-start gap-3 font-sans text-xs sm:text-sm leading-relaxed text-[var(--c-fg-2)]"
                              >
                                <span className="font-mono text-xs flex-shrink-0 mt-0.5 text-[var(--c-accent)]">
                                  —
                                </span>
                                <span>{renderBold(d)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* Tech stack items as Vellum mono tags */}
                <div className="pt-4 border-t border-[var(--c-border)] flex items-center gap-2 flex-wrap">
                  <span
                    className="font-mono text-[13px] uppercase tracking-wider mr-2"
                    style={{ color: "var(--c-accent)" }}
                  >
                    Tech Applied:
                  </span>
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-2 py-0.5 border border-[var(--c-border)]"
                      style={{ color: "var(--c-fg-2)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
