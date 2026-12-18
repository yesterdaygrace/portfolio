import { Server, Database, Globe, Monitor, ShieldCheck, Terminal, Code2, Drama, ScanSearch, SquareTerminal } from "lucide-react";
import { BRAND_PATHS } from "./brandPaths";

const BRAND_COLOR = "#F7F1E2";

// No brand path for these: a symbol of what the tool does.
const SYMBOLS: Record<string, typeof Code2> = { Playwright: Drama, Semgrep: ScanSearch, Herdr: SquareTerminal };

/** Brand logo for a tool; tools without one get a generic code icon. */
export function SkillLogo({
  name,
  size = 16,
  className = "",
  color = BRAND_COLOR,
}: {
  name: string;
  size?: number;
  className?: string;
  color?: string;
}) {
  const path = BRAND_PATHS[name];
  if (!path) {
    const Symbol = SYMBOLS[name] ?? Code2;
    return <Symbol size={size} color={color} strokeWidth={1.8} className={className} aria-hidden="true" />;
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path fill={color} d={path} />
    </svg>
  );
}

/**
 * Category header SVG icons for the stack categories, colored with #F7F1E2
 */
export function CategoryStackIcon({
  id,
  size = 20,
  className = "",
  color = BRAND_COLOR,
}: {
  id: string;
  size?: number;
  className?: string;
  color?: string;
}) {
  switch (id) {
    case "backend":
      return <Server size={size} color={color} strokeWidth={1.8} className={className} aria-hidden="true" />;
    case "database":
      return <Database size={size} color={color} strokeWidth={1.8} className={className} aria-hidden="true" />;
    case "infrastructure":
      return <Globe size={size} color={color} strokeWidth={1.8} className={className} aria-hidden="true" />;
    case "frontend":
      return <Monitor size={size} color={color} strokeWidth={1.8} className={className} aria-hidden="true" />;
    case "quality":
      return <ShieldCheck size={size} color={color} strokeWidth={1.8} className={className} aria-hidden="true" />;
    default:
      return <Terminal size={size} color={color} strokeWidth={1.8} className={className} aria-hidden="true" />;
  }
}
