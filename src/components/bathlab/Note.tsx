/**
 * A handwritten annotation in BathLab ink, with a drawn arrow, like the
 * notes on BathLab's own sketches. Decorative: the same information is
 * always in the text nearby. Draws itself inside a Drawn wrapper.
 */
const ARROWS = {
  "down-left": "M88 6C70 10 40 22 26 52M26 52l-2-14M26 52l13-6",
  "down-right": "M8 6C26 10 56 22 70 52M70 52l2-14M70 52l-13-6",
  right: "M4 30C26 18 54 16 84 26M84 26l-13-7M84 26l-12 8",
  down: "M40 4C30 22 30 40 44 58M44 58l-1-14M44 58l-11-7",
} as const;

export default function Note({ children, arrow = "down-left", className = "" }: { children: React.ReactNode; arrow?: keyof typeof ARROWS; className?: string }) {
  return (
    <span className={`bl-note bl-note--${arrow} ${className}`} aria-hidden="true">
      <span className="bl-note-txt">{children}</span>
      <svg className="bl-note-arrow" viewBox="0 0 96 64">
        <path d={ARROWS[arrow]} pathLength={1} />
      </svg>
    </span>
  );
}
