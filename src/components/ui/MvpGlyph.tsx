/**
 * The MVP Project glyph, concept A "Steps" (design/Mark.dc.html):
 * iteration → MVP → product as three bars, with a crosshair corner tick.
 * Uses currentColor, so it inherits whatever it sits in.
 */
export function MvpGlyph({
  size = 20,
  tick = 1,
  className,
}: {
  size?: number;
  /** Stroke of the corner tick: 1.2 at 16 px, 1 at 20–24 px, .6 when large. */
  tick?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={className}
    >
      <path d="M1 4V1h3" fill="none" stroke="currentColor" strokeWidth={tick} />
      <rect x="3" y="10" width="2.6" height="4" fill="currentColor" />
      <rect x="7" y="7" width="2.6" height="7" fill="currentColor" />
      <rect x="11" y="3.5" width="2.6" height="10.5" fill="currentColor" />
    </svg>
  );
}
