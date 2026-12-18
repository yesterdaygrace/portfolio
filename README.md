# Kevin Chansa : Engineering Portfolio & Systems Architecture

> Production system architectures, database designs, and verified application implementations.

Personal software engineering portfolio built with **React 19, TypeScript, Vite, and Tailwind CSS**. Features in-depth architectural case studies for production systems across local-first data storage, recruitment analytics pipelines, and transactional inventory ledgers.

**Live Deployment:** [https://yesterdaygrace.github.io/portfolio/](https://yesterdaygrace.github.io/portfolio/)

---

## Live Links

| Surface | URL | Description |
| :--- | :--- | :--- |
| **Portfolio (Live)** | [yesterdaygrace.github.io/portfolio](https://yesterdaygrace.github.io/portfolio/) | Production deployment on GitHub Pages |
| **DevScout (Live App)** | [dev-scout-lac.vercel.app](https://dev-scout-lac.vercel.app) | Candidate sourcing and recruitment CRM |
| **GitHub Profile** | [github.com/yesterdaygrace](https://github.com/yesterdaygrace) | Open-source repositories and codebases |
| **LinkedIn** | [linkedin.com/in/kevin-van-diesel-chansa](https://www.linkedin.com/in/kevin-van-diesel-chansa/) | Professional background and contact |

---

## Flagship Systems

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         CORE FEATURED ARCHITECTURES                         │
├─────────────────┬──────────────────┬─────────────────┬──────────────────────┤
│ System          │ Domain           │ Primary Stack   │ Core Guarantee       │
├─────────────────┼──────────────────┼─────────────────┼──────────────────────┤
│ 1. SijiSiyu     │ Social Archive   │ Nuxt 4, SQLite  │ AES-256-GCM Vault    │
│ 2. DevScout     │ Recruitment CRM  │ Vue 3, Supabase │ 6-Factor Scoring     │
│ 3. Inventra     │ Warehouse Stock  │ Go, Postgres 17 │ 11 Row-Level Locks   │
└─────────────────┴──────────────────┴─────────────────┴──────────────────────┘
```

### 1. SijiSiyu : Local-First Threads Archive & Sync Engine
- **Classification:** Local-First Social Archive & Sync Backend (2026)
- **Repository:** [github.com/yesterdaygrace/SijiSiyu](https://github.com/yesterdaygrace/SijiSiyu)
- **Stack:** Nuxt 4, Vue 3.5, Nitro Engine, TypeScript 5.8, SQLite (`better-sqlite3` in WAL mode), Server-Sent Events, Tailwind CSS, Meta Threads API, AES-256-GCM
- **Problem:** Social platforms like Meta Threads lack post taxonomy, offline archival endpoints, and personal data portability, while leaking user tracking tokens in shared permalinks.
- **Key Architecture Decisions:**
  - **AES-256-GCM Credential Vault:** Encrypts OAuth access tokens at rest with unique IVs and authentication tags. Credentials decrypt solely in server memory during outbound API dispatch.
  - **WAL-Mode SQLite Concurrency:** `PRAGMA journal_mode = WAL` and strict foreign key cascade invariants deliver sub-millisecond query latency without read/write thread contention.
  - **Database Singleton Guard:** Enforces single-tenant boundaries at the database engine level via `CHECK (singleton = 1)`.
  - **Real-Time SSE Sync Stream:** Pushes bidirectional sync status and ledger mutations to reactive Vue composables via Server-Sent Events (`/api/events`).
  - **Tracking-Free Permalinks:** Built-in sanitizer strips referral parameters (`?s=...`, `?utm_...`) before clipboard copying.

### 2. DevScout : Developer Recruitment CRM & Scoring Platform
- **Classification:** Live Sourcing Application (2026)
- **Live URL:** [dev-scout-lac.vercel.app](https://dev-scout-lac.vercel.app)
- **Repository:** [github.com/yesterdaygrace/DevScout](https://github.com/yesterdaygrace/DevScout)
- **Stack:** Vue 3.5, TypeScript 6, Vite 8, Pinia 3, Hono 4.7, Supabase (PostgreSQL + RLS), Tailwind CSS 4.3, Chart.js
- **Problem:** Recruiters evaluate developers across disconnected platforms (GitHub, LinkedIn, spreadsheets) without unified candidate ranking, hitting strict API rate limits during search sessions.
- **Key Architecture Decisions:**
  - **Two-Tier Proxy & Queue:** Combines 30-minute client cache with 5-minute server memory cache and concurrency queue (`MAX_CONCURRENT=10`) on a Hono proxy to safeguard GitHub API limits.
  - **6-Factor Algorithmic Scoring:** Computes an objective 0 to 100 candidate rating across repository count, followers, pull request volume, contribution consistency, account tenure, and language diversity.
  - **Concurrent Byte Aggregator:** Aggregates code distribution across up to 20 non-fork repositories simultaneously using `Promise.allSettled`.
  - **Multi-Tenant Row-Level Security:** Enforces per-recruiter isolation across pipelines, candidate notes, and saved queries using PostgreSQL RLS policies (`auth.uid() = user_id`).

### 3. Inventra : Multi-Warehouse Inventory System
- **Classification:** Backend Inventory Platform (2026)
- **Repository:** [github.com/yesterdaygrace/Inventra](https://github.com/yesterdaygrace/Inventra)
- **Stack:** Go 1.24, Gin 1.11, PostgreSQL 17, GORM (pgx driver), golang-migrate, React 19, TypeScript, Docker, Tailwind CSS 4
- **Problem:** Concurrent checkout orders and warehouse transfers cause stock overselling, race conditions, and untracked ledger discrepancies.
- **Key Architecture Decisions:**
  - **Composite Warehouse Keys:** Tracks identical SKUs independently across facilities via `UNIQUE(product_id, warehouse_id)` backed by 17 relational tables and 13 migrations.
  - **Row-Level Transaction Locking:** Employs 11 `SELECT ... FOR UPDATE` locks (`clause.Locking{Strength: "UPDATE"}`) across 8 atomic workflows, preventing race conditions during simultaneous stock mutations.
  - **Lazy-Expiry Reservations:** Isolates order reservations from physical stock (`available = quantity - active reservations`), automatically recycling stale holds.
  - **Append-Only Movement Ledger:** Every stock change creates an immutable ledger row; balances are derived dynamically on read. Discrepancies require explicit audited adjustments.
  - **Dual Audit Infrastructure:** Asynchronously logs actor identity, IP origins, and before/after JSON diffs in `activity_logs` without blocking stock ledger operations.

---

## Technical Architecture & Design System

The portfolio runs as an accessible, high-performance Single Page Application:

- **Client-Side Hash Routing (`#/projects/:id`):** Ensures direct URL sharing, full browser history (Back/Forward), and persistent state on static edge hosting without 404 rewrite requirements.
- **Dynamic Code-Splitting:** Deep case studies load via `React.lazy()` and `<Suspense>`, keeping initial page load bundle size lean.
- **Vellum Design System:** Built on a deep slate navy canvas (`#2E3344`), warm ivory typography (`#F7F1E2`), and peach terracotta accents (`#F3C8B4`). Typography pairs Cormorant Garamond display serifs with Courier Prime mono labels and DM Sans body text.
- **Accessibility & Motion:** Driven by GSAP ScrollTrigger and Framer Motion with full `prefers-reduced-motion` compliance.

---

## Color Palette & Visual Identity Architecture

The portfolio implements the **Vellum Design System**, a bespoke chromatic system inspired by classical architectural blueprints, Renaissance bookbinding, and Swiss modernist typography. Rather than relying on generic dark-mode conventions (e.g., harsh `#000000` pitch blacks or fluorescent `#00F0FF` cyberpunk neon), the palette is anchored by three harmonious, high-contrast tokens:

```
┌───────────────────────────────────────────────────────────────────────────────────────────────┐
│                                  CORE PALETTE SPECIFICATION                                   │
├───────────┬──────────────────┬─────────────────┬───────────────────┬─────────────┬────────────┤
│ Hex Code  │ Semantic Token   │ HSL             │ RGB               │ Rel. Lum.   │ Role       │
├───────────┼──────────────────┼─────────────────┼───────────────────┼─────────────┼────────────┤
│ #2E3344   │ --c-bg           │ 226°, 19%, 22%  │ (46, 51, 68)      │ 0.0337      │ Canvas     │
│ #F7F1E2   │ --c-fg           │ 43°, 57%, 93%   │ (247, 241, 226)   │ 0.8818      │ Body / Ink │
│ #F3C8B4   │ --c-emphasis     │ 19°, 72%, 83%   │ (243, 200, 180)   │ 0.6366      │ Accent     │
└───────────┴──────────────────┴─────────────────┴───────────────────┴─────────────┴────────────┘
```

---

### 1. Slate Navy (`#2E3344`) : The Structural Canvas

- **Token:** `--c-bg` (Primary Viewport & Surface Background)
- **Values:** `rgb(46, 51, 68)` · `hsl(226.4°, 19.3%, 22.4%)` · Relative Luminance: `0.0337`
- **Description:**  
  A deep, low-reflectance charcoal slate infused with subtle indigo-blue undertones. Unlike sterile `#000000` pitch blacks, `#2E3344` exhibits organic material depth reminiscent of Welsh metamorphic slate, milled gunmetal, and twilight drafting vellum.
- **Applications:**
  - **Portfolio Implementation:** Powers the root canvas (`html`, `body`), card containers, monospace table backdrops, and navigation shells.
  - **General UI Architecture:** Serves as the bedrock for modern developer toolchains, technical documentations, and high-performance IDE themes where extended reading sessions are critical.
- **History:**  
  Historically sourced from sedimentary slate stone quarrying in Wales and the Iberian Peninsula, slate was chosen for 18th-century architectural drafting surfaces and laboratory benchtops due to its chemical resilience and glare absorption. In 20th-century naval and mechanical engineering, slate blue-gray was standardized for control room panels and machinery bodies to minimize visual glare under fluorescent lighting. In digital interface history, slate replaced harsh 1990s pure black terminals as high-DPI and OLED displays became ubiquitous, solving the optical halation (light blooming) inherent to pure black.
- **Meaning & Psychology:**  
  Symbolizes **architectural stability, quiet authority, intellectual discipline, and technical rigor**. It lowers visual excitation and cognitive fatigue, creating an introspective, museum-like environment where complex system diagrams and database schemas can be studied without distraction.
- **Accessibility:**
  - **Contrast vs Primary Text (`#F7F1E2`):** **11.14:1** — Far exceeds the WCAG 2.1/2.2 Level AAA standard of 7.0:1 for small/body text.
  - **Contrast vs Accent (`#F3C8B4`):** **8.21:1** — Full WCAG Level AAA compliance.
  - **Optical Comfort:** Eliminates OLED "black smearing" during scroll transitions and prevents the harsh retinal fatigue caused by 100% luminance deltas.
- **Why Use This Color on the Portfolio:**  
  Kevin’s portfolio focuses on systems engineering, database atomicity, and concurrency safety. A stark black background feels casual or generic; `#2E3344` grounds the engineering case studies in an atmosphere of deliberate, heavy-duty industrial craftsmanship.

---

### 2. Warm Ivory / Vellum (`#F7F1E2`) : The Archival Ink

- **Token:** `--c-fg` (Primary Typographic Foreground & Glyphs)
- **Values:** `rgb(247, 241, 226)` · `hsl(42.9°, 56.8%, 92.7%)` · Relative Luminance: `0.8818`
- **Description:**  
  An unbleached, high-luminance warm cream with soft amber-gold undertones. It evokes the organic warmth of hand-pressed cotton rag paper, calfskin parchment, and historic bookbinding vellum.
- **Applications:**
  - **Portfolio Implementation:** Applied to all primary text (`--c-fg`), display headings in *Cormorant Garamond*, technical metadata in *Courier Prime*, category brand icons, and semi-transparent structural boundary rules (`--c-border: rgba(247, 241, 226, 0.20)`).
  - **General UI Architecture:** High-end editorial publications, typographic monographs, archival portfolios, and boutique type foundry specimen sites.
- **History:**  
  Rooted in centuries of human bookmaking, from medieval illuminated manuscripts to Renaissance master printers like Aldus Manutius and Johannes Gutenberg. Prior to industrial chlorine bleaching in the late 19th century, all paper was naturally tinted ivory by residual linen, cotton, and wood cellulose. Renowned typographer Jan Tschichold (*The New Typography*, 1928) specifically warned against stark white paper, advocating warm, off-white tones to protect the reader’s eye from optical glare.
- **Meaning & Psychology:**  
  Conveys **timeless craft, editorial prestige, academic pedigree, and human warmth**. While pure white (`#FFFFFF`) feels clinical and disposable, warm ivory communicates permanence, intellectual value, and artisanal care.
- **Accessibility:**
  - **Contrast on `#2E3344` Slate Canvas:** **11.14:1** (WCAG Level AAA compliant for all text scales).
  - **Reduced Blue-Light Exposure:** By lowering the blue channel intensity to 88.6% while retaining 96.9% red warmth, it lessens high-energy visible (HEV) blue light, reducing visual fatigue during long reading sessions.
  - **Layering Constraint:** As a high-luminance tone (lum `0.8818`), it must **never** be rendered directly on top of `#F3C8B4` (contrast ratio 1.36:1); both tokens function as foreground elements anchored to the slate canvas.
- **Why Use This Color on the Portfolio:**  
  The portfolio’s typographical backbone pairs *Cormorant Garamond* serifs with *Courier Prime* monospace tables. Pure bleached white on dark slate produces an uncomfortably high retinal contrast. `#F7F1E2` softens the letterforms, transforming technical writeups into an experience akin to reading a fine architectural monograph.

---

### 3. Peach Terracotta (`#F3C8B4`) : The Human Emphasis

- **Token:** `--c-emphasis` (Interactive Focus, Badges, Highlights & Outline Rings)
- **Values:** `rgb(243, 200, 180)` · `hsl(19.0°, 72.4%, 82.9%)` · Relative Luminance: `0.6366`
- **Description:**  
  A refined, sun-baked terracotta blush that blends warm clay tones with luminous apricot-peach undertones. It balances tactile earthiness with clear luminous distinction.
- **Applications:**
  - **Portfolio Implementation:** Powers interactive keyboard focus rings (`outline: 2px solid var(--c-emphasis)`), active navigational pill indicators, key metric callouts, hover states, and critical architectural decision highlights.
  - **General UI Architecture:** Human-centered design systems, luxury architectural markers, editorial pull-quotes, and accessible focus affordances that reject aggressive warning reds or artificial neon.
- **History:**  
  Derived from ancient mineral earth pigments (ferrous ochres and raw sienna) and *terra cotta* ("baked earth") ceramics found across Etruscan, Roman, and Mediterranean civil engineering. In the Italian Renaissance, master draughtsmen including Leonardo da Vinci and Michelangelo utilized *sanguine* (warm terracotta chalk) for preparatory architectural studies and anatomical figures. Mid-century modernist architects (such as Alvar Aalto and Carlo Scarpa) used warm terracotta tiles adjacent to dark slate to inject human tactile warmth into austere architectural geometry.
- **Meaning & Psychology:**  
  Evokes **approachability, organic creativity, tactile warmth, and thoughtful intention**. In technical portfolios often dominated by icy, impersonal machine aesthetics, terracotta peach injects a humane, approachable touch—signaling that systems are built by and for humans.
- **Accessibility:**
  - **Contrast on `#2E3344` Slate Canvas:** **8.21:1** — Full WCAG Level AAA compliance for body text, headings, and data values.
  - **WCAG 2.2 SC 2.4.11 & SC 1.4.11 Conformance:** The international standard mandates a minimum 3.0:1 contrast ratio for interactive focus indicators against adjacent surfaces; at **8.21:1**, `#F3C8B4` exceeds this requirement by **173%**, providing an unmistakable focus ring for keyboard-only and low-vision users.
  - **Color Vision Deficiency (CVD) Resilience:** Because its contrast against `#2E3344` is primarily driven by a substantial luminance differential (`0.6366` vs `0.0337`), its clarity remains completely intact across Protanopia, Deuteranopia, and Tritanopia.
- **Why Use This Color on the Portfolio:**  
  Generic developer portfolios frequently default to predictable neon cyan, electric purple, or green. Peach terracotta (`#F3C8B4`) offers an immediate, memorable aesthetic signature while fulfilling the strictest accessibility mandates for focus outlines and interactive affordances.

---

### Chromatic Harmony & The 60-30-10 Spatial Balance

The three colors operate as a **split-complementary chromatic system**:

```
        Cool Hue Axis (~226°)
             #2E3344 (Slate Canvas)
                   │
                   │  183° - 207° Chromatic Separation
                   ▼
     ┌───────────────────────────┐
     ▼                           ▼
  #F3C8B4 (Peach Terracotta)   #F7F1E2 (Warm Ivory)
   19.0° Warm Hue               42.9° Warm-Neutral Hue
```

1. **60% Dominant Base (`#2E3344`):** Establishes a calm, non-fatiguing spatial environment that recedes into the background, eliminating edge glare and OLED burn-in.
2. **30% Secondary Body (`#F7F1E2`):** Carries all textual communication, architectural flowcharts, and technical data tables with an ultra-crisp 11.14:1 AAA contrast ratio.
3. **10% Intentional Accent (`#F3C8B4`):** Guides the visitor's eye directly to interactive touchpoints, keyboard focus boundaries, and architectural highlights with an 8.21:1 AAA contrast ratio.

#### Comprehensive Contrast Compliance Matrix

| Foreground Token | Background Canvas | Contrast Ratio | WCAG 2.1/2.2 AAA Text | Non-Text / Focus (SC 1.4.11) | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`#F7F1E2` (Warm Ivory)** | `#2E3344` (Slate Canvas) | **11.14:1** | Pass (Required: >= 7.0:1) | Pass (Required: >= 3.0:1) | Optimized for long-form reading |
| **`#F3C8B4` (Peach Terracotta)** | `#2E3344` (Slate Canvas) | **8.21:1** | Pass (Required: >= 7.0:1) | Pass (Required: >= 3.0:1) | Optimized for focus & badges |
| **`#F7F1E2` (Warm Ivory)** | `#F3C8B4` (Peach Terracotta) | **1.36:1** | Fail (< 4.5:1) | Fail (< 3.0:1) | Forbidden pairing (layering invariant) |

---

## Local Development & CI/CD

```bash
# Install dependencies (requires pnpm 9+)
pnpm install

# Start development server
pnpm dev

# Typecheck and build production bundle
pnpm run typecheck
pnpm run build

# Preview build locally
pnpm run serve

# Security audit
pnpm audit --audit-level=high
```

### Automated CI/CD Pipeline
Every push to `main` executes [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):
1. Validates dependencies via `pnpm install --frozen-lockfile`.
2. Runs automated vulnerability audit (`pnpm audit --audit-level=high`).
3. Executes static typecheck (`tsc -p tsconfig.json --noEmit`).
4. Compiles production assets into `dist/public`.
5. Deploys to GitHub Pages with concurrency controls.

---

## Author

**Kevin Van Diesel Chansa**  
Software Engineer & Database Architect  
Semarang, Central Java, Indonesia  
[kevinvandieselchansa@gmail.com](mailto:kevinvandieselchansa@gmail.com) · [GitHub](https://github.com/yesterdaygrace) · [LinkedIn](https://www.linkedin.com/in/kevin-van-diesel-chansa/)
