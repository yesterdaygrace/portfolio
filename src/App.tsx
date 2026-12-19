import { lazy, Suspense, useState, useEffect, useCallback } from "react";
import Navbar from "@/layout/Navbar";
import ProfileSidebar from "@/layout/ProfileSidebar";
import Footer from "@/layout/Footer";
import { sections } from "@/sections";
import Projects from "@/sections/Projects";
import { SectionTransition } from "@/components/vellum/SectionTransition";

const ProjectDetailPage = lazy(() => import("@/pages/ProjectDetailPage"));

const LazyAgentation = lazy(() =>
  import("agentation").then((m) => ({ default: m.Agentation }))
);

type Route = { view: "home" | "projects" | "project"; projectId?: string };

function parseHashRoute(): Route {
  const hash = window.location.hash;
  const match = hash.match(/^#\/?projects?\/([a-zA-Z0-9_-]+)/i);
  if (match) return { view: "project", projectId: match[1].toLowerCase() };
  return { view: /^#\/?projects\/?$/i.test(hash) ? "projects" : "home" };
}

function App() {
  const [route, setRoute] = useState(parseHashRoute);

  useEffect(() => {
    const handleHashChange = () => {
      // The skip link's #content is an in-page jump, not a page change.
      if (window.location.hash === "#content") return;
      setRoute(parseHashRoute());
    };

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("popstate", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("popstate", handleHashChange);
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [route.view, route.projectId]);

  const handleSelectProject = useCallback((id: string) => {
    window.location.hash = `#/projects/${id}`;
  }, []);

  const handleBackToProjects = useCallback(() => {
    window.location.hash = "#/projects";
  }, []);

  const skipLink = (
    <a
      href="#content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[var(--c-emphasis)] focus:text-[var(--c-bg-deep)] focus:font-mono focus:text-xs focus:font-bold focus:shadow-lg focus:border focus:border-[var(--c-fg)] focus:outline-none"
    >
      Skip to main content ↓
    </a>
  );

  if (route.view === "project" && route.projectId) {
    return (
      <>
        {skipLink}
        <Navbar activeId="projects" />
        <div id="content" className="pt-14 pb-11">
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center p-8">
                <div role="status" className="font-mono text-[13px] text-[var(--c-accent)] tracking-wider">
                  Loading project…
                </div>
              </div>
            }
          >
            <ProjectDetailPage
              projectId={route.projectId}
              onBack={handleBackToProjects}
              onSelectProject={handleSelectProject}
            />
          </Suspense>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      {skipLink}
      <Navbar activeId={route.view === "home" ? "home" : "projects"} />

      <div id="content" className="mx-auto w-full max-w-[1200px] px-4 lg:px-6 pb-11">
        {route.view === "projects" ? (
          <main className="@container w-full min-w-0 relative">
            <Projects onSelectProject={handleSelectProject} />
          </main>
        ) : (
          <>
            <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-x-12">
              <main className="@container w-full min-w-0 relative">
                {sections.filter(({ id }) => id !== "contact").map(({ id, Component }) => (
                  <SectionTransition key={id} id={id}>
                    <Component />
                  </SectionTransition>
                ))}
              </main>
              <ProfileSidebar home />
            </div>
            {/* Contact is outside the sidebar's grid, so the sticky profile stops at the end of Tech Stack and scrolls up with it. */}
            <div className="@container min-w-0">
              {sections.filter(({ id }) => id === "contact").map(({ id, Component }) => (
                <SectionTransition key={id} id={id}>
                  <Component />
                </SectionTransition>
              ))}
            </div>
          </>
        )}
      </div>

      <Footer />

      {process.env.NODE_ENV === "development" &&
        typeof window !== "undefined" &&
        window.location.search.includes("agentation") && (
          <Suspense fallback={null}>
            <LazyAgentation />
          </Suspense>
        )}
    </>
  );
}

export default App;
