import { useRef } from "react";
import { useSectionReveal } from "@/lib/useSectionReveal";
import { profile, socialLinks } from "@/data/profile";
import { AccentRule } from "@/components/vellum/VellumComponents";
import { Keyword } from "@/components/Keyword";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="vellum-section flex flex-col justify-center items-center text-center min-h-[calc(100dvh-2.75rem)] pt-14! pb-0!"
    >
      <div>
        <header className="section-header max-w-4xl mx-auto flex flex-col items-center">
          <span className="section-label">CONNECT</span>
          <h2 className="section-title">
            Let’s build something <em>durable</em>.
          </h2>

          <p className="section-description">
            Currently{" "}
            <Keyword>{profile.availability.toLowerCase()}</Keyword>—focused on{" "}
            <Keyword>full-stack and backend</Keyword> engineering roles.
          </p>

          <AccentRule />
        </header>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 items-center justify-center">
          <a href={`mailto:${profile.email}`} className="vellum-btn-solid">
            Send an Email
          </a>
          <a
            href={`${import.meta.env.BASE_URL}cv-kevin-chansa.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="vellum-btn-accent"
          >
            Download CV (PDF)
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="vellum-btn"
          >
            LinkedIn Profile ↗
          </a>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="vellum-btn"
          >
            GitHub Profile ↗
          </a>
        </div>
      </div>

    </section>
  );
}
