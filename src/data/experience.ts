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
    summary: "I maintain the factory's internal web and desktop apps (SUI APPS V2.0).",
    description: [
      "Gather requirements from HR, Production, Finance and Warehouse, then build the improvements.",
      "Manage MySQL/MariaDB databases: backups, query tuning and monitoring.",
      "Support Linux servers running Docker, Apache and MySQL.",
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
    summary: "I built a pension fund web system from scratch to replace an old DOS program.",
    description: [
      "Built general ledger, journals, cash and bank, and financial reports, with role-based access.",
      "Designed the database for audit trails and period-end reconciliation.",
      "Deployed it on Linux with Nginx and SSL.",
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
    role: "Teaching Assistant, Web Development",
    company: "Satya Wacana Christian University",
    period: "Aug 2024 – Dec 2024",
    location: "On-site",
    type: "Part-time",
    summary: "I helped teach 4 web development classes with more than 100 students.",
    description: [
      "Taught HTML, CSS, PHP and MySQL basics.",
      "Reviewed more than 400 coding assignments and gave written feedback.",
      "Ran one-on-one debugging sessions.",
    ],
    tech: ["Bootstrap", "Javascript", "SQL", "Algorithms", "Data Structures"],
  },
];
