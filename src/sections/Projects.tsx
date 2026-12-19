import { useRef } from "react";
import { useSectionReveal } from "@/lib/useSectionReveal";

interface FeaturedProject {
  id: string;
  badge: string;
  title: string;
  description: string;
  tech: string[];
  year: string;
  type: string;
  thumbnail?: string;
  thumbnailWebp?: string;
  imgFit?: "cover" | "contain";
  demoUrl?: string;
  githubUrl?: string;
  imgWidth?: number;
  imgHeight?: number;
}

const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "dapense",
    badge: "INSTITUTIONAL PRODUCTION · 2024 - 2025",
    title: "DAPENSE: Pension Fund Financial Information System",
    description:
      "Mission-critical financial accounting system engineered for Dana Pensiun Sekolah Kristen Salatiga. Replaced legacy DOS-based VDOS workflows with an audited double-entry general ledger, period closing, investment cash flow tracking, and automated financial statements complying with OJK regulatory standards.",
    tech: ["Laravel", "PHP 8.3", "MySQL (3NF)", "Tailwind CSS", "Nginx", "Linux"],
    year: "2024 - 2025",
    type: "Enterprise Financial Platform",
    thumbnail: `${import.meta.env.BASE_URL}dapense-dashboard.png`,
    thumbnailWebp: `${import.meta.env.BASE_URL}dapense-dashboard.webp`,
    githubUrl: "https://github.com/yesterdaygrace/DAPENSE",
    imgWidth: 1800,
    imgHeight: 1125,
  },
  {
    id: "inventra",
    badge: "FULL-STACK SYSTEM · 2026",
    title: "Inventra: Multi-Warehouse Inventory Management",
    description:
      "Multi-warehouse inventory platform built with Go 1.24 (Gin, GORM), PostgreSQL 17, and React 19. Features row-locked stock receive/issue/transfer operations, an append-only ledger with window-function running balances, idempotency keys, reservations with lazy expiry, 4-role RBAC, and CSV reports. Adjustments and cycle-count approval workflows exist on the API; dedicated UI screens are planned.",
    tech: ["Go", "Gin", "GORM", "PostgreSQL 17", "React 19", "TypeScript", "TanStack Query", "Docker"],
    year: "2026",
    type: "Full-Stack Inventory Platform",
    thumbnail: `${import.meta.env.BASE_URL}inventra-dashboard.png`,
    thumbnailWebp: `${import.meta.env.BASE_URL}inventra-dashboard.webp`,
    githubUrl: "https://github.com/yesterdaygrace/Inventra",
    imgWidth: 1905,
    imgHeight: 1120,
  },
  {
    id: "sijisiyu",
    badge: "LOCAL-FIRST ENGINE · 2026",
    title: "SijiSiyu: Local-First Threads Archive & Sync Engine",
    description:
      "A high-performance local-first Threads library and synchronization backend built with Nuxt 4, Vue 3.5, Nitro Engine, and SQLite in WAL mode. Features AES-256-GCM encryption for Meta OAuth access tokens at rest, real-time Server-Sent Events, dynamic collections, and an OLED minimalist reading interface.",
    tech: ["Nuxt 4", "Vue.js 3.5", "Nitro", "SQLite (WAL)", "Server-Sent Events", "Tailwind CSS", "Meta API"],
    year: "2026",
    type: "Local-First Social Archive & Engine",
    thumbnail: `${import.meta.env.BASE_URL}sijisiyu-dashboard.png`,
    thumbnailWebp: `${import.meta.env.BASE_URL}sijisiyu-dashboard.webp`,
    githubUrl: "https://github.com/yesterdaygrace/SijiSiyu",
    imgWidth: 1920,
    imgHeight: 1080,
  },
  {
    id: "cinemasystem",
    badge: "BACKEND ASSESSMENT · 2026",
    title: "CinemaSystem: Cinema Schedule API",
    description:
      "A Go REST API with Gin, GORM and PostgreSQL for managing screening schedules, with JWT roles and overlap protection through a btree_gist exclusion constraint. Built for a technical assessment; seat booking is designed, not implemented.",
    tech: ["Go", "Gin", "GORM", "PostgreSQL (btree_gist)", "JWT", "Docker Compose"],
    year: "2026",
    type: "Backend API",
    thumbnail: `${import.meta.env.BASE_URL}cinemasystem-dashboard.png`,
    thumbnailWebp: `${import.meta.env.BASE_URL}cinemasystem-dashboard.webp`,
    githubUrl: "https://github.com/yesterdaygrace/CinemaSystem",
    imgWidth: 1440,
    imgHeight: 900,
  },
  {
    id: "devscout",
    badge: "FEATURED APPLICATION · 2026",
    title: "DevScout: Developer Sourcing & Comparison",
    description:
      "Search GitHub developers, then shortlist, group, annotate, compare and score them. Vue 3 with a Hono proxy for the GitHub API, and Supabase with Row Level Security for each user's data.",
    tech: ["Vue 3", "TypeScript", "Hono", "Supabase", "Tailwind CSS"],
    year: "2026",
    type: "Developer Sourcing Tool",
    thumbnail: `${import.meta.env.BASE_URL}devscout-dashboard.png`,
    thumbnailWebp: `${import.meta.env.BASE_URL}devscout-dashboard.webp`,
    demoUrl: "https://dev-scout-lac.vercel.app",
    githubUrl: "https://github.com/yesterdaygrace/DevScout",
    imgWidth: 1916,
    imgHeight: 1077,
  },
  {
    id: "nodex",
    badge: "FULL-STACK WORKSPACE · 2025 - 2026",
    title: "Nodex: Minimalist Workspace & Note Engine",
    description:
      "A fast, distraction-free markdown note-taking workspace backed by a Go (Gin) REST API, PostgreSQL database, and a Vue 3 / Vite reactive frontend. Implements real-time tag filtering, pinned notes prioritization, and responsive card layouts.",
    tech: ["Go", "Gin", "PostgreSQL", "Vue.js 3", "Vite", "Tailwind CSS"],
    year: "2025 - 2026",
    type: "Full-Stack Notes Platform",
    thumbnail: `${import.meta.env.BASE_URL}nodex-dashboard.png`,
    thumbnailWebp: `${import.meta.env.BASE_URL}nodex-dashboard.webp`,
    githubUrl: "https://github.com/yesterdaygrace/Nodex",
    imgWidth: 1440,
    imgHeight: 900,
  },
  {
    id: "stellam",
    badge: "DESKTOP UTILITY · 2026",
    title: "Stellam: GitHub Starred Repo Organizer",
    description:
      "Local-first desktop app built with Tauri 2, Svelte 5, and TypeScript that caches your GitHub starred repositories on one paginated page. Auto-classifies stars into mcp, skill, design, app, or other from topics, descriptions, and README snippets, with locked manual overrides, custom categories, incremental sync, and HTTP scoped strictly to api.github.com.",
    tech: ["Tauri 2", "Rust", "SvelteKit 2", "Svelte 5", "TypeScript", "Tailwind CSS", "Vitest"],
    year: "2026",
    type: "Desktop Utility",
    thumbnail: `${import.meta.env.BASE_URL}stellam-dashboard.png`,
    thumbnailWebp: `${import.meta.env.BASE_URL}stellam-dashboard.webp`,
    imgFit: "contain",
    imgWidth: 1104,
    imgHeight: 836,
    githubUrl: "https://github.com/yesterdaygrace/stellam",
  },
  {
    id: "herdr-quick-commands",
    badge: "DEVELOPER TOOLING · 2026",
    title: "herdr-quick-commands: One-Click Command Launcher",
    description:
      "Keyboard-driven mod for herdr-app that saves shell commands and agent prompts for one-click launch in a new tab. Includes live search, global or per-project scoping, duplicate/edit/delete controls, installed agent discovery, and an optional tab-bar button showing the last-run command.",
    tech: ["JavaScript", "GPUI-Kit", "herdr-app API", "Shell"],
    year: "2026",
    type: "Developer Tooling / Mod",
    thumbnail: `${import.meta.env.BASE_URL}herdr-quick-commands-dashboard.png`,
    thumbnailWebp: `${import.meta.env.BASE_URL}herdr-quick-commands-dashboard.webp`,
    imgFit: "contain",
    githubUrl: "https://github.com/yesterdaygrace/herdr-quick-commands",
    imgWidth: 467,
    imgHeight: 389,
  },
];

interface ProjectsProps {
  onSelectProject?: (id: string) => void;
}

function Thumb({
  project,
  className,
}: {
  project: FeaturedProject;
  className: string;
}) {
  if (!project.thumbnail) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-[var(--c-bg-deep)] text-[var(--c-fg-3)]">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--c-accent)]">
          Desktop App
        </span>
        <span className="mt-1 font-sans text-[11px] leading-snug">
          Screenshot pending
        </span>
      </div>
    );
  }
  const fitClass =
    project.imgFit === "contain"
      ? className.replace("object-cover", "object-contain p-1.5 bg-[#12171A]")
      : className;
  return (
    <picture>
      {project.thumbnailWebp && (
        <source srcSet={project.thumbnailWebp} type="image/webp" />
      )}
      <img
        src={project.thumbnail}
        alt={`${project.title} preview`}
        width={project.imgWidth}
        height={project.imgHeight}
        loading="lazy"
        decoding="async"
        className={fitClass}
      />
    </picture>
  );
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const handleProjectClick = (projectId: string, e: React.MouseEvent) => {
    // If command/ctrl click, let browser handle new tab
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    if (onSelectProject) {
      onSelectProject(projectId);
    } else {
      window.location.hash = `#/projects/${projectId}`;
    }
  };

  const [lead, ...rest] = FEATURED_PROJECTS;

  return (
    <section id="projects" ref={sectionRef} className="vellum-section">
      <header className="section-header">
        <span className="section-label">FLAGSHIP SOFTWARE · 2026</span>
        <h1 className="section-title">
          Selected <em>work</em>.
        </h1>
        <p className="section-description">
          Production systems, database designs, and the applications built on
          them. Open any project for its architecture and documentation.
        </p>
      </header>

      {/* ── Lead project: the production deployment ─────────────────────── */}
      <article className="border border-[var(--c-border)] bg-[var(--c-bg-deep)] p-6 sm:p-10 transition-colors hover:border-[var(--c-accent)] mb-16">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-start">
            <span className="project-meta text-[var(--c-emphasis)] block mb-3 font-semibold">
              {lead.badge}
            </span>
            <h3 data-blur className="font-display text-4xl sm:text-5xl leading-[1.05] mb-4">
              <a
                href={`#/projects/${lead.id}`}
                onClick={(e) => handleProjectClick(lead.id, e)}
                className="hover:text-[var(--c-emphasis)] transition-colors"
              >
                {lead.title}
              </a>
            </h3>
            <p data-blur className="project-description mb-6">{lead.description}</p>
            <p className="font-mono text-[13px] text-[var(--c-accent)] mb-8 leading-relaxed">
              {lead.tech.join(" · ")}
            </p>
            <div className="flex flex-wrap gap-3 items-center">
              <a
                href={`#/projects/${lead.id}`}
                onClick={(e) => handleProjectClick(lead.id, e)}
                className="vellum-btn-solid cursor-pointer"
              >
                Case study &amp; architecture
              </a>
              {lead.githubUrl && (
                <a
                  href={lead.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vellum-btn"
                >
                  Repository ↗
                </a>
              )}
            </div>
          </div>
          <div className="w-full">
            <a
              href={`#/projects/${lead.id}`}
              onClick={(e) => handleProjectClick(lead.id, e)}
              aria-label={`View architecture and documentation for ${lead.title}`}
              className="block aspect-[16/10] overflow-hidden border border-[var(--c-border)] bg-[var(--c-bg-mid)] p-2 group"
            >
              <Thumb
                project={lead}
                className="w-full h-full object-cover contrast-[1.03] group-hover:scale-[1.02] transition-transform duration-300"
              />
            </a>
          </div>
        </div>
      </article>

      {/* ── Other projects: compact rows ───────────────────────────────── */}
      <h3 data-blur className="font-display text-2xl mb-2">More projects</h3>
      <ul className="divide-y divide-[var(--c-border)] border-y border-[var(--c-border)]">
        {rest.map((project) => (
          <li key={project.id} className="py-6 sm:py-8">
            <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-5 sm:gap-8 items-start">
              <a
                href={`#/projects/${project.id}`}
                onClick={(e) => handleProjectClick(project.id, e)}
                aria-label={`View architecture and documentation for ${project.title}`}
                className="hidden sm:block aspect-[16/10] overflow-hidden border border-[var(--c-border)] bg-[var(--c-bg-mid)] group"
              >
                <Thumb
                  project={project}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                />
              </a>
              <div className="min-w-0">
                <span className="project-meta text-[var(--c-accent)] block mb-1">
                  {project.badge}
                </span>
                <h4 className="font-display text-2xl sm:text-3xl leading-tight mb-2">
                  <a
                    href={`#/projects/${project.id}`}
                    onClick={(e) => handleProjectClick(project.id, e)}
                    className="hover:text-[var(--c-emphasis)] transition-colors"
                  >
                    {project.title}
                  </a>
                </h4>
                <p data-blur className="text-[15px] leading-relaxed text-[var(--c-fg-2)] max-w-[56ch] line-clamp-3 mb-3">
                  {project.description}
                </p>
                <p className="font-mono text-[13px] text-[var(--c-accent)] mb-4">
                  {project.tech.join(" · ")}
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm font-semibold">
                  <a
                    href={`#/projects/${project.id}`}
                    onClick={(e) => handleProjectClick(project.id, e)}
                    className="inline-flex items-center min-h-11 text-[var(--c-fg)] hover:text-[var(--c-emphasis)]"
                  >
                    Case study
                  </a>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center min-h-11 text-[var(--c-fg)] hover:text-[var(--c-emphasis)]"
                    >
                      Live demo ↗
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center min-h-11 text-[var(--c-fg)] hover:text-[var(--c-emphasis)]"
                    >
                      Repository ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
