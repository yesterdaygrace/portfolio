import { useRef, useState } from "react";
import { useSectionReveal } from "@/lib/useSectionReveal";
import CardSwap, { Card, type CardSwapHandle } from "@/components/CardSwap";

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
    imgWidth: 1909,
    imgHeight: 1080,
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
  const swapRef = useRef<CardSwapHandle>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  useSectionReveal(sectionRef, {
    itemsSelector: ".section-header .section-label, .section-header .section-description",
  });

  const activeProject = FEATURED_PROJECTS[activeIndex] ?? FEATURED_PROJECTS[0];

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

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="vellum-section overflow-x-clip min-h-[calc(100dvh-2.75rem)] flex flex-col justify-center pt-16! pb-6!"
    >
      <header className="section-header mb-8!">
        <span className="section-label">FLAGSHIP SOFTWARE · 2026</span>
        <h1 className="section-title">
          Selected <em>work</em>.
        </h1>
        <p className="section-description">
          Production systems, database designs, and the applications built on
          them. Drag, click, or cycle the stack to inspect each project.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_520px] gap-10 lg:gap-12 items-center">
        {/* Left: Active project details synced with the front card */}
        <article className="flex flex-col min-w-0 order-2 lg:order-1">
          <div className="flex items-center justify-between gap-3 mb-2">
            <span className="project-meta text-[var(--c-emphasis)] font-semibold">
              {activeProject.badge}
            </span>
            <span className="font-mono text-xs text-[var(--c-fg-3)]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(FEATURED_PROJECTS.length).padStart(2, "0")}
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl leading-[1.08] mb-3">
            <a
              href={`#/projects/${activeProject.id}`}
              onClick={(e) => handleProjectClick(activeProject.id, e)}
              className="hover:text-[var(--c-emphasis)] transition-colors"
            >
              {activeProject.title}
            </a>
          </h2>

          <p className="text-[15px] leading-relaxed text-[var(--c-fg-2)] mb-4">
            {activeProject.description}
          </p>

          <p className="font-mono text-[12px] text-[var(--c-accent)] leading-relaxed mb-6">
            {activeProject.tech.join(" · ")}
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <a
              href={`#/projects/${activeProject.id}`}
              onClick={(e) => handleProjectClick(activeProject.id, e)}
              className="vellum-btn-solid cursor-pointer"
            >
              Case study &amp; architecture
            </a>
            {activeProject.demoUrl && (
              <a
                href={activeProject.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="vellum-btn-accent"
              >
                Live demo ↗
              </a>
            )}
            {activeProject.githubUrl && (
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="vellum-btn"
              >
                Repository ↗
              </a>
            )}
          </div>

          {/* Stack controls */}
          <div className="pt-4 border-t border-[var(--c-border)] flex items-center gap-3 font-mono text-xs">
            <button
              type="button"
              onClick={() => swapRef.current?.prev()}
              className="min-h-11 px-4 border border-[var(--c-border)] text-[var(--c-fg-2)] hover:border-[var(--c-accent)] hover:text-[var(--c-fg)] transition-colors cursor-pointer"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => swapRef.current?.next()}
              className="min-h-11 px-4 border border-[var(--c-border)] text-[var(--c-fg-2)] hover:border-[var(--c-accent)] hover:text-[var(--c-fg)] transition-colors cursor-pointer"
            >
              Next →
            </button>
            <span className="text-[var(--c-fg-3)] hidden sm:inline">
              Drag front card or use arrow keys
            </span>
          </div>
        </article>

        {/* Right: 3D CardSwap deck */}
        <div className="order-1 lg:order-2 flex justify-center">
          <CardSwap
            ref={swapRef}
            width={420}
            height={290}
            cardDistance={40}
            verticalDistance={44}
            skewAmount={5}
            visibleCards={4}
            delay={4500}
            pauseOnHover
            onChange={setActiveIndex}
            onCardClick={(index) => {
              if (index === activeIndex) {
                const p = FEATURED_PROJECTS[index];
                if (p) {
                  if (onSelectProject) onSelectProject(p.id);
                  else window.location.hash = `#/projects/${p.id}`;
                }
              }
            }}
          >
            {FEATURED_PROJECTS.map((project, index) => (
              <Card key={project.id} className="flex flex-col">
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 border-b border-[var(--c-border)] bg-[var(--c-bg-mid)]">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--c-emphasis)] truncate">
                    {project.title.split(":")[0]}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--c-fg-3)] shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="relative flex-1 min-h-0 bg-[var(--c-bg-mid)]">
                  <Thumb
                    project={project}
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                </div>
              </Card>
            ))}
          </CardSwap>
        </div>
      </div>
    </section>
  );
}
