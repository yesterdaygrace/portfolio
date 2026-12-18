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

      {/* Two columns only when the content column is wide enough for the tiles */}
      <div className="grid grid-cols-1 @3xl:grid-cols-2 gap-8 @3xl:gap-12 border-t border-[var(--c-border)] pt-8">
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

            {/* Five icon tiles per category */}
            <ul className="grid grid-cols-3 min-[360px]:grid-cols-5 gap-1 sm:gap-3 font-sans border-t border-[var(--c-border)] pt-4">
              {cat.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex flex-col items-center gap-2 min-w-0 group"
                >
                  <span
                    className="w-full max-w-16 aspect-square flex items-center justify-center border border-[var(--c-border)] bg-[var(--c-bg-mid)] group-hover:border-[var(--c-accent)] transition-colors duration-150"
                    aria-hidden="true"
                  >
                    <SkillLogo name={skill.name} size={32} color="#F7F1E2" />
                  </span>
                  <span
                    style={{ color: "var(--c-fg)" }}
                    className="font-medium text-[11px] sm:text-xs tracking-tight leading-snug text-center break-words max-w-full group-hover:text-[var(--c-emphasis)] transition-colors duration-150"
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
