import { useRef } from "react";
import { useSectionReveal } from "@/lib/useSectionReveal";
import { Keyword } from "@/components/Keyword";

export default function About() {
  const dossier = [
    {
      label: "Core Skills",
      value: "System design, database design, API security",
      detail: "Transactions, role-based access, Row Level Security, JWT",
    },
    {
      label: "Education",
      value: "Universitas Kristen Satya Wacana (UKSW)",
      detail: "Bachelor of Computer Science / Informatics Engineering",
    },
    {
      label: "Current Role",
      value: "Junior Software Engineer",
      detail: "PT Sahabat Unggul International",
    },
  ];

  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section id="about" ref={sectionRef} className="vellum-section">
      <div className="grid grid-cols-1 @3xl:grid-cols-12 gap-12 @3xl:gap-16 items-start">
        {/* Left Column: Thesis & Background (7 cols) */}
        <div className="@3xl:col-span-7">
          <span data-blur-block className="section-label">ABOUT · ENGINEERING PHILOSOPHY</span>
          <h2 className="section-title">
            Engineering for <em>reliability, security and growth</em>.
          </h2>

          <div
            className="space-y-6 prose font-sans text-base leading-[1.65]"
            style={{ color: "var(--c-fg-2)" }}
          >
            <p data-blur>
              I’m a Junior Software Engineer at PT Sahabat Unggul International,
              maintaining the factory’s{" "}
              <Keyword>internal web and desktop apps</Keyword> and their
              databases. I studied Informatics Engineering at Universitas Kristen
              Satya Wacana and bring <Keyword>2+ years</Keyword> of experience
              shipping production business software.
            </p>
            <p data-blur>
              At Dana Pensiun Sekolah Kristen, I replaced a legacy DOS finance
              tool with an <Keyword>audited web system</Keyword>—covering the{" "}
              <Keyword>general ledger</Keyword>, journal processing, bank
              reconciliation, and <Keyword>reporting with role-based access</Keyword>.
            </p>
            <p data-blur>
              I engineer for <Keyword>correctness first</Keyword>, then scale:
              clear relational schemas, transactions with{" "}
              <Keyword>row-level locking</Keyword> where balances cannot drift,
              caching and rate limiting under load, and{" "}
              <Keyword>server-enforced access control</Keyword> down to the
              database.
            </p>
          </div>
        </div>

        {/* Right Column: Numbered Dossier (5 cols) */}
        <div className="@3xl:col-span-5 flex flex-col gap-5">
          <div className="bg-[var(--c-bg-deep)] border border-[var(--c-border)] p-6 sm:p-8">
            <div
              data-blur-block
              className="font-mono text-xs uppercase tracking-widest pb-4 mb-6 border-b border-[var(--c-border)] flex items-center justify-between"
              style={{ color: "var(--c-emphasis)" }}
            >
              <span>Dossier Overview</span>            </div>

            <div className="divide-y divide-[var(--c-border)]">
              {dossier.map((item) => (
                <div data-blur-block key={item.label} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="font-mono text-[13px] uppercase tracking-wider"
                      style={{ color: "var(--c-accent)" }}
                    >
                      {item.label}
                    </span>
                  </div>
                  <div
                    className="font-sans text-sm sm:text-base font-medium mb-0.5"
                    style={{ color: "var(--c-fg)" }}
                  >
                    {item.label === "Core Skills" ? (
                      <Keyword>{item.value}</Keyword>
                    ) : (
                      item.value
                    )}
                  </div>
                  <div
                    className="font-sans text-xs leading-relaxed"
                    style={{ color: "var(--c-fg-2)" }}
                  >
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
