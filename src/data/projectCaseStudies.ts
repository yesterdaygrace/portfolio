export interface ProjectStat {
  label: string;
  value: string;
  detail: string;
}

export interface TechDecision {
  title: string;
  problem: string;
  decision: string;
  impact: string;
}

export interface FeatureModule {
  name: string;
  description: string;
  technicalImplementation: string;
}

export interface SchemaHighlight {
  table: string;
  role: string;
  constraints: string;
}

export interface VisualAsset {
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export interface ProjectCaseStudy {
  id: string;
  badge: string;
  figNumber: string;
  figCaption: string;
  title: string;
  subtitle: string;
  description: string;
  year: string;
  type: string;
  status: string;
  client: string;
  role: string;
  tech: string[];
  thumbnail?: string;
  thumbnailWebp?: string;
  imgWidth?: number;
  imgHeight?: number;
  imgFit?: "cover" | "contain";
  demoUrl?: string;
  githubUrl?: string;
  stats: ProjectStat[];
  executiveSummary: {
    problem: string;
    solution: string;
    outcome: string;
  };
  architecture: {
    topology: string;
    stackDetails: Array<{ category: string; tech: string; rationale: string }>;
  };
  keyDecisions: TechDecision[];
  features: FeatureModule[];
  dataIntegrity: {
    summary: string;
    rules: string[];
    schemaHighlights: SchemaHighlight[];
  };
  visuals: VisualAsset[];
  verification: {
    summary: string;
    checks: string[];
  };
}

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: "sijisiyu",
    badge: "LOCAL-FIRST ENGINE · 2026",
    figNumber: "FIG 01",
    figCaption: "OLED THREADS VAULT & REAL-TIME SYNC CONSOLE",
    title: "SijiSiyu: Local-First Threads Archive & Sync Engine",
    subtitle: "Encrypted OAuth token vault, WAL-mode SQLite ledger, and real-time SSE sync engine",
    description:
      "A high-performance local-first Threads library and synchronization backend built with Nuxt 4, Vue 3.5, Nitro Engine, and SQLite in WAL mode. Features AES-256-GCM encryption for Meta OAuth access tokens at rest, SHA-256 session token hashing, real-time Server-Sent Events, dynamic collections, and an OLED minimalist reading interface.",
    year: "2026",
    type: "Local-First Social Archive & Engine",
    status: "PRODUCTION ARCHITECTURE",
    client: "Personal Open-Source Project",
    role: "Full-Stack Systems Engineer & Database Architect",
    tech: [
      "Nuxt 4",
      "Vue.js 3.5",
      "Nitro Engine",
      "SQLite (WAL)",
      "better-sqlite3",
      "Server-Sent Events",
      "Tailwind CSS",
      "Meta Threads API",
      "AES-256-GCM",
      "TypeScript 5.8",
    ],
    thumbnail: `${import.meta.env.BASE_URL}sijisiyu-dashboard.png`,
    thumbnailWebp: `${import.meta.env.BASE_URL}sijisiyu-dashboard.webp`,
    imgWidth: 1920,
    imgHeight: 1080,
    githubUrl: "https://github.com/yesterdaygrace/SijiSiyu",
    stats: [
      {
        label: "Token Security",
        value: "AES-256-GCM",
        detail: "Zero plaintext credentials at rest; separate IV, ciphertext, and authentication tags",
      },
      {
        label: "Storage Engine",
        value: "SQLite WAL Mode",
        detail: "Sub-millisecond read/write latency with concurrent readers and atomic transactions",
      },
      {
        label: "Real-Time Push",
        value: "Server-Sent Events",
        detail: "Low-overhead unidirectional SSE stream (/api/events) pushing reactive Vue updates",
      },
      {
        label: "Session Hardening",
        value: "SHA-256 Hash Vault",
        detail: "HttpOnly SameSite cookies where database stores only cryptographic token hashes",
      },
    ],
    executiveSummary: {
      problem:
        "Modern social platforms like Meta Threads lack a robust native saved-post organization system, offer limited categorization, and do not provide an open endpoint for bookmark browsing, while exposing users to credential vulnerabilities and tracking parameters when sharing permalinks. The official API also lacks direct endpoints for bookmarks, requiring private local storage and scanner ingestion.",
      solution:
        "Architected SijiSiyu as a local-first archiving engine pairing an official Meta Threads OAuth API backend with an encrypted local SQLite database, WAL-mode concurrency, real-time Server-Sent Events, and an OLED-optimized minimalist Vue 3 interface.",
      outcome:
        "Delivers instant sub-millisecond local search across thousands of posts, complete user ownership of saved content, bulletproof cryptographic credential security, and clean parameter-stripped link generation.",
    },
    architecture: {
      topology:
        "Local-first client-server topology powered by Nuxt 4 and Nitro engine, executing against an embedded SQLite WAL database with unidirectional SSE sync streaming and client-side reactive Pinia/composables state.",
      stackDetails: [
        {
          category: "Full-Stack Framework",
          tech: "Nuxt 4 & Nitro Engine",
          rationale:
            "Unified server routes for SQLite, Meta OAuth flow, and Server-Sent Events with Vue 3 Composition API frontend.",
        },
        {
          category: "Storage Engine",
          tech: "better-sqlite3 with WAL Mode",
          rationale:
            "Enables PRAGMA journal_mode = WAL and PRAGMA foreign_keys = ON for non-blocking concurrent reads and ACID transactions.",
        },
        {
          category: "Real-Time Sync",
          tech: "Server-Sent Events (SSE)",
          rationale:
            "Provides a lightweight unidirectional communication channel from Nitro server to frontend without WebSocket connection overhead.",
        },
        {
          category: "Security & Encryption",
          tech: "AES-256-GCM & SHA-256",
          rationale:
            "Encrypts access tokens at rest using authenticated ciphertext, IV, and tag; sessions store only SHA-256 hashes.",
        },
        {
          category: "Styling & Design System",
          tech: "Tailwind CSS (OLED Pure Black)",
          rationale:
            "Custom dark theme (#000000, #0c0c0c, #141414, #222222) built for low power consumption, clarity, and zero visual clutter.",
        },
      ],
    },
    keyDecisions: [
      {
        title: "Authenticated Token Encryption at Rest (AES-256-GCM)",
        problem:
          "Meta Threads OAuth tokens grant access to user profile data and must never be stored in plaintext or exposed to client-side scripts.",
        decision:
          "Implemented AES-256-GCM authenticated encryption in security utilities. Each token encryption generates a unique initialization vector (IV) and stores ciphertext, IV, and authentication tag in separate columns.",
        impact:
          "Guarantees data confidentiality and tamper detection. Access tokens are decrypted strictly in server memory during outgoing Graph API requests and are never leaked to the client.",
      },
      {
        title: "SQLite WAL Mode & Singleton Account Enforcement",
        problem:
          "Standard SQLite rollbacks lock the entire database during write operations, causing UI pauses during bulk post sync, and multi-user contamination must be prevented.",
        decision:
          "Enabled PRAGMA journal_mode = WAL and PRAGMA foreign_keys = ON, accompanied by a singleton CHECK constraint (`CHECK (singleton = 1)`) on the account table.",
        impact:
          "Concurrent reads and writes proceed without blocking, reducing query latency below 1ms while enforcing single-tenant security invariants at the database level.",
      },
      {
        title: "Unidirectional Server-Sent Events (SSE) for Ingestion Feedback",
        problem:
          "Importing large batches of saved posts or syncing via browser extensions requires live progress feedback without heavy bidirectional WebSocket connections.",
        decision:
          "Built a dedicated SSE channel (`/api/events`) with heartbeats and event broadcasting integrated directly into Nitro server utilities.",
        impact:
          "Clients receive instant optimistic UI updates and progress percentages during sync runs with minimal server memory and zero protocol overhead.",
      },
      {
        title: "Canonical Link Sanitization & Tracking Stripping",
        problem:
          "Copying permalinks from social networks includes pervasive marketing query parameters (`?s=...`, `?utm_source=...`) that compromise reader privacy.",
        decision:
          "Engineered a 1-click clipboard utility that parses and strips extraneous query parameters, leaving only canonical threads.net permalinks with instant visual feedback.",
        impact:
          "Ensures clean, tracking-free links shared to external platforms with guaranteed 2-second inline visual confirmations.",
      },
    ],
    features: [
      {
        name: "Local-First Post Vault & Categorization",
        description:
          "Instant search, filtering, and multi-tag organization across all saved Threads posts without external server dependencies.",
        technicalImplementation:
          "Indexed SQLite queries with dynamic category detection (Development, Design, Articles, Ideas) and custom user collections.",
      },
      {
        name: "Official Meta Threads OAuth Integration",
        description:
          "Seamless OAuth 2.0 handshake with Meta Graph API for authenticated profile and post retrieval.",
        technicalImplementation:
          "Nitro server handlers manage authorization codes, token exchange, and long-lived token refresh with state parameter validation.",
      },
      {
        name: "Real-Time Ingestion & Sync Monitor",
        description:
          "Live progress tracking and status indicators for manual imports, sample population, and scanner syncs.",
        technicalImplementation:
          "SyncManager utility broadcasts progress payloads over SSE, updating Vue reactive state in real time.",
      },
      {
        name: "Clean Link Generation & Clipboard Utility",
        description:
          "One-click URL sanitization that strips tracking parameters and generates clean canonical permalinks.",
        technicalImplementation:
          "URL parsing and regex filtering coupled with browser clipboard API and animated status notifications.",
      },
    ],
    dataIntegrity: {
      summary:
        "The relational SQLite database enforces strict relational constraints, foreign keys with cascade deletions, and singleton table constraints.",
      rules: [
        "Singleton constraint (singleton = 1) guarantees only one authenticated account exists at any time.",
        "Foreign key constraints with ON DELETE CASCADE ensure post_collections links are automatically pruned when collections are removed.",
        "Session tokens stored strictly as SHA-256 hashes to prevent token leakage even during physical database inspection.",
        "Unique primary keys on post permalinks prevent duplicate imports during repeated sync runs.",
      ],
      schemaHighlights: [
        {
          table: "account",
          role: "Stores connected Threads account and encrypted OAuth credentials",
          constraints: "PRIMARY KEY (singleton CHECK (singleton = 1)), NOT NULL (user_id, access_token_ciphertext)",
        },
        {
          table: "saved_posts",
          role: "Primary post archive storing author, text content, timestamps, and payload JSON",
          constraints: "PRIMARY KEY (permalink), INDEX (username), INDEX (timestamp)",
        },
        {
          table: "collections",
          role: "User-defined categories and auto-tagging keyword definitions",
          constraints: "PRIMARY KEY (id), NOT NULL (name)",
        },
        {
          table: "post_collections",
          role: "Join table associating saved posts with user collections",
          constraints: "PRIMARY KEY (post_permalink, collection_id), FOREIGN KEY ON DELETE CASCADE",
        },
        {
          table: "sessions",
          role: "Server-side sessions authenticated with HttpOnly cookies",
          constraints: "PRIMARY KEY (token_hash), NOT NULL (expires_at)",
        },
      ],
    },
    visuals: [
      {
        title: "OLED Threads Vault Dashboard",
        caption: "Main library view displaying active post collections, category tags, and responsive card layouts.",
        image: `${import.meta.env.BASE_URL}sijisiyu-dashboard.png`,
        alt: "SijiSiyu OLED Library Dashboard",
      },
    ],
    verification: {
      summary:
        "Validated with comprehensive automated test suites including database tests, clipboard utilities, AES encryption validation, and TypeScript strict checks.",
      checks: [
        "Verified database CRUD operations, cascade deletions, and singleton constraints with better-sqlite3 in WAL mode.",
        "Tested AES-256-GCM encryption and decryption roundtrips verifying IV uniqueness and auth tag tamper rejection.",
        "Confirmed URL sanitization strips all tracking query parameters (?s=..., ?utm_...) reliably.",
        "Ran strict TypeScript and Vue typecheck suites confirming zero compilation errors.",
      ],
    },
  },
  {
    id: "dapense",
    badge: "INSTITUTIONAL PRODUCTION · 2024 - 2025",
    figNumber: "FIG 02",
    figCaption: "EXECUTIVE GENERAL LEDGER & CASH AUDIT DASHBOARD",
    title: "DAPENSE: Pension Fund Financial Information System",
    subtitle: "Audited double-entry general ledger, period closing, and regulatory reporting platform",
    description:
      "Mission-critical financial accounting system built for Dana Pensiun Sekolah Kristen Salatiga. Replaced legacy DOS-based VDOS workflows with an audited double-entry general ledger, period closing, investment cash flow tracking, and automated financial statements complying with OJK regulatory standards.",
    year: "2024 - 2025",
    type: "Enterprise Financial Platform",
    status: "INSTITUTIONAL DEPLOYMENT",
    client: "Dana Pensiun Sekolah Kristen Salatiga (Salatiga Christian School Foundation)",
    role: "Full-Stack Software Engineer & Database Architect",
    tech: ["Laravel 11", "PHP 8.3", "MySQL (3NF)", "PostgreSQL 16", "Tailwind CSS", "Nginx", "Linux"],
    thumbnail: `${import.meta.env.BASE_URL}dapense-dashboard.png`,
    thumbnailWebp: `${import.meta.env.BASE_URL}dapense-dashboard.webp`,
    imgWidth: 1800,
    imgHeight: 1125,
    githubUrl: "https://github.com/yesterdaygrace/DAPENSE",
    stats: [
      {
        label: "Database Integrity",
        value: "3NF Relational",
        detail: "15 normalized tables with check constraints and SQL balance triggers",
      },
      {
        label: "Compliance Standards",
        value: "OJK & PSAK 18",
        detail: "9-sheet statutory financial reporting engine for Indonesian pension funds",
      },
      {
        label: "Access Control",
        value: "4 Roles / 8 Policies",
        detail: "Enforced at server layer with rootsuperuser, admin, operator, and bod tiers",
      },
      {
        label: "Balance Guarantee",
        value: "0.00 Variance",
        detail: "NUMERIC(15,2) decimal storage with bccomp() floating-point protection",
      },
    ],
    executiveSummary: {
      problem:
        "The pension fund previously relied on legacy DOS-based VDOS software and spreadsheet files. These tools lacked relational validation, allowing one-sided transactions, arithmetic rounding drift, and unrecorded post-closure modifications. Tracking specialized pension investments like government bonds (SBN), corporate sukuk, and time deposits required extensive manual reconciliation.",
      solution:
        "Engineered a web-based general ledger system adhering to Indonesian pension fund regulatory requirements (PSAK 18 / SAK ETAP and Otoritas Jasa Keuangan). The platform enforces double-entry accounting at the database level, locks accounting periods upon closure, and automates 9 statutory financial reports.",
      outcome:
        "Eliminated ledger imbalances and historical tampering. Reduced statutory report compilation time from several manual days to automated real-time generation with zero decimal discrepancies.",
    },
    architecture: {
      topology:
        "Client browser requests terminate at Nginx, which serves static assets and routes application requests to PHP 8.3-FPM running Laravel 11. Data persistence uses a normalized 3NF MySQL relational database (with an available PostgreSQL 16 portable profile). Database transactions and balance validation triggers guard ledger consistency.",
      stackDetails: [
        {
          category: "Backend Framework",
          tech: "Laravel 11 & PHP 8.3",
          rationale: "Provides typed service classes, database migrations, model policies, and strict request validation.",
        },
        {
          category: "Database Engines",
          tech: "MySQL 8.0 & PostgreSQL 16",
          rationale: "Portable dual-engine architecture supporting transactional isolation and SQL triggers.",
        },
        {
          category: "Frontend UI",
          tech: "Tailwind CSS & Blade / Livewire",
          rationale: "Delivers responsive ledger screens, journal voucher forms, and printable accounting statements.",
        },
        {
          category: "Web Server & OS",
          tech: "Nginx on Linux",
          rationale: "Configured with strict HTTP headers, rate limiting, and process management via Supervisor.",
        },
      ],
    },
    keyDecisions: [
      {
        title: "Database-Level Balance Constraint & SQL Triggers",
        problem:
          "Relying solely on frontend or controller validation risks bad data entering the database if an unexpected error occurs mid-request.",
        decision:
          "Implemented database triggers (trg_jurnal_balance_check) and wrapped all journal postings inside database transactions. Combined this with NUMERIC(15,2) decimal fields and PHP bccomp() comparisons.",
        impact:
          "Mathematical balance is enforced as an invariant. No one-sided or unbalanced debit-credit journal entry can be stored in the database.",
      },
      {
        title: "Period-Close Locking with Snapshot Tables",
        problem:
          "Once an accounting period is officially reported to regulatory bodies, prior entries must never be modified or deleted.",
        decision:
          "Built an automated period-close workflow (Tutup Buku). Closing a period flips its active status and generates immutable trial balance snapshots in neraca_saldos.",
        impact:
          "Historical audit records are preserved without vulnerability to back-dated alterations.",
      },
      {
        title: "Server-Side Policy Enforcement",
        problem:
          "Client-side role checks can be bypassed by forged HTTP requests or manipulated browser state.",
        decision:
          "Implemented 8 Laravel model policies and 4 authorization gates enforced directly in middleware and controller actions across rootsuperuser, admin, operator, and bod roles.",
        impact:
          "Unauthorized users cannot trigger posting actions, adjust periods, or export sensitive financial records.",
      },
    ],
    features: [
      {
        name: "Double-Entry Journal Voucher System",
        description:
          "Interactive voucher interface supporting multi-line debits and credits with real-time balance calculations.",
        technicalImplementation:
          "Validates account eligibility, period status, and balance equality before committing records to the jurnalings table.",
      },
      {
        name: "General Ledger & Trial Balance Explorer",
        description:
          "Dynamic ledger views filtering transactions by Chart of Accounts, date ranges, and posting status.",
        technicalImplementation:
          "Executes indexed SQL queries computing running balances with debit/credit positioning per account code.",
      },
      {
        name: "9-Sheet Regulatory Report Generator",
        description:
          "Generates complete statutory financial statements matching Indonesian pension fund filing standards.",
        technicalImplementation:
          "Aggregates balances into Laporan Aset Neto, Perubahan Aset Neto, Neraca, Hasil Usaha, Arus Kas, Laporan Investasi, and Analisa Likuiditas.",
      },
      {
        name: "Chart of Accounts (COA) Management",
        description:
          "Hierarchical account master supporting assets, liabilities, equity, investment yields, and operational expenses.",
        technicalImplementation:
          "Enforces unique account numbering and parent-child relational links across headers and sub-accounts.",
      },
    ],
    dataIntegrity: {
      summary:
        "The schema strictly adheres to Third Normal Form (3NF). Decimal monetary amounts are stored in NUMERIC(15,2) fields to prevent binary floating-point inaccuracies.",
      rules: [
        "Every journal entry must balance: Total Debits == Total Credits before insert/update.",
        "Transactions belonging to closed periods (periodes.status = 'closed') cannot be modified or deleted.",
        "Foreign key constraints enforce referential integrity between accounts (coas) and journal items (jurnalings).",
        "Every state modification is logged with user timestamp and IP address in activity_logs.",
      ],
      schemaHighlights: [
        {
          table: "coas",
          role: "Chart of Accounts master defining account codes, names, classifications, and normal balances",
          constraints: "PRIMARY KEY (id), UNIQUE (kode_akun), FOREIGN KEY (header_id)",
        },
        {
          table: "jurnalings",
          role: "Double-entry transaction lines with debit/credit amounts and account foreign keys",
          constraints: "FOREIGN KEY (coa_id), FOREIGN KEY (periode_id), NUMERIC(15,2) for amounts",
        },
        {
          table: "periodes",
          role: "Monthly and annual accounting periods with status flags (active, closed)",
          constraints: "PRIMARY KEY (id), UNIQUE (tahun, bulan)",
        },
        {
          table: "neraca_saldos",
          role: "Immutable period trial balance snapshots captured upon period close",
          constraints: "FOREIGN KEY (periode_id), FOREIGN KEY (coa_id)",
        },
      ],
    },
    visuals: [
      {
        title: "Chart of Accounts Workspace",
        caption: "Hierarchical master data management with account numbering and normal balance designations.",
        image: `${import.meta.env.BASE_URL}projects/dapense/04-coa-workspace.png`,
        alt: "DAPENSE Chart of Accounts Workspace",
      },
      {
        title: "Double-Entry Journal Entry Console",
        caption: "Voucher entry form enforcing mathematical debit-credit balance before posting.",
        image: `${import.meta.env.BASE_URL}projects/dapense/06-journal-entry.png`,
        alt: "DAPENSE Double-Entry Journal Entry Console",
      },
      {
        title: "General Ledger Detail View",
        caption: "Running balance calculations and audit references per account code.",
        image: `${import.meta.env.BASE_URL}projects/dapense/09-buku-besar.png`,
        alt: "DAPENSE General Ledger Detail View",
      },
      {
        title: "Trial Balance & Period Close Recap",
        caption: "Reconciliation screen displaying opening balances, period movements, and ending totals.",
        image: `${import.meta.env.BASE_URL}projects/dapense/10-neraca-saldo.png`,
        alt: "DAPENSE Trial Balance Recap",
      },
    ],
    verification: {
      summary:
        "The application was tested against historical VDOS datasets to verify mathematical fidelity, period transition accuracy, and policy barriers.",
      checks: [
        "Tested unclosed period journal entries against SQL balance trigger (rejected unbalanced vouchers).",
        "Verified period close process generated identical trial balance sums across 100+ accounts.",
        "Confirmed operator role accounts cannot access posting operations or user management routes.",
        "Executed dual-engine migration scripts on both MySQL 8 and PostgreSQL 16 with zero schema divergence.",
      ],
    },
  },
  {
    id: "cinemasystem",
    badge: "BACKEND ASSESSMENT · 2026",
    figNumber: "FIG 03",
    figCaption: "SCHEDULE API & SCHEMA DESIGN",
    title: "CinemaSystem: Cinema Schedule API",
    subtitle: "Go API for managing screening schedules, with overlap protection in PostgreSQL",
    description:
      "A Go REST API built with Gin, GORM and PostgreSQL for a backend technical assessment. It covers JWT login with admin and customer roles, schedule management, and overlap protection in both application code and a btree_gist exclusion constraint. Seat booking and refunds are designed in the documents, not implemented.",
    year: "2026",
    type: "Backend API",
    status: "TECHNICAL ASSESSMENT",
    client: "Technical Assessment for PT Mitra Kasih Perkasa (MKP)",
    role: "Backend Engineer",
    tech: ["Go", "Gin", "GORM", "PostgreSQL (btree_gist)", "JWT", "Docker Compose", "Swagger / OpenAPI"],
    thumbnail: `${import.meta.env.BASE_URL}cinemasystem-dashboard.png`,
    thumbnailWebp: `${import.meta.env.BASE_URL}cinemasystem-dashboard.webp`,
    imgWidth: 1440,
    imgHeight: 900,
    githubUrl: "https://github.com/yesterdaygrace/CinemaSystem",
    stats: [
      { label: "Schedule Safety", value: "btree_gist", detail: "PostgreSQL rejects overlapping screenings in the same studio" },
      { label: "Access Control", value: "JWT + 2 roles", detail: "Admins change schedules; customers can read them" },
      { label: "Schema", value: "14 Tables", detail: "Covers cinemas, studios, seats, orders, payments and refunds" },
      { label: "Documentation", value: "Swagger", detail: "OpenAPI spec and a Postman collection" },
    ],
    executiveSummary: {
      problem:
        "The assessment asked for the design of a national cinema ticketing system and a working Go API for screening schedules. Two screenings must never overlap in the same studio.",
      solution:
        "Wrote the system and database design, then built the schedule API with JWT login, role checks, an application overlap check and a database exclusion constraint.",
      outcome:
        "Delivered the design documents, the schema, the API and its tests. The booking, seat-hold and refund flows exist as design only.",
    },
    architecture: {
      topology:
        "A single Go Gin server talks to PostgreSQL through GORM and serves the API, Swagger UI and a small web demo. The demo simulates seat holds in the browser. The multi-region topology in the diagrams is a proposed design.",
      stackDetails: [
        { category: "API", tech: "Go & Gin", rationale: "Routing and middleware for login, roles and schedule endpoints." },
        { category: "Database", tech: "PostgreSQL with btree_gist", rationale: "A GiST exclusion constraint prevents overlapping time ranges." },
        { category: "Data Access", tech: "GORM", rationale: "Queries and models for users and schedules." },
        { category: "API Documentation", tech: "Swagger / OpenAPI & Postman", rationale: "Interactive documentation and an exportable collection." },
      ],
    },
    keyDecisions: [
      {
        title: "Two Layers of Overlap Protection",
        problem: "An application check alone can be beaten by two requests arriving at the same time.",
        decision: "Check for overlap in the service, and add EXCLUDE USING gist on studio_id and the time range for scheduled screenings.",
        impact: "Users get a clear 409 response, and the database still rejects an overlap that slips past the check.",
      },
      {
        title: "Logical Cancellation",
        problem: "Deleting a schedule would lose its history.",
        decision: "Cancelling sets the status to CANCELLED, and the overlap rules ignore cancelled rows.",
        impact: "The record is kept and the time slot can be booked again.",
      },
      {
        title: "Availability per Screening (Schema Design)",
        problem: "A status stored on a physical seat cannot describe several screenings a day.",
        decision: "Model availability in a table keyed on schedule and seat, with a unique constraint.",
        impact: "The schema is ready for a booking flow, which is not built yet.",
      },
    ],
    features: [
      { name: "Schedule Management", description: "List, view, create, update and cancel screenings.", technicalImplementation: "REST endpoints under /api/v1/schedules; changes require the admin role." },
      { name: "Login and Roles", description: "Admin and customer accounts.", technicalImplementation: "bcrypt password hashes, JWT bearer tokens and Gin role middleware." },
      { name: "Web Demo", description: "A browser console for trying roles, schedules and a seat map.", technicalImplementation: "Static page served by the API; seat holds are simulated in the browser." },
    ],
    dataIntegrity: {
      summary: "The schema has 14 tables with foreign keys, unique constraints and a range exclusion rule.",
      rules: [
        "Scheduled screenings in the same studio cannot overlap.",
        "A screening must end after it starts.",
        "One row per seat per schedule: UNIQUE (jadwal_id, kursi_id).",
        "Cancelled schedules are kept, not deleted.",
      ],
      schemaHighlights: [
        { table: "jadwal", role: "Screening schedules", constraints: "EXCLUDE USING gist (studio_id, time range) WHERE status = 'SCHEDULED'" },
        { table: "kursi_jadwal", role: "Seat availability per schedule", constraints: "UNIQUE (jadwal_id, kursi_id)" },
        { table: "event_pembayaran", role: "Payment provider events", constraints: "UNIQUE (id_event_provider)" },
      ],
    },
    visuals: [
      { title: "Proposed Cloud Topology", caption: "Design proposal from the assessment. Not deployed.", image: `${import.meta.env.BASE_URL}projects/cinemasystem/system-topology.jpg`, alt: "Proposed cinema ticketing cloud topology" },
      { title: "Proposed Booking Flow", caption: "Design of seat selection, hold, payment and refund. Not implemented.", image: `${import.meta.env.BASE_URL}projects/cinemasystem/flowchart-pemesanan.jpg`, alt: "Proposed ticket booking flowchart" },
      { title: "Database Entity Relationship Diagram (ERD)", caption: "The 14-table schema.", image: `${import.meta.env.BASE_URL}projects/cinemasystem/database-erd.jpg`, alt: "CinemaSystem database ERD" },
    ],
    verification: {
      summary: "Go unit tests and API integration tests.",
      checks: [
        "Login and role permissions.",
        "Creating an overlapping schedule returns 409 SCHEDULE_CONFLICT.",
        "A cancelled time slot can be scheduled again.",
        "Production config rejects the default JWT secret.",
      ],
    },
  },
  {
    id: "devscout",
    badge: "FEATURED APPLICATION · 2026",
    figNumber: "FIG 04",
    figCaption: "SEARCH, COLLECTIONS & CANDIDATE SCORING",
    title: "DevScout: Developer Sourcing & Comparison Tool",
    subtitle: "GitHub developer sourcing and evaluation workspace with algorithmic scoring and Supabase RLS",
    description:
      "A Vue 3 app that searches GitHub developers, then lets you shortlist, group, annotate, compare and score them. A Hono proxy calls the GitHub API, and Supabase stores each user's data behind Row Level Security.",
    year: "2026",
    type: "Developer Sourcing Tool",
    status: "LIVE APPLICATION",
    client: "Talent Acquisition & Engineering Teams",
    role: "Full-Stack Engineer & Frontend Architect",
    tech: ["Vue 3.5", "TypeScript 6", "Vite 8", "Pinia 3", "Hono 4.7", "Supabase", "Tailwind CSS 4.3", "Chart.js 4.5"],
    thumbnail: `${import.meta.env.BASE_URL}devscout-dashboard.png`,
    thumbnailWebp: `${import.meta.env.BASE_URL}devscout-dashboard.webp`,
    imgWidth: 1909,
    imgHeight: 1080,
    demoUrl: "https://dev-scout-lac.vercel.app",
    githubUrl: "https://github.com/yesterdaygrace/DevScout",
    stats: [
      {
        label: "Candidate Scoring",
        value: "6-Factor Algorithm",
        detail: "Weights repository quality, open-source activity, languages, community, recent activity and consistency",
      },
      {
        label: "Rate-Limit Protection",
        value: "Two-Tier Caching",
        detail: "30-minute caches in the browser and the Hono proxy, plus a request queue",
      },
      {
        label: "Multi-Tenant Security",
        value: "Supabase RLS",
        detail: "PostgreSQL Row Level Security isolating each user's collections and notes",
      },
      {
        label: "Skill Aggregation",
        value: "Promise.allSettled",
        detail: "Aggregates language bytes across up to 20 non-fork repositories with Chart.js display",
      },
    ],
    executiveSummary: {
      problem:
        "Technical recruiters evaluate developers across disconnected browser tabs: GitHub profiles, LinkedIn pages, and private spreadsheets. GitHub's API has strict rate limits, and notes kept by hand get lost.",
      solution:
        "Developed a dedicated recruitment workspace that treats GitHub as the source of truth. Features a Hono backend proxy with a server-side token and caching, a 6-factor candidate scoring rubric, side-by-side profile comparisons, and Supabase PostgreSQL persistence with Row Level Security.",
      outcome:
        "One place to search, shortlist, group, annotate, compare and score developers. A demo mode runs with no setup.",
    },
    architecture: {
      topology:
        "Vue 3 single-page application served via Vite communicates with a Hono API proxy on Node. The proxy validates requests with Zod, applies rate limiting, and queries the GitHub REST API with a server-side token. User collections and notes persist to Supabase PostgreSQL secured by Row Level Security.",
      stackDetails: [
        {
          category: "Frontend Framework",
          tech: "Vue 3.5 & Composition API",
          rationale: "Clean state separation using <script setup>, TypeScript 6, and reactive Pinia stores.",
        },
        {
          category: "Backend Proxy",
          tech: "Hono 4.7 & Zod",
          rationale: "Lightweight request-id tracing, CORS handling, rate limiting, and OpenAPI docs.",
        },
        {
          category: "Database & Auth",
          tech: "Supabase (PostgreSQL 15)",
          rationale: "Provides instant auth, relation integrity, and per-user row isolation via RLS policies.",
        },
        {
          category: "Data Visualization",
          tech: "Chart.js 4.5 & vue-chartjs",
          rationale: "Renders interactive doughnut charts representing candidate language byte distributions.",
        },
      ],
    },
    keyDecisions: [
      {
        title: "Two-Tier Caching & Rate-Limit Queue",
        problem:
          "GitHub API enforces a 60 req/hr unauthenticated limit or 5,000 req/hr authenticated limit, quickly exhausted during recruiter search sessions.",
        decision:
          "Built a two-tier caching architecture: 30-minute in-memory caches in the browser (100 entries) and in Hono (200 entries), backed by a client concurrency queue (MAX_CONCURRENT=10).",
        impact:
          "Repeat requests are served from cache, which saves GitHub API quota.",
      },
      {
        title: "6-Factor Weighted Scoring Model",
        problem:
          "Recruiters often evaluate GitHub profiles purely on vanity stars or follower counts, which do not reflect engineering depth.",
        decision:
          "Score 0 to 100 from repository quality (20%), community engagement (20%), recent activity (20%), open-source activity (15%), project consistency (15%) and language diversity (10%).",
        impact:
          "A consistent baseline that places candidates in five ranks from Emerging to Exceptional.",
      },
      {
        title: "Supabase Row Level Security (RLS)",
        problem:
          "Recruiter notes, candidate ratings, and custom pipelines contain private hiring data that must never leak between accounts.",
        decision:
          "Configured PostgreSQL Row Level Security policies where user_id = auth.uid() so each user reaches only their own rows.",
        impact:
          "Multi-tenant isolation is enforced directly by the database engine, preventing cross-tenant data exposure.",
      },
    ],
    features: [
      {
        name: "GitHub Developer Discovery & Filter Engine",
        description:
          "Multi-parameter search filtering developers by location, primary language, follower count, and public repository counts.",
        technicalImplementation:
          "Translates form parameters into GitHub search qualifiers with page-based results through the Hono proxy.",
      },
      {
        name: "Side-by-Side Candidate Comparison",
        description:
          "Compares 2 to 3 candidate profiles simultaneously across code metrics, language distributions, and commit frequency.",
        technicalImplementation:
          "Reads profile metrics from Pinia compare store and renders comparative metric rows with difference highlighting.",
      },
      {
        name: "Candidate Collections",
        description:
          "Organizes sourced developers into named groups (e.g. Backend Lead, Q2 Interns).",
        technicalImplementation:
          "Persists collections and collection items to Supabase tables.",
      },
      {
        name: "Markdown Notes & Tag Taxonomy",
        description:
          "Allows hiring teams to keep Markdown notes and tags on each candidate.",
        technicalImplementation:
          "Provides in-browser markdown editor with real-time preview and tag indexing.",
      },
    ],
    dataIntegrity: {
      summary:
        "Supabase PostgreSQL manages user sessions and relational candidate data with strict foreign key constraints and per-user row level policies.",
      rules: [
        "Every collection and note is owned by a single user: user_id = auth.uid().",
        "Zod validation on the Hono proxy enforces parameter boundaries before external calls.",
        "Candidate scores are calculated deterministically from verifiable GitHub API attributes.",
        "Demo mode isolates state to browser session without contaminating production databases.",
      ],
      schemaHighlights: [
        {
          table: "collections",
          role: "Candidate grouping pipelines created by recruiters",
          constraints: "PRIMARY KEY (id), FOREIGN KEY (user_id), RLS ENABLED",
        },
        {
          table: "collection_members",
          role: "Developer references associated with specific collections",
          constraints: "FOREIGN KEY (collection_id), RLS ENABLED",
        },
        {
          table: "notes",
          role: "Markdown notes and tags recorded for individual candidates",
          constraints: "PRIMARY KEY (id), FOREIGN KEY (user_id), RLS ENABLED",
        },
        {
          table: "saved_searches",
          role: "Saved search queries with JSONB filter parameters",
          constraints: "FOREIGN KEY (user_id), JSONB filters column, RLS ENABLED",
        },
      ],
    },
    visuals: [
      {
        title: "Developer Sourcing Dashboard",
        caption: "Main recruitment dashboard showing candidate search, shortlisted profiles, and pipeline metrics.",
        image: `${import.meta.env.BASE_URL}devscout-dashboard.png`,
        alt: "DevScout Sourcing Dashboard",
      },
    ],
    verification: {
      summary:
        "Covered by Vitest unit tests for composables and utilities, Playwright end-to-end test suites, and live Vercel deployments.",
      checks: [
        "Playwright specs cover login, search, shortlist, collections, notes and saved searches.",
        "Unit tests cover scoring, stores, the GitHub service and input sanitising.",
        "Row Level Security is enabled on all 7 tables.",
        "Validated live demo deployment runs zero-config on Vercel with automated API rewrites.",
      ],
    },
  },
  {
    id: "nodex",
    badge: "FULL-STACK WORKSPACE · 2025 - 2026",
    figNumber: "FIG 05",
    figCaption: "REACTIVE NOTE CARDS & TAG WORKSPACE",
    title: "Nodex: Minimalist Workspace & Note Engine",
    subtitle: "High-speed notes platform with Go Gin REST API, PostgreSQL persistence, and Dokploy VPS pipeline",
    description:
      "A fast, distraction-free markdown note-taking workspace backed by a Go (Gin) REST API, PostgreSQL database, and a Vue 3 / Vite reactive frontend. Implements real-time tag filtering, pinned notes prioritization, and responsive card layouts.",
    year: "2025 - 2026",
    type: "Full-Stack Notes Platform",
    status: "FULL-STACK WEB APP",
    client: "Open Source Developer Workspace",
    role: "Full-Stack Software Engineer",
    tech: ["Go 1.25", "Gin", "PostgreSQL 16", "GORM", "Vue 3", "Vite", "Tailwind CSS", "Docker", "Dokploy"],
    thumbnail: `${import.meta.env.BASE_URL}nodex-dashboard.png`,
    thumbnailWebp: `${import.meta.env.BASE_URL}nodex-dashboard.webp`,
    imgWidth: 1440,
    imgHeight: 900,
    githubUrl: "https://github.com/yesterdaygrace/Nodex",
    stats: [
      {
        label: "Backend Speed",
        value: "Sub-5ms Response",
        detail: "Compiled Go Gin binary serving REST routes with GORM query optimization",
      },
      {
        label: "Database Engine",
        value: "PostgreSQL 16",
        detail: "Structured relational tables for notes and tags with B-tree index support",
      },
      {
        label: "Deployment Spec",
        value: "Dokploy on Linux VPS",
        detail: "Docker containerization, Traefik reverse proxy, and automated SSL termination",
      },
      {
        label: "Frontend Architecture",
        value: "Vue 3 & Vite",
        detail: "Instant reactive tag filtering, pinned note pinning, and markdown previews",
      },
    ],
    executiveSummary: {
      problem:
        "Modern note-taking tools are often encumbered by slow Electron desktop runtimes, proprietary database formats, and complex synchronization systems that get in the way of fast writing and clear note organization.",
      solution:
        "Built a minimalist, high-speed note engine combining a compiled Go (Gin) REST backend with a reactive Vue 3 / Vite frontend and PostgreSQL storage. Designed a clear production deployment specification using Dokploy and Docker on a Linux VPS.",
      outcome:
        "Delivered an instantaneous markdown note-taking workspace with clean REST API contracts, low server resource consumption, and predictable database persistence.",
    },
    architecture: {
      topology:
        "Client browser renders a Vue 3 SPA communicating via Axios to a Go Gin server running inside a Docker container. In production, Dokploy manages the deployment on a Linux VPS with Traefik handling reverse proxying, TLS termination, and health check monitoring. PostgreSQL stores notes, tags, and relational associations.",
      stackDetails: [
        {
          category: "Backend Engine",
          tech: "Go 1.25 & Gin",
          rationale: "Small compiled binary footprint, rapid startup, and typed HTTP handler safety.",
        },
        {
          category: "Database Layer",
          tech: "PostgreSQL 16 & GORM",
          rationale: "Relational foreign key constraints, timestamp auditing, and query indexing.",
        },
        {
          category: "Frontend Layer",
          tech: "Vue 3, Vite & Tailwind CSS",
          rationale: "Reactive state bindings, instant client filtering, and responsive card grids.",
        },
        {
          category: "Infrastructure",
          tech: "Docker & Dokploy on Linux VPS",
          rationale: "Automated container builds, Traefik reverse proxying, and zero-downtime restarts.",
        },
      ],
    },
    keyDecisions: [
      {
        title: "Compiled Go REST Service over Bulky Runtimes",
        problem:
          "Heavy application servers consume hundreds of megabytes of memory even while idle.",
        decision:
          "Implemented the backend as a single compiled Go binary using Gin and GORM.",
        impact:
          "Memory footprint stays below 30MB at idle, and API endpoints respond in under 5 milliseconds.",
      },
      {
        title: "Relational Tag & Note Normalization",
        problem:
          "Storing tags as comma-separated text strings in note rows makes filtering slow and prevents tag rename refactoring.",
        decision:
          "Created distinct notes and tags entities with a relational join table and B-tree indexes.",
        impact:
          "Instant tag filtering across thousands of notes with clean relational integrity.",
      },
      {
        title: "Dokploy Containerized Deployment Specification",
        problem:
          "Public portfolio live demos often fail if manual VPS setups require complex maintenance or exposed ports.",
        decision:
          "Authored a comprehensive production deployment specification (DEPLOY.md) utilizing Dokploy, Docker Compose, Traefik HTTPS, and container healthchecks.",
        impact:
          "Provides a reproducible, production-like deployment pipeline that can be spun up on any Linux VPS with one command.",
      },
    ],
    features: [
      {
        name: "Reactive Note Management & Card Grid",
        description:
          "Create, edit, pin, and archive notes with responsive card grid layouts.",
        technicalImplementation:
          "Vue 3 reactive state updates DOM immediately while syncing changes via REST API calls.",
      },
      {
        name: "Real-Time Tag Filtering & Search",
        description:
          "Instant client-side filtering by single or multiple tags with note count badges.",
        technicalImplementation:
          "Maintains indexed tag dictionaries for zero-latency UI list filtering.",
      },
      {
        name: "Markdown Content Editing",
        description:
          "Distraction-free markdown editor with formatted heading, list, and code block rendering.",
        technicalImplementation:
          "Parses markdown text into semantic HTML while sanitizing rendered output.",
      },
      {
        name: "Dockerized Multi-Stage Builds",
        description:
          "Lightweight production container images packaging compiled Go binaries.",
        technicalImplementation:
          "Multi-stage Dockerfile compiles Go code in build stage and runs in minimal Alpine runtime.",
      },
    ],
    dataIntegrity: {
      summary:
        "PostgreSQL 16 enforces data integrity through primary keys, foreign key cascades, and timestamp auditing.",
      rules: [
        "Every note must have a title and non-empty content payload.",
        "Foreign key constraints on note_tags cascade deletions when a note is removed.",
        "Database connections use connection pooling and parameterized SQL queries to prevent injection.",
      ],
      schemaHighlights: [
        {
          table: "notes",
          role: "Main note entity storing titles, markdown content, and pinned status",
          constraints: "PRIMARY KEY (id), NOT NULL (title), TIMESTAMP created_at/updated_at",
        },
        {
          table: "tags",
          role: "Reusable categorization tags",
          constraints: "PRIMARY KEY (id), UNIQUE (name)",
        },
        {
          table: "note_tags",
          role: "Relational join table linking notes and tags",
          constraints: "PRIMARY KEY (note_id, tag_id), FOREIGN KEY cascades",
        },
      ],
    },
    visuals: [
      {
        title: "Reactive Note Workspace",
        caption: "Main workspace view displaying active notes, category tags, and responsive card layouts.",
        image: `${import.meta.env.BASE_URL}nodex-dashboard.png`,
        alt: "Nodex Note Workspace",
      },
    ],
    verification: {
      summary:
        "Verified with Go automated test suites, REST endpoint integration tests, and Docker container verification.",
      checks: [
        "Tested REST CRUD endpoints verifying 200, 201, 400, and 404 HTTP status responses.",
        "Verified database foreign key cascade behavior upon note deletion.",
        "Confirmed Docker container starts cleanly with healthy status under 30MB memory.",
      ],
    },
  },
  {
    id: "inventra",
    badge: "FULL-STACK SYSTEM · 2026",
    figNumber: "FIG 06",
    figCaption: "TRANSACTION & MOVEMENT LEDGER VIEW",
    title: "Inventra: Multi-Warehouse Inventory Management",
    subtitle:
      "Vertical-slice Go/PostgreSQL inventory engine with row-locked movements, append-only ledger, idempotency keys, and 4-role RBAC",
    description:
      "Multi-warehouse inventory platform built with Go 1.24 (Gin, GORM), PostgreSQL 17, and React 19. Features row-locked stock receive/issue/transfer operations, an append-only ledger with window-function running balances, idempotency keys, reservations with lazy expiry, 4-role RBAC, and CSV reports. Adjustments and cycle-count approval workflows exist on the API; dedicated UI screens are planned.",
    year: "2026",
    type: "Full-Stack Inventory Platform",
    status: "ACTIVE DEVELOPMENT",
    client: "Personal Portfolio Project",
    role: "Full-Stack & Backend Engineer",
    tech: [
      "Go 1.24",
      "Gin",
      "GORM",
      "PostgreSQL 17",
      "React 19",
      "TypeScript 5.7",
      "TanStack Query 5",
      "Docker Compose",
    ],
    thumbnail: `${import.meta.env.BASE_URL}inventra-dashboard.png`,
    thumbnailWebp: `${import.meta.env.BASE_URL}inventra-dashboard.webp`,
    imgWidth: 1905,
    imgHeight: 1120,
    githubUrl: "https://github.com/yesterdaygrace/Inventra",
    stats: [
      {
        label: "Backend Modules",
        value: "10+ Vertical Slices",
        detail: "Auth, product, category, warehouses, inventory, adjustment, cyclecount, dashboard, report, activitylog",
      },
      {
        label: "Migrations",
        value: "13 SQL Pairs",
        detail: "Embedded golang-migrate schema evolution covering ledger, reservations, adjustments, and cycle counts",
      },
      {
        label: "RBAC Roles",
        value: "4 Roles",
        detail: "ADMIN (20 perms), WAREHOUSE_MANAGER (15), STAFF (10), and VIEWER (6) enforced via middleware",
      },
      {
        label: "Concurrency Guard",
        value: "FOR UPDATE + Keys",
        detail: "Row-level locking plus 24h hashed Idempotency-Key deduplication on stock mutations",
      },
    ],
    executiveSummary: {
      problem:
        "Inventory apps often lose accuracy under concurrent stock-outs, duplicated retries, or direct edits to stored balance columns without an auditable history.",
      solution:
        "Built a vertical-slice Go/Gin API backed by PostgreSQL 17 with transactional row locking, an append-only inventory_ledger, lazy reservation expiry, rotating JWT refresh families, and a React 19 / TanStack Query web workspace.",
      outcome:
        "Core catalog, warehouse, inventory movement, reporting, user management, and audit log screens are wired end-to-end. Adjustment and cycle-count approval routes exist on the backend, while their dedicated UI pages and later roadmap phases (batches, expiry/FEFO, WAC/FIFO costing, reorder planning) remain unbuilt.",
    },
    architecture: {
      topology:
        "React 19 SPA (Vite, TanStack Query, React Router 7, Tailwind CSS 4) → Go 1.24 / Gin REST API (/api/v1, /healthz, /swagger) → Router → Handler → Service → Repository (GORM/pgx) → PostgreSQL 17.",
      stackDetails: [
        {
          category: "Backend API",
          tech: "Go 1.24, Gin 1.11, GORM 1.31, Zap, Viper, Swaggo",
          rationale: "Strict one-way layering per vertical slice keeps domain logic testable and decoupled from HTTP transport.",
        },
        {
          category: "Database & Migrations",
          tech: "PostgreSQL 17, golang-migrate 4.19",
          rationale: "Supports row-level locks, window functions for running ledger balances, and versioned SQL migrations.",
        },
        {
          category: "Frontend",
          tech: "React 19, TypeScript 5.7, Radix UI, TanStack Query 5, Recharts",
          rationale: "Typed SPA parsing the {data, meta} envelope and stable error codes across all modules.",
        },
        {
          category: "Auth & Hardening",
          tech: "JWT HS256, bcrypt cost 12, refresh families, rate limiting",
          rationale: "Protects public auth routes and supports refresh-token reuse detection.",
        },
      ],
    },
    keyDecisions: [
      {
        title: "Append-Only Ledger Over Mutable Stock Edits",
        problem: "Overwriting quantity fields directly hides who changed stock and breaks reconciliation.",
        decision: "Recorded stock movements in inventory_ledger and computed running balances via SQL window functions on read.",
        impact: "Every receive, issue, and paired transfer leaves an immutable record.",
      },
      {
        title: "Backend-First Approval Workflows & Honest Gaps",
        problem: "Docs and UI lag behind backend modules built across phases.",
        decision: "Kept adjustment (/adjustments) and cycle-count (/cycle-counts) routes gated by role and permission while noting dedicated UI pages are not yet added.",
        impact: "Prevents unreviewed direct stock edits; note that /activity in web/src/App.tsx currently gates to ADMIN only even though WAREHOUSE_MANAGER holds audit.read in permission.go.",
      },
    ],
    features: [
      {
        name: "Stock Receive, Issue & Transfer",
        description: "Multi-warehouse movements checked against available stock (on-hand minus active reserved).",
        technicalImplementation: "Transactional GORM operations with SELECT ... FOR UPDATE locking and paired transfer_id entries.",
      },
      {
        name: "4-Role RBAC & Activity Audit",
        description: "Database-backed roles and permissions recorded alongside mutation activity logs.",
        technicalImplementation: "internal/auth/permission.go defines ADMIN, WAREHOUSE_MANAGER, STAFF, and VIEWER (README still mentions only ADMIN and STAFF).",
      },
      {
        name: "Adjustments & Cycle Counts API",
        description: "Pending adjustment submissions with manager approval and warehouse-scoped cycle-count plans.",
        technicalImplementation: "Implemented in internal/adjustment and internal/cyclecount with migrations 000011–000013; frontend screens are pending.",
      },
      {
        name: "Reports & CSV Export",
        description: "Catalog value summaries and downloadable CSV exports.",
        technicalImplementation: "Server-side aggregation endpoints under internal/report wired to web/src/pages/reports.tsx.",
      },
    ],
    dataIntegrity: {
      summary:
        "PostgreSQL enforces foreign keys, check constraints, unique SKU-per-warehouse keys, and idempotency records so concurrent requests cannot overdraw or duplicate movements.",
      rules: [
        "Available stock is computed as on-hand minus active (unexpired) reservations inside the locking transaction.",
        "Replaying the same Idempotency-Key returns the stored response; reusing a key with a different body returns HTTP 409.",
        "Adjustment approval and rejection require ADMIN or WAREHOUSE_MANAGER roles.",
        "Roadmap phases for batch tracking, expiry/FEFO, WAC/FIFO costing, valuation, and reorder recommendations are not yet implemented.",
      ],
      schemaHighlights: [
        {
          table: "inventory_ledger",
          role: "Immutable log of stock movements and paired warehouse transfers",
          constraints: "Append-only rows, transfer_id pairing, window-function running balance on read",
        },
        {
          table: "roles / role_permissions",
          role: "Database-backed RBAC assignments across 4 built-in roles",
          constraints: "Composite PK on role_permissions, chk_roles_name check constraint",
        },
        {
          table: "idempotency_keys",
          role: "Deduplicates retried mutation requests over a 24h TTL",
          constraints: "Hashed request keys and stored response payloads",
        },
      ],
    },
    visuals: [
      {
        title: "Products Catalog",
        caption: "Searchable SKU catalog with category filters, pricing, and pagination.",
        image: `${import.meta.env.BASE_URL}projects/inventra/products-list.png`,
        alt: "Inventra products catalog screenshot",
      },
      {
        title: "Stock Summary & Reports",
        caption: "Category-level quantity and value totals with CSV export actions.",
        image: `${import.meta.env.BASE_URL}projects/inventra/reports.png`,
        alt: "Inventra reports screenshot",
      },
    ],
    verification: {
      summary:
        "Audited against repository source code, migrations, and docs/ROADMAP.md. Note: repo dashboard screenshots were omitted here because their Recharts areas rendered blank during capture, and web/package.json currently lists agentation under dependencies rather than devDependencies. The live Vercel demo returned HTTP 500 at review time, so no live demo link is attached.",
      checks: [
        "Concurrency scenario tests (100 stock, concurrent 70 + 50 issue) documented as passing against real PostgreSQL in docs/ROADMAP.md.",
        "Verified 4-role RBAC definitions in internal/auth/permission.go and approval routing in internal/adjustment/router.go.",
        "Verified transactions, products, and reports screenshots visually before inclusion.",
      ],
    },
  },
  {
    id: "stellam",
    badge: "DESKTOP UTILITY · 2026",
    figNumber: "FIG 07",
    figCaption: "STARRED REPO LIBRARY & CATEGORY FILTER GRID",
    title: "Stellam: GitHub Starred Repo Organizer",
    subtitle:
      "Local-first Tauri 2 and Svelte 5 desktop app that syncs, caches, and auto-classifies GitHub stars",
    description:
      "Local-first desktop app built with Tauri 2, Svelte 5, and TypeScript that caches your GitHub starred repositories on one paginated page. Auto-classifies stars into mcp, skill, design, app, or other from topics, descriptions, and README snippets, with locked manual overrides, custom categories, incremental sync, and HTTP scoped strictly to api.github.com.",
    year: "2026",
    type: "Desktop Utility",
    status: "LOCAL DESKTOP TOOL",
    client: "Personal Project",
    role: "Creator & Full-Stack Engineer",
    tech: [
      "Tauri 2",
      "Rust",
      "SvelteKit 2",
      "Svelte 5",
      "TypeScript 6",
      "Tailwind CSS 4",
      "Vitest 5",
    ],
    thumbnail: `${import.meta.env.BASE_URL}stellam-dashboard.png`,
    thumbnailWebp: `${import.meta.env.BASE_URL}stellam-dashboard.webp`,
    imgFit: "contain",
    imgWidth: 1104,
    imgHeight: 836,
    githubUrl: "https://github.com/yesterdaygrace/stellam",
    stats: [
      {
        label: "Network Scope",
        value: "api.github.com",
        detail: "Enforced by Tauri capability permissions in src-tauri/capabilities/default.json",
      },
      {
        label: "Built-in Categories",
        value: "5 + Custom",
        detail: "Auto-detects mcp, skill, design, app, or other; users can add custom tabs",
      },
      {
        label: "Sync Strategy",
        value: "Incremental + 7d Full",
        detail: "Stops paging at the first known star; weekly full resync clears unstarred repos",
      },
      {
        label: "README Fetch Pool",
        value: "5 Concurrent",
        detail: "Reads only the first 2,000 characters for new repos still marked other",
      },
    ],
    executiveSummary: {
      problem:
        "GitHub's default starred list lacks fast local caching, custom grouping, and automatic sorting once you accumulate hundreds of tools, MCP servers, UI kits, and apps.",
      solution:
        "Built a single-user Tauri 2 + SvelteKit SPA that fetches stars from GitHub on the Rust HTTP side (avoiding browser CORS limits), classifies each repo with deterministic keyword rules, and caches results locally via tauri-plugin-store.",
      outcome:
        "Provides offline/rate-limit resilience, paginated filtering (9 cards per page), and user-locked manual overrides so resyncs never erase hand-picked categories.",
    },
    architecture: {
      topology:
        "Svelte 5 static SPA (SvelteKit 2 adapter-static, shadcn-svelte / bits-ui) → Tauri 2 invoke bridge → plugin-http (api.github.com only), plugin-store (stellam.json), plugin-opener.",
      stackDetails: [
        {
          category: "Desktop Shell",
          tech: "Tauri 2 (Rust, edition 2024)",
          rationale: "Native window with scoped capability permissions and direct Rust HTTP requests.",
        },
        {
          category: "Frontend",
          tech: "SvelteKit 2, Svelte 5 runes, TypeScript 6, Tailwind CSS 4",
          rationale: "Minimal reactive state for filtering, sorting, pagination, and custom categories.",
        },
        {
          category: "Persistence",
          tech: "@tauri-apps/plugin-store (stellam.json)",
          rationale: "Stores cached repos, sync timestamps, custom category names, and the user token locally.",
        },
        {
          category: "Testing",
          tech: "Vitest 5",
          rationale: "Unit tests cover classification rules and sync merge behavior.",
        },
      ],
    },
    keyDecisions: [
      {
        title: "Locked Manual Overrides on Sync",
        problem: "Automatic classification shouldn't revert categories a user already corrected.",
        decision: "Added categoryLocked on each Repo record; mergeStars preserves locked choices and retains prior non-other categories when topics/description alone match nothing.",
        impact: "Incremental and full syncs stay safe without clobbering user curation.",
      },
      {
        title: "Lazy README Inspection",
        problem: "Fetching a README for every starred repo would burn GitHub API quota.",
        decision: "Fetch READMEs only for newly starred repos still classified as other, capped at 2,000 characters and concurrency 5.",
        impact: "Improves classification accuracy while keeping rate-limit usage low.",
      },
    ],
    features: [
      {
        name: "Deterministic Classifier",
        description: "First-match priority rules across topics, descriptions, and README snippets.",
        technicalImplementation: "src/lib/classify.ts checks mcp → skill → design → app, falling back to other.",
      },
      {
        name: "Incremental & Weekly Full Sync",
        description: "Fast single-page refresh for new stars plus full reconciliation to remove unstarred repos.",
        technicalImplementation: "src/lib/sync.ts merges fresh items ahead of cached repos and gracefully ignores README fetch errors.",
      },
      {
        name: "Offline Cache & Error Recovery",
        description: "Keeps showing saved stars during rate limits or network failures; re-opens token form on HTTP 401.",
        technicalImplementation: "src/lib/github.ts categorizes errors into auth, rate_limit, network, and http.",
      },
    ],
    dataIntegrity: {
      summary:
        "All state persists in a single local JSON store file managed by Tauri without any backend server or cloud sync.",
      rules: [
        "Outbound HTTP is restricted strictly to https://api.github.com/* via Tauri capabilities.",
        "Each repo holds exactly one category; built-in categories cannot be deleted or renamed.",
        "Limitation: the GitHub PAT (Starring: Read-only) is stored as plaintext in stellam.json rather than an OS keychain.",
        "Desktop-only: opening the Vite dev server in a standard browser fails without the Tauri invoke runtime.",
      ],
      schemaHighlights: [
        {
          table: "stellam.json → token",
          role: "GitHub personal access token for /user/starred requests",
          constraints: "Plaintext local storage; flagged in storage.ts for future keychain upgrade",
        },
        {
          table: "stellam.json → repos",
          role: "Cached starred repo metadata and category assignment",
          constraints: "Includes optional categoryLocked flag preserved across syncs",
        },
        {
          table: "stellam.json → categories",
          role: "User-defined category names in creation order",
          constraints: "Built-in categories remain implicit and immutable",
        },
      ],
    },
    visuals: [],
    verification: {
      summary:
        "Audited source code (classify.ts, github.ts, sync.ts, storage.ts, capabilities/default.json) and captured the running Tauri desktop window with 170 synced starred repos across built-in and custom categories.",
      checks: [
        "Unit test files present for classify.test.ts and sync.test.ts.",
        "Verified capability sandbox allows HTTP exclusively to https://api.github.com/*.",
        "Visually verified desktop window capture showing category chips, card dropdowns, and pagination.",
      ],
    },
  },
  {
    id: "herdr-quick-commands",
    badge: "DEVELOPER TOOLING · 2026",
    figNumber: "FIG 08",
    figCaption: "SEARCHABLE QUICK COMMANDS POPUP",
    title: "herdr-quick-commands: One-Click Command Launcher",
    subtitle:
      "Keyboard-driven herdr-app mod for saving shell commands and agent prompts launched in new tabs",
    description:
      "Keyboard-driven mod for herdr-app that saves shell commands and agent prompts for one-click launch in a new tab. Includes live search, global or per-project scoping, duplicate/edit/delete controls, installed agent discovery, and an optional tab-bar button showing the last-run command.",
    year: "2026",
    type: "Developer Tooling / Mod",
    status: "PERSONAL TOOLING",
    client: "Personal Project",
    role: "Author",
    tech: ["JavaScript", "GPUI-Kit", "herdr-app API", "Shell"],
    thumbnail: `${import.meta.env.BASE_URL}herdr-quick-commands-dashboard.png`,
    thumbnailWebp: `${import.meta.env.BASE_URL}herdr-quick-commands-dashboard.webp`,
    imgWidth: 467,
    imgHeight: 389,
    imgFit: "contain",
    githubUrl: "https://github.com/yesterdaygrace/herdr-quick-commands",
    stats: [
      {
        label: "Mods Included",
        value: "2 + Snippet",
        detail: "quick-commands popup, quick-command-edit dialog, and optional tab-bar-button.js",
      },
      {
        label: "Command Scoping",
        value: "Global / Project",
        detail: "Project-scoped commands appear only when the active space name matches",
      },
      {
        label: "Actions",
        value: "Terminal / Agent",
        detail: "Runs shell commands keeping the shell open, or launches an installed agent with the prompt",
      },
      {
        label: "State Storage",
        value: "shared.json",
        detail: "Persists quick-commands and quick-commands.last inside herdr shared state",
      },
    ],
    executiveSummary: {
      problem:
        "Starting project dev servers, running typechecks, or kicking off recurring agent prompts often means retyping the same cd paths and flags every session.",
      solution:
        "Built a pair of lightweight GPUI-kit mods for herdr-app that store saved commands in herdr's shared state and open them in a new tab from a searchable popup (alt-q) or an optional tab-bar button.",
      outcome:
        "Cuts repetitive startup commands down to a hotkey + Enter or a single click on the last-run tab-bar button.",
    },
    architecture: {
      topology:
        "herdr-app runtime → mods/quick-commands (popup + runCommand) & mods/quick-command-edit (dialog) → herdr shared state (quick-commands, quick-commands.last); optional tab-bar-button.js snippet.",
      stackDetails: [
        {
          category: "UI Layer",
          tech: "JavaScript, gpui-kit, gpui-base",
          rationale: "Native views using herdr's theme tokens, InputState, TextareaState, and keyboard handlers.",
        },
        {
          category: "Integration",
          tech: "herdr mod API (run, spaces, knownAgents, shared)",
          rationale: "Creates tabs or spaces directly and discovers installed agents at edit time.",
        },
        {
          category: "Installer",
          tech: "POSIX shell (install.sh)",
          rationale: "Copies mods into ~/.config/herdr-app/mods without overwriting existing installs.",
        },
      ],
    },
    keyDecisions: [
      {
        title: "Keep Shell Open After Execution",
        problem: "Commands that exit or finish (like git status) immediately close a raw tab.",
        decision: "Wrap shell commands in sh -c with a trailing exec \"${SHELL:-sh}\" so the interactive shell stays open.",
        impact: "Output remains readable and users can keep working in the spawned tab.",
      },
      {
        title: "Non-Overwriting Installer",
        problem: "Re-running install.sh shouldn't clobber local tweaks inside a user's mods folder.",
        decision: "Skip mod directories that already exist; updates require removing the old folders first.",
        impact: "Safe repeat runs while preserving saved commands in shared.json.",
      },
    ],
    features: [
      {
        name: "Searchable Popup",
        description: "Type to filter by label or command, navigate with arrow keys, press Enter to launch, Esc to close.",
        technicalImplementation: "mods/quick-commands/main.js filters by active space name when project scope is set.",
      },
      {
        name: "Add / Edit Dialog",
        description: "Label, multiline command/prompt textarea, Terminal vs Agent toggle, and Advanced scope picker.",
        technicalImplementation: "mods/quick-command-edit/main.js discovers installed agents via knownAgents() and supports Ctrl+Enter save.",
      },
      {
        name: "Optional Tab-Bar Button",
        description: "One-click ▶ button runs the last-used command; ▾ opens the popup list.",
        technicalImplementation: "Provided as tab-bar-button.js to paste into a cloned tab-bar mod (shipped layouts are read-only).",
      },
    ],
    dataIntegrity: {
      summary:
        "Commands live inside herdr-app's shared state rather than inside the repository, keeping user paths and prompts private.",
      rules: [
        "Both Label and Command are required before saving.",
        "Caveat: if action is set to agent and the selected agent is missing or uninstalled, runCommand() silently falls back to executing c.cmd with sh -c instead of surfacing an error.",
        "Caveat: tab-bar-button.js duplicates runCommand as runQuick.",
        "Delete removes entries immediately without a confirmation dialog.",
      ],
      schemaHighlights: [
        {
          table: "shared.json → quick-commands",
          role: "Array of saved command records",
          constraints: "{ id, name, cmd, action, agent, project }",
        },
        {
          table: "shared.json → quick-commands.last",
          role: "ID of the most recently launched command",
          constraints: "Used by the optional tab-bar ▶ button",
        },
      ],
    },
    visuals: [
      {
        title: "New Quick Command Dialog",
        caption: "Add/edit modal with Terminal vs Agent toggle, multiline command box, and Advanced project scoping.",
        image: `${import.meta.env.BASE_URL}projects/herdr-quick-commands/new-command.png`,
        alt: "herdr-quick-commands new command dialog screenshot",
      },
    ],
    verification: {
      summary:
        "Audited mods/quick-commands/main.js, mods/quick-command-edit/main.js, tab-bar-button.js, and install.sh, and visually inspected both repository screenshots.",
      checks: [
        "Verified popup filtering, row duplicate/edit/delete handlers, and Ctrl+Enter save shortcut in source.",
        "Identified silent sh -c fallback when a saved agent is not installed.",
        "Verified both dark-mode screenshots render crisply with no clipped text.",
      ],
    },
  },
];
