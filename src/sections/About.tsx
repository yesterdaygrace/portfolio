import { useRef } from "react";
import { profile } from "@/data/profile";
import { useSectionReveal } from "@/lib/useSectionReveal";

export default function About() {
  const dossier = [
    {
      label: "Professional Focus",
      value: "Full-Stack & Backend Systems",
      detail:
        "Backend architecture, transactional databases, and resilient APIs",
    },
    {
      label: "Academic Foundation",
      value: "Universitas Kristen Satya Wacana (UKSW)",
      detail: "Bachelor of Computer Science / Informatics Engineering",
    },
    {
      label: "Primary Practice",
      value: "Financial Systems & Ledger Platforms",
      detail: "General Ledger, multi-module reconciliation & audit integrity",
    },
    {
      label: "Operating Base",
      value: profile.location,
      detail:
        "Open to full-time roles, remote or hybrid",
    },
    {
      label: "Availability",
      value: profile.availability,
      detail: "Currently at PT Sahabat Unggul International",
    },
  ];

  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section id="about" ref={sectionRef} className="vellum-section">
      <div className="grid grid-cols-1 @3xl:grid-cols-12 gap-12 @3xl:gap-16 items-start mb-16">
        {/* Left Column: Thesis & Background (7 cols) */}
        <div className="@3xl:col-span-7">
          <span data-blur-block className="section-label">ABOUT · ENGINEERING PHILOSOPHY</span>
          <h2 className="section-title">
            I build software meant to <em>last</em>.
          </h2>

          <div
            className="space-y-6 prose font-sans text-base leading-[1.65]"
            style={{ color: "var(--c-fg-2)" }}
          >
            <p data-blur>
              I am an Informatics Engineering graduate from Universitas Kristen
              Satya Wacana with 2+ years of shipping and maintaining
              business software. I now work at PT Sahabat Unggul International.
            </p>
            <p data-blur>
              My primary field work centers on replacing brittle legacy
              workflows with auditable software systems. At Dana Pensiun Sekolah
              Kristen, that system covers general ledger, journal processing,
              bank reconciliation and executive reporting for multiple users.
            </p>
            <p data-blur>
              Whether structuring PostgreSQL and MySQL schemas for complex audit
              trails, configuring Nginx reverse proxies with SSL/TLS on Debian,
              or architecting recruiting CRMs with Laravel and Vue 3, my focus
              is predictable reliability and maintainable simplicity.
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
                    {item.value}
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
