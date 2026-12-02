# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: hiring managers and engineering leads screening Kevin Van Diesel Chansa as a backend / full-stack candidate. They read the case studies in depth and judge engineering judgment, not just stack keywords. Recruiters and potential collaborators also visit, but the content is built for the technical reader first.

## Product Purpose
A personal engineering portfolio that shows real, shipped systems and the architecture decisions behind them. Success is a convinced visitor taking any of three actions: opening a project case study, checking GitHub or LinkedIn, or making direct contact (email).

## Positioning
Verified technical depth first: real systems with concrete, checkable architecture decisions and guarantees (an AES-256-GCM credential vault, PostgreSQL row-level security, row-level locks on inventory). Legacy modernization, meaning reliable production software that replaces legacy workarounds in business workflows, is presented as the outcome that depth delivers.

## Operating Context
Visitors arrive from a CV, LinkedIn, or GitHub link, usually during a hiring screen. They skim the homepage sections (Hero, About, Projects, Tech Stack, Experience, Contact), then open a project detail page (`/projects/:id`) to read the architecture, and follow through to the repositories or the live DevScout app to check the claims.

## Capabilities and Constraints
- Single-page homepage plus project case-study detail pages; content lives in `src/data/` (profile, projects, experiences, skills).
- React 19, TypeScript, Vite, Tailwind CSS, GSAP; deployed as a static site on GitHub Pages.
- Flagship systems: SijiSiyu, DevScout, Inventra.

## Brand Commitments
- Name as shown: Kevin Van Diesel Chansa, Software Engineer, Full-Stack & Backend Systems, based in Semarang, Central Java, Indonesia.
- Voice: plain, specific, engineering-literate; claims are stated as concrete mechanisms, not adjectives.

## Evidence on Hand
- Case studies for SijiSiyu, DevScout, and Inventra (`src/data/`, README).
- Public repositories at github.com/yesterdaygrace; the DevScout live app at dev-scout-lac.vercel.app.
- Experience entries in `src/data/experience.ts` carry outcome metrics (e.g. operational efficiency, error reduction, downtime); how they were measured is not yet linked from the site.
- Absent and never to be fabricated: testimonials, client logos, new metrics or benchmarks, employer endorsements.

## Product Principles
1. Every claim is verifiable: it links to code, a live app, or a named mechanism.
2. Depth before breadth: three systems explained well beat a long list of projects.
3. The technical reader sets the bar; recruiters get scannable summaries without diluting the detail.
4. Every route to action stays one step away: case study, code and profiles, contact.

## Accessibility & Inclusion
Motion respects `prefers-reduced-motion` (already implemented). No further product-specific standard has been set.
