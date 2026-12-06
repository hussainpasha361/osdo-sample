import { BATHLAB_LOGO } from "./logos";

/** The official BathLab by OSDO logo, traced from the supplied file. Always in BathLab blue unless set via currentColor. */
export default function BathLabLogo({ className = "", label = "BathLab by OSDO", glyphClass }: { className?: string; label?: string | null; glyphClass?: string }) {
  return (
    <svg
      className={`bl-logo ${className}`}
      viewBox={BATHLAB_LOGO.viewBox}
      fill="currentColor"
      role={label ? "img" : undefined}
      aria-label={label ?? undefined}
      aria-hidden={label ? undefined : true}
    >
      <g data-part="word">
        {BATHLAB_LOGO.word.map((g, i) => (
          <path key={i} d={g.d} className={glyphClass} />
        ))}
      </g>
      <g data-part="by">
        {BATHLAB_LOGO.by.map((g, i) => (
          <path key={i} d={g.d} className={glyphClass} />
        ))}
      </g>
    </svg>
  );
}
