import { OsdoMark } from "./Wordmark";

/** The OSDO mark (the last O resting on the D), built from the official wordmark's glyphs. */
export function Mark({ className = "", title }: { className?: string; title?: string }) {
  return <OsdoMark className={className} title={title} />;
}

/** Outline version of the mark for line-drawing animations (single stroke paths). */
export function MarkLines({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="-4 -4 186 250" aria-hidden="true">
      <circle cx="89" cy="72" r="72" pathLength={1} data-stroke />
      <circle cx="89" cy="72" r="46" pathLength={1} data-stroke />
      <path d="M0 242V232A89 89 0 0 1 178 232V242Z" pathLength={1} data-stroke />
      <path d="M28.1 216A63 63 0 0 1 149.9 216Z" pathLength={1} data-stroke />
    </svg>
  );
}
