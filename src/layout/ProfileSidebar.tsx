import { profile } from "@/data/profile";
import { SOCIAL_LINKS } from "@/layout/Navbar";

const base = import.meta.env.BASE_URL;

export default function ProfileSidebar({ home }: { home: boolean }) {
  // 189px = where the name starts on the cover, just under the "Curriculum Vitae" rule (96 padding + 29 header + 64 gap).
  const offset = home ? "lg:mt-[189px]" : "lg:mt-24";
  return (
    <aside
      aria-label="Profile and social links"
      className={`animate-in fade-in slide-in-from-right-8 duration-700 motion-reduce:animate-none order-first lg:order-none w-full max-w-[280px] mx-auto pt-24 lg:pt-0 ${offset} lg:self-start lg:mb-[92px] lg:sticky lg:top-20 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto`}
    >
      <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border border-[var(--c-border)]">
        <picture>
          <source type="image/webp" srcSet={`${base}portrait-320w.webp 320w, ${base}portrait-640w.webp 640w`} sizes="216px" />
          <img
            src={`${base}portrait-640w.jpeg`}
            alt={`Portrait of ${profile.name}`}
            width={192}
            height={192}
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </picture>
      </div>

      <p className="mt-6 mb-2 font-sans text-sm font-semibold">Reach me</p>
      <ul className="font-sans text-sm divide-y divide-[var(--c-border)] border-b border-[var(--c-border)]">
        {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex items-center gap-2 min-h-11 text-[var(--c-fg-2)] hover:text-[var(--c-emphasis)] transition-colors"
            >
              <Icon size={14} />
              <span>{label}</span>
              <span className="ml-auto font-mono text-xs uppercase tracking-widest text-[var(--c-accent)]">Open</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
