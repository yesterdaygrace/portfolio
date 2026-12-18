import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "junior-se",
    role: "Junior Software Engineer",
    company: "PT Sahabat Unggul International",
    period: "Oct 2026 – Present",
    location: "Indonesia",
    type: "Contract",
    current: true,
    highlights: [
      "Maintain and extend **SUI APPS V2.0**, the factory's internal web and desktop applications.",
      "Work with Human Resources, Production, Finance and Warehouse to gather requirements and improve the system.",
    ],
    description: [
      "Manage **MySQL/MariaDB** databases: backups, query optimization and performance monitoring.",
      "Support **Linux** servers: **Docker** containers, Apache and MySQL services, and system logs.",
      "Maintain technical documentation for code changes, system updates and operating procedures.",
    ],
    tech: ["MySQL", "MariaDB", "Docker", "Apache", "Linux"],
  },
  {
    id: "fullstack-dev",
    role: "Fullstack Web Developer",
    company: "Dana Pensiun Sekolah Kristen",
    period: "Aug 2024 – Dec 2025",
    location: "Remote",
    type: "Internship",
    current: false,
    metrics: [
      { value: "30–40%", label: "Operational Efficiency (self-reported)" },
      { value: "25–30%", label: "Reduced Errors (self-reported)" },
      { value: "0",      label: "Production Downtime" },
    ],
    highlights: [
      "Designed and built a production pension fund information system from scratch, replacing a legacy DOS-based VDOS platform with a modern browser-accessible web application.",
      "Architected multi-module financial system: general ledger, journal processing, cash/bank management, and financial reporting with full role-based access control.",
    ],
    description: [
      "Configured production **Nginx** deployment on **Linux** — **SSL**, reverse proxy, environment management, zero-downtime strategy.",
      "Designed normalized relational schemas optimized for financial audit trails, period-end reconciliation, and complex reporting aggregations.",
      "Implemented workflow automation and multi-layer data validation to reduce manual input errors.",
    ],
    tech: [
      "Laravel",
      "PHP",
      "MySQL",
      "JavaScript",
      "Nginx",
      "Linux",
      "Bootstrap",
    ],
  },
  {
    id: "teaching-assistant",
    role: "Teaching Assistant - Web Developer",
    company: "Satya Wacana Christians University",
    period: "Aug 2024 – Dec 2024",
    location: "On-site",
    type: "Part-time",
    highlights: [
      "Supported 4 web development classes with 100+ students, teaching HTML, CSS, PHP and MySQL fundamentals.",
      "Reviewed 400+ coding assignments for logic, structure and best practices.",
      "Conducted one-on-one debugging sessions — applying root cause analysis to identify conceptual gaps vs. implementation errors.",
    ],
    description: [
      "Provided structured written feedback on algorithm correctness, code quality, and architectural decisions.",
    ],
    tech: ["Bootstrap", "Javascript", "SQL", "Algorithms", "Data Structures"],
  },
];
