import { useEffect, useRef } from "react";
import { createFrost } from "@/components/canvasui/Frost";

/** One frost pane over the whole window, so every page and section gets it. */
export function FrostOverlay() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Detached source and content: overlay mode only. createFrost listens on the
    // canvas's parent, so keep this canvas a direct child of #root.
    const frost = createFrost(
      { source: document.createElement("canvas"), content: document.createElement("div"), output: ref.current! },
      { opacity: 0.18, quality: 0.5 },
    );
    return () => frost?.destroy();
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 z-20 w-full h-full pointer-events-none print:hidden [mask-image:linear-gradient(to_right,black,transparent_max(48px,50%_-_576px),transparent_calc(100%_-_max(48px,50%_-_576px)),black)]"
    />
  );
}
