import { OSDO_WORDMARK } from "./logos";
import { outlines, transformPath, type Matrix } from "@/lib/svgPath";

/**
 * The official OSDO wordmark (League Spartan), traced from the supplied logo.
 * Always rendered in currentColor: black or off-white only.
 * Each letter is its own <g data-letter> so the hero and loading screen can
 * move them; text stays readable to assistive tech via the label.
 */
export default function Wordmark({ className = "", label = "OSDO", letterClass = "wm-letter" }: { className?: string; label?: string | null; letterClass?: string }) {
  return (
    <svg
      className={`wm ${className}`}
      viewBox={OSDO_WORDMARK.viewBox}
      role={label ? "img" : undefined}
      aria-label={label ?? undefined}
      aria-hidden={label ? undefined : true}
      fill="currentColor"
      overflow="visible"
    >
      {OSDO_WORDMARK.letters.map((l, i) => (
        <g key={i} className={letterClass} data-letter={i}>
          <path d={l.d} />
        </g>
      ))}
    </svg>
  );
}

/**
 * The OSDO mark is the final O resting on the D turned on its back. These
 * values move the wordmark's own letters into that mark (wordmark pixel space):
 * the D rotates -90° about its centre and is squashed into the arch; the O
 * shrinks and settles on top.
 */
const [, , D, O] = OSDO_WORDMARK.letters.map((l) => l.box);
const base = D[1] + D[3]; // letters' baseline
const dCx = D[0] + D[2] / 2;
const dCy = D[1] + D[3] / 2;
const oCx = O[0] + O[2] / 2;
const oCy = O[1] + O[3] / 2;
const archW = D[3]; // after the turn, the D's height becomes the arch's width
const archH = archW * 0.556; // proportion of the arch in the OSDO mark
const archScale = archH / D[2];
const ringD = archW * 0.81;
const ringScale = ringD / O[3];
const archTop = base - archH;
const ringCy = archTop - ringD / 2 + 1;

export const MARK_MORPH = {
  d: { rotation: -90, scaleX: archScale, y: base - (dCy + archH / 2), origin: `${dCx} ${dCy}` },
  o: { x: dCx - oCx, y: ringCy - oCy, scale: ringScale, origin: `${oCx} ${oCy}` },
  /** Bounding box of the finished mark, wordmark pixel space. */
  bbox: { x: dCx - archW / 2, y: ringCy - ringD / 2, w: archW, h: base - (ringCy - ringD / 2) },
};

/** SVG transform equal to a GSAP transform about an SVG origin (scale first, then rotation, then translation). */
function svgTransform(t: { x?: number; y?: number; rotation?: number; scale?: number; scaleX?: number; origin: string }) {
  const [ox, oy] = t.origin.split(" ").map(Number);
  const sx = t.scaleX ?? t.scale ?? 1;
  const sy = t.scale ?? 1;
  return `translate(${(t.x ?? 0) + ox} ${(t.y ?? 0) + oy}) rotate(${t.rotation ?? 0}) scale(${sx} ${sy}) translate(${-ox} ${-oy})`;
}

/** The same, as a matrix. */
function matrixOf(t: { x?: number; y?: number; rotation?: number; scale?: number; scaleX?: number; origin: string }): Matrix {
  const [ox, oy] = t.origin.split(" ").map(Number);
  const sx = t.scaleX ?? t.scale ?? 1;
  const sy = t.scale ?? 1;
  const r = ((t.rotation ?? 0) * Math.PI) / 180;
  const [a, b, c, d] = [Math.cos(r) * sx, Math.sin(r) * sx, -Math.sin(r) * sy, Math.cos(r) * sy];
  return [a, b, c, d, (t.x ?? 0) + ox - a * ox - c * oy, (t.y ?? 0) + oy - b * ox - d * oy];
}

/** The box around an outline's points. */
function boxOf(path: string) {
  const n = (path.match(/-?\d*\.?\d+/g) ?? []).map(Number);
  const xs = n.filter((_, i) => i % 2 === 0);
  const ys = n.filter((_, i) => i % 2 === 1);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/**
 * The mark as a building: its arch and ring as one shape, and the two
 * openings in it, the doorway under the arch and the round window above.
 */
export function markBuilding() {
  const arch = transformPath(OSDO_WORDMARK.letters[2].d, matrixOf(MARK_MORPH.d));
  const ring = transformPath(OSDO_WORDMARK.letters[3].d, matrixOf(MARK_MORPH.o));
  // an outline's opening is its smaller ring
  const opening = (path: string) => outlines(path).sort((a, b) => boxOf(a).w - boxOf(b).w)[0];
  return { shape: arch + ring, openings: opening(arch) + opening(ring), door: boxOf(opening(arch)), box: MARK_MORPH.bbox };
}

/**
 * The OSDO mark, built from the wordmark's own D and O so it matches the
 * hero and loading-screen transformation exactly. currentColor only.
 */
export function OsdoMark({ className = "", title }: { className?: string; title?: string }) {
  const { bbox, d, o } = MARK_MORPH;
  const [, , dl, ol] = OSDO_WORDMARK.letters;
  return (
    <svg
      className={className}
      viewBox={`${bbox.x} ${bbox.y} ${bbox.w} ${bbox.h}`}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path d={dl.d} transform={svgTransform(d)} />
      <path d={ol.d} transform={svgTransform(o)} />
    </svg>
  );
}
