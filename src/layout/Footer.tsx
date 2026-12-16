import { profile } from "@/data/profile";
import { SOCIAL_LINKS } from "@/layout/Navbar";

export default function Footer() {
  return (
    <footer className="no-print fixed bottom-0 inset-x-0 z-30 h-11 border-t border-[var(--c-border)] bg-[var(--c-bg-deep)]">
      <div className="h-full flex items-center justify-between gap-4 px-4 lg:px-9">
        <span className="font-mono text-xs uppercase tracking-wider text-[var(--c-fg-3)] truncate">
          © {new Date().getFullYear()} {profile.name}
        </span>
        <div className="flex items-center">
          {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="flex items-center justify-center w-9 h-9 text-[var(--c-accent)] hover:text-[var(--c-fg)] transition-colors"
            >
              <Icon size={14} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
