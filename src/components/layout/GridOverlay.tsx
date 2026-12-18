import type { CSSProperties } from "react";

/**
 * The faint 12-column grid (8 on tablet, 4 on mobile): hairlines at 5% ink
 * that draw themselves top to bottom on load.
 */
export function GridOverlay() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex justify-center">
      <div
        className="wrap grid-lines grid h-full"
        style={{
          gridTemplateColumns: "repeat(var(--cols), minmax(0, 1fr))",
          columnGap: "var(--gutter)",
        }}
      >
        {Array.from({ length: 12 }, (_, i) => (
          <i
            key={i}
            style={{ "--i": i } as CSSProperties}
            className={`border-x border-line-faint ${i >= 8 ? "hidden lg:block" : i >= 4 ? "hidden md:block" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}
