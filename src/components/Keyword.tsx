import type { ReactNode } from "react";
import ShinyText from "./ShinyText";

/** Highlights inline keywords in Vellum warm peach with a single view-triggered shimmer. */
export function Keyword({
  children,
  className = "font-medium",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <ShinyText
      color="#F3C8B4"
      shineColor="#FFF6EC"
      speed={1.6}
      shineWidth={45}
      trigger="view"
      replayOnHover
      className={className}
    >
      {children}
    </ShinyText>
  );
}
