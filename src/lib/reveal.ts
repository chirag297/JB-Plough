import type { CSSProperties } from "react";

export type RevealDirection = "up" | "left" | "right" | "zoom" | "fade";

/** Props that make an element animate in when it scrolls into view. `delay` in ms staggers groups. */
export const reveal = (direction: RevealDirection = "up", delay = 0) => ({
  "data-reveal": direction,
  ...(delay ? { style: { "--reveal-delay": `${delay}ms` } as CSSProperties } : {}),
});
