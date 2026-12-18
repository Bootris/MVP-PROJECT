import type { CSSProperties, ReactNode } from "react";

/**
 * Renders each line inside a mask so it can rise into view
 * (Storyboard A: "line rises through its mask, 105% → 0").
 */
export function SplitLines({
  lines,
  lineClassName = "",
}: {
  lines: ReactNode[];
  lineClassName?: string;
}) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className={`mask ${lineClassName}`} style={{ "--i": i } as CSSProperties}>
          <span>{line}</span>
        </span>
      ))}
    </>
  );
}
