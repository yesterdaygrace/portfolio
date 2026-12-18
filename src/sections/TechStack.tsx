import { useRef } from "react";
import { useSectionReveal } from "@/lib/useSectionReveal";
import { skillCategories } from "@/data/skills";
import { SkillLogo, CategoryStackIcon } from "@/components/StackIcon";

export default function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section id="stack" ref={sectionRef} className="vellum-section">
      {/* ── Section Header (Normalized Rhythm) ────────────────────────────── */}
      <header className="section-header">
        <span className="section-label">CAPABILITIES &amp; PRODUCTION STACK</span>
        <h2 className="section-title">
          The tools I <em>use</em>.
        </h2>
        <p className="section-description">
          The languages, frameworks and tools from my work and projects.
        </p>
      </header>

      {/* 2x2 Ledger Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 @3xl:gap-12 border-t border-[var(--c-border)] pt-8">
        {skillCategories.map((cat) => (
          <div
            key={cat.id}
            className="flex flex-col border-b border-[var(--c-border)] pb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <span
                className="w-8 h-8 border border-[var(--c-border)] bg-[var(--c-bg-mid)] flex items-center justify-center flex-shrink-0 text-[#F7F1E2]"
                style={{ color: "#F7F1E2" }}
                aria-hidden="true"
              >
                <CategoryStackIcon id={cat.id} size={17} color="#F7F1E2" />
              </span>
              <h3
                className="font-sans text-xl sm:text-2xl font-semibold tracking-tight"
                style={{ color: "var(--c-fg)" }}
              >
                {cat.name}
              </h3>
            </div>

            <p
              className="font-sans text-sm leading-relaxed mb-6"
              style={{ color: "var(--c-fg-2)" }}
            >
              {cat.description}
            </p>

            {/* Skills as a wrapping row */}
            <ul className="flex flex-wrap gap-x-5 gap-y-3 font-sans text-sm border-t border-[var(--c-border)] pt-4">
              {cat.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center gap-2 group"
                >
                  <span
                    className="w-5 h-5 flex-shrink-0 flex items-center justify-center text-[#F7F1E2]"
                    style={{ color: "#F7F1E2" }}
                    aria-hidden="true"
                  >
                    <SkillLogo name={skill.name} size={16} color="#F7F1E2" />
                  </span>
                  <span
                    style={{ color: "var(--c-fg)" }}
                    className="font-medium text-sm leading-snug group-hover:text-[var(--c-emphasis)] transition-colors duration-150"
                  >
                    {skill.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
