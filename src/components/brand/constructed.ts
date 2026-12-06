/**
 * Geometry for the loading screen: "OSDO" built from circles, arcs and one
 * straight stem, with its construction guides, and the numbers that fold it
 * into the mark (the last O resting on the D turned into an arch).
 */
const W = 960;
const H = 270;
const TOP = 34;
const BASE = 236;
const MID = (TOP + BASE) / 2;
const R = (BASE - TOP) / 2; // 101
const SW = 34;

const O1 = { cx: 116, cy: MID };
const S = { x: 372 };
const D = { x: 540 };
const O2 = { cx: 842, cy: MID };

const sTop = R * 0.52;
const strokes = [
  `M${O1.cx - R + SW / 2} ${MID}a${R - SW / 2} ${R - SW / 2} 0 1 0 ${2 * (R - SW / 2)} 0a${R - SW / 2} ${R - SW / 2} 0 1 0 ${-2 * (R - SW / 2)} 0`,
  // S: two stacked arcs
  `M${S.x + sTop * 0.94} ${TOP + SW / 2 + sTop * 0.62}A${sTop} ${sTop} 0 1 0 ${S.x} ${MID}A${sTop} ${sTop} 0 1 1 ${S.x - sTop * 0.94} ${BASE - SW / 2 - sTop * 0.62}`,
  // D: stem and bowl
  `M${D.x} ${TOP + SW / 2}V${BASE - SW / 2}`,
  `M${D.x - SW / 2} ${TOP + SW / 2}H${D.x + 40}A${R - SW / 2} ${R - SW / 2} 0 0 1 ${D.x + 40} ${BASE - SW / 2}H${D.x - SW / 2}`,
  `M${O2.cx - R + SW / 2} ${MID}a${R - SW / 2} ${R - SW / 2} 0 1 0 ${2 * (R - SW / 2)} 0a${R - SW / 2} ${R - SW / 2} 0 1 0 ${-2 * (R - SW / 2)} 0`,
];

const guides = [
  `M0 ${TOP}H${W}`,
  `M0 ${BASE}H${W}`,
  `M0 ${MID}H${W}`,
  `M${O1.cx} 0V${H}`,
  `M${S.x} 0V${H}`,
  `M${D.x} 0V${H}`,
  `M${O2.cx} 0V${H}`,
  `M${O1.cx - R} ${MID}a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0`,
  `M${O2.cx - R} ${MID}a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0`,
  `M${S.x - sTop} ${TOP + SW / 2 + sTop}a${sTop} ${sTop} 0 1 0 ${2 * sTop} 0a${sTop} ${sTop} 0 1 0 ${-2 * sTop} 0`,
];

const nodes: [number, number][] = [
  [O1.cx, MID],
  [S.x, MID],
  [D.x + 40, MID],
  [O2.cx, MID],
  [D.x, TOP],
  [D.x, BASE],
];

/**
 * Geometry for turning the wordmark into the mark (O resting on a D turned
 * into an arch). Used by the loading screen.
 */
export const MORPH = (() => {
  const left = D.x - SW / 2;
  const right = D.x + 40 + R;
  const cx = (left + right) / 2; // centre of the D's outer box
  const dWidth = right - left; // D's horizontal extent (becomes the arch's height)
  const archScale = 0.71; // flattens the bowl to the mark's proportions
  const archTop = MID - (dWidth * archScale) / 2;
  const ring = 0.81; // O to arch width, as in the mark
  const oCy = archTop - R * ring;
  return { cx, cy: MID, archScale, archTop, ring, oCx: O2.cx, oDx: cx - O2.cx, oDy: oCy - MID, bbox: { x: cx - R, y: oCy - R * ring, w: 2 * R, h: MID + (dWidth * archScale) / 2 - (oCy - R * ring) } };
})();

/** Letter index for each stroke, and each letter's centre (for proximity and the click pulse). */
const LETTER_OF_STROKE = [0, 1, 2, 2, 3];
const CENTRES: [number, number][] = [
  [O1.cx, MID],
  [S.x, MID],
  [D.x + 40, MID],
  [O2.cx, MID],
];
/** Shared geometry, used by the loading screen to build the same letters. */
export const GEOM = { W, H, TOP, BASE, MID, R, SW, strokes, guides, nodes, LETTER_OF_STROKE, CENTRES };
