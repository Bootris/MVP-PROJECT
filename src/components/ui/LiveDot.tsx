/** The orange "live" dot. `pulse` is for the availability chip only. */
export function LiveDot({ size = 7, pulse = false }: { size?: number; pulse?: boolean }) {
  return (
    <i
      aria-hidden="true"
      className={`inline-block shrink-0 rounded-full bg-orange ${pulse ? "dot-live" : ""}`}
      style={{ width: size, height: size }}
    />
  );
}
