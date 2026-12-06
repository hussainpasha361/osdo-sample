/**
 * BathLab's illustrations: original line drawings in the manner of a
 * Victorian trade catalogue, ink linework with engraved hatching and
 * hand-tinted colour laid slightly off the line, like an old print.
 *
 * Classes: .vi-line (ink, drawn on), .vi-fine (thin ink), .vi-tint (colour
 * wash), .vi-hatch (engraved shading). All purely decorative unless a title
 * is passed.
 */

type Tone = "blue" | "sun" | "coral" | "mint" | "blush" | "paper";
const TINT: Record<Tone, string> = {
  blue: "#8DB4F2",
  sun: "#FFD873",
  coral: "#FF9A80",
  mint: "#A9E6CD",
  blush: "#F8C7D1",
  paper: "#FBF8F1",
};

/** Shared defs: hatch patterns and the hand-drawn wobble. Render once per page. */
export function VictorianDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <pattern id="vi-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#14224D" strokeWidth="1.1" />
        </pattern>
        <pattern id="vi-hatch-x" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#14224D" strokeWidth="0.9" />
          <line x1="0" y1="0" x2="8" y2="0" stroke="#14224D" strokeWidth="0.9" />
        </pattern>
        <filter id="vi-wobble" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="2.2" />
        </filter>
      </defs>
    </svg>
  );
}

type Props = { className?: string; title?: string; tone?: Tone };
const a11y = (title?: string) => (title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const });

/** A roll-top bath on claw-and-ball feet, with a pillar mixer and a few bubbles. */
export function ClawfootTub({ className = "", title, tone = "blush" }: Props) {
  const body =
    "M70 128C66 100 92 90 118 104L482 104C508 90 534 100 530 128C527 148 514 158 509 182C498 246 448 276 398 280L202 280C152 276 102 246 91 182C86 158 73 148 70 128Z";
  return (
    <svg className={`vi vi-tub ${className}`} viewBox="0 0 600 400" {...a11y(title)}>
      <clipPath id="vi-tub-clip">
        <path d={body} />
      </clipPath>
      {/* floor shadow */}
      <ellipse cx="300" cy="352" rx="230" ry="16" fill="url(#vi-hatch)" opacity="0.35" className="vi-hatch" />
      {/* hand-tinted wash, set a touch off the line */}
      <path d={body} className="vi-tint" fill={TINT[tone]} transform="translate(5 4)" />
      {/* engraved shading on the underside */}
      <g clipPath="url(#vi-tub-clip)" className="vi-hatch">
        <path d="M60 200C140 250 260 268 540 196L540 300L60 300Z" fill="url(#vi-hatch)" opacity="0.8" />
        <path d="M60 240C160 282 300 290 540 238L540 300L60 300Z" fill="url(#vi-hatch-x)" opacity="0.6" />
      </g>
      <g className="vi-ink" filter="url(#vi-wobble)">
        <path className="vi-line" pathLength={1} d={body} />
        {/* the rolled rim */}
        <path className="vi-line" pathLength={1} d="M84 128C84 112 100 108 120 118L480 118C500 108 516 112 516 128" />
        <path className="vi-fine" pathLength={1} d="M120 132L480 132" />
        {/* claw-and-ball feet */}
        <path className="vi-line" pathLength={1} d="M150 268C142 292 160 304 150 322C146 332 156 340 166 336C176 340 186 332 182 322C172 306 188 292 180 268" />
        <path className="vi-line" pathLength={1} d="M420 268C412 292 428 304 418 322C414 332 424 340 434 336C444 340 454 332 450 322C440 306 456 292 450 268" />
        <circle className="vi-fine" cx="166" cy="340" r="9" pathLength={1} />
        <circle className="vi-fine" cx="434" cy="340" r="9" pathLength={1} />
        <path className="vi-fine" pathLength={1} d="M156 330l-6 10M176 330l6 10M424 330l-6 10M444 330l6 10" />
        {/* pillar mixer */}
        <path className="vi-line" pathLength={1} d="M290 104V64C290 46 310 46 310 64V104" />
        <path className="vi-line" pathLength={1} d="M300 54C300 26 344 22 352 48C354 56 350 62 346 62" />
        <path className="vi-fine" pathLength={1} d="M272 72H328M268 66v12M332 66v12" />
        <circle className="vi-fine" cx="268" cy="64" r="5" pathLength={1} />
        <circle className="vi-fine" cx="332" cy="64" r="5" pathLength={1} />
        {/* decorative banding */}
        <path className="vi-fine" pathLength={1} d="M110 170C220 196 380 196 490 170" />
        <path className="vi-fine" pathLength={1} d="M300 186m-10 0a10 6 0 1 0 20 0a10 6 0 1 0-20 0" />
      </g>
      {/* bubbles over the rim */}
      <g className="vi-bubbles">
        <circle cx="200" cy="96" r="7" />
        <circle cx="222" cy="84" r="4.5" />
        <circle cx="390" cy="92" r="6" />
        <circle cx="412" cy="78" r="3.5" />
        <circle cx="240" cy="70" r="3" />
      </g>
      {/* the drip from the spout */}
      <path className="vi-drop" d="M346 70c0 0-5 7-5 10a5 5 0 0 0 10 0c0-3-5-10-5-10Z" />
    </svg>
  );
}

/** A cross-head pillar tap. */
export function Tap({ className = "", title, tone = "sun" }: Props) {
  return (
    <svg className={`vi vi-tap ${className}`} viewBox="0 0 200 220" {...a11y(title)}>
      <path className="vi-tint" fill={TINT[tone]} transform="translate(4 3)" d="M82 92h36v86H82zM62 186h76v16H62z" />
      <g className="vi-ink" filter="url(#vi-wobble)">
        <path className="vi-line" pathLength={1} d="M100 40v28M58 54h84M50 54a8 8 0 1 0 0 .1M150 54a8 8 0 1 0 0 .1" />
        <path className="vi-line" pathLength={1} d="M86 68h28l4 24H82z" />
        <path className="vi-line" pathLength={1} d="M82 92h36v86H82z" />
        <path className="vi-line" pathLength={1} d="M118 112h22c22 0 30 16 30 34v8" />
        <path className="vi-line" pathLength={1} d="M118 126h18c14 0 20 10 20 22v6" />
        <path className="vi-line" pathLength={1} d="M62 186h76v16H62z" />
        <path className="vi-fine" pathLength={1} d="M88 104v62M96 104v62" />
        <circle className="vi-fine" cx="100" cy="34" r="7" pathLength={1} />
      </g>
      <path className="vi-hatch" d="M104 92h14v86h-14z" fill="url(#vi-hatch)" opacity="0.7" />
      <path className="vi-drop" d="M163 160c0 0-5 7-5 10a5 5 0 0 0 10 0c0-3-5-10-5-10Z" />
    </svg>
  );
}

/** A pedestal basin. */
export function Basin({ className = "", title, tone = "mint" }: Props) {
  return (
    <svg className={`vi vi-basin ${className}`} viewBox="0 0 240 320" {...a11y(title)}>
      <path className="vi-tint" fill={TINT[tone]} transform="translate(5 4)" d="M28 86h184c-6 50-40 76-92 76S34 136 28 86ZM104 162h32l10 120H94z" />
      <path className="vi-hatch" d="M150 120c-8 26-24 38-48 42h34l10 120h-30z" fill="url(#vi-hatch)" opacity="0.6" />
      <g className="vi-ink" filter="url(#vi-wobble)">
        <path className="vi-line" pathLength={1} d="M20 86h200M28 86c6 50 40 76 92 76s86-26 92-76" />
        <path className="vi-line" pathLength={1} d="M24 78h192v8H24z" />
        <path className="vi-line" pathLength={1} d="M104 162l-10 120h52l-10-120" />
        <path className="vi-line" pathLength={1} d="M80 282h80l8 16H72z" />
        <path className="vi-fine" pathLength={1} d="M112 172l-6 104M128 172l6 104" />
        <path className="vi-line" pathLength={1} d="M120 78V50c0-14 20-14 26-2" />
        <path className="vi-fine" pathLength={1} d="M100 50h40" />
        <path className="vi-fine" pathLength={1} d="M60 100c20 22 100 22 120 0" />
      </g>
    </svg>
  );
}

/** An oval looking-glass with a scrolled crest. */
export function Mirror({ className = "", title, tone = "blue" }: Props) {
  return (
    <svg className={`vi vi-mirror ${className}`} viewBox="0 0 200 270" {...a11y(title)}>
      <ellipse className="vi-tint" fill={TINT[tone]} cx="104" cy="148" rx="66" ry="92" />
      <path className="vi-hatch" d="M150 90c18 40 18 100-12 140 30-10 46-50 40-96-4-26-16-40-28-44z" fill="url(#vi-hatch)" opacity="0.55" />
      <g className="vi-ink" filter="url(#vi-wobble)">
        <ellipse className="vi-line" pathLength={1} cx="100" cy="146" rx="74" ry="100" />
        <ellipse className="vi-fine" pathLength={1} cx="100" cy="146" rx="62" ry="88" />
        <path className="vi-line" pathLength={1} d="M100 46c-6-14-22-18-30-10-8 8 0 20 10 16M100 46c6-14 22-18 30-10 8 8 0 20-10 16M100 46V22" />
        <circle className="vi-fine" cx="100" cy="18" r="5" pathLength={1} />
        <path className="vi-line" pathLength={1} d="M100 246c-4 8-4 14 0 20 4-6 4-12 0-20Z" />
        <path className="vi-fine" pathLength={1} d="M70 100c10-14 22-20 34-22M66 120c6-10 12-16 20-18" />
      </g>
    </svg>
  );
}

/** An exposed shower with a rose. */
export function ShowerRose({ className = "", title, tone = "coral" }: Props) {
  return (
    <svg className={`vi vi-shower ${className}`} viewBox="0 0 220 300" {...a11y(title)}>
      <ellipse className="vi-tint" fill={TINT[tone]} cx="146" cy="122" rx="52" ry="14" />
      <g className="vi-ink" filter="url(#vi-wobble)">
        <path className="vi-line" pathLength={1} d="M40 290V40c0-20 30-20 30 0v10h70v52" />
        <path className="vi-line" pathLength={1} d="M48 290V44c0-10 14-10 14 0v14h70v44" />
        <ellipse className="vi-line" pathLength={1} cx="140" cy="118" rx="52" ry="14" />
        <path className="vi-fine" pathLength={1} d="M92 118c0 10 96 10 96 0" />
        <circle className="vi-fine" cx="30" cy="190" r="12" pathLength={1} />
        <path className="vi-fine" pathLength={1} d="M18 190h-8M30 178v-8" />
      </g>
      <g className="vi-rain">
        {[100, 116, 132, 148, 164, 180].map((x, i) => (
          <line key={x} x1={x} y1={140} x2={x - 6} y2={200 + (i % 3) * 18} />
        ))}
      </g>
    </svg>
  );
}

/** A symmetrical flourish, used as a divider. */
export function Flourish({ className = "" }: { className?: string }) {
  return (
    <svg className={`vi vi-flourish ${className}`} viewBox="0 0 320 40" aria-hidden="true">
      <g className="vi-ink">
        <path className="vi-fine" pathLength={1} d="M160 20c-14-14-30-14-40-4-8 8-2 18 6 14 6-3 4-10-1-10M160 20c14-14 30-14 40-4 8 8 2 18-6 14-6-3-4-10 1-10" />
        <path className="vi-fine" pathLength={1} d="M120 20H20c-8 0-12-6-8-10M200 20h100c8 0 12-6 8-10" />
        <path className="vi-fine" pathLength={1} d="M160 12l6 8-6 8-6-8z" />
        <circle className="vi-fine" cx="14" cy="20" r="2.5" pathLength={1} />
        <circle className="vi-fine" cx="306" cy="20" r="2.5" pathLength={1} />
      </g>
    </svg>
  );
}

/** The BathLab crest: a lettered ring around a small bath. */
export function Crest({ className = "", ringText = "BATHLAB · BY OSDO · BATHROOM DESIGN · " }: { className?: string; ringText?: string }) {
  return (
    <svg className={`vi vi-crest ${className}`} viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <path id="vi-crest-ring" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" />
      </defs>
      <circle cx="100" cy="100" r="94" className="vi-crest-fill" />
      <g className="vi-ink">
        <circle className="vi-fine" cx="100" cy="100" r="90" pathLength={1} />
        <circle className="vi-fine" cx="100" cy="100" r="60" pathLength={1} />
      </g>
      <text className="vi-crest-text">
        <textPath href="#vi-crest-ring" startOffset="0">
          {ringText}
        </textPath>
      </text>
      <g transform="translate(58 70) scale(0.14)" className="vi-ink">
        <path
          className="vi-line"
          d="M70 128C66 100 92 90 118 104L482 104C508 90 534 100 530 128C527 148 514 158 509 182C498 246 448 276 398 280L202 280C152 276 102 246 91 182C86 158 73 148 70 128Z"
          strokeWidth={22}
        />
        <path className="vi-line" d="M150 268v60M450 268v60M290 104V50h60" strokeWidth={22} />
      </g>
    </svg>
  );
}

/** Ornamented corners for a framed panel. Place inside a positioned box. */
export function Corners() {
  const c = <path d="M2 30V8a6 6 0 0 1 6-6h22M10 30V14a4 4 0 0 1 4-4h16M2 2l9 9" />;
  return (
    <span className="vi-corners" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <svg key={i} viewBox="0 0 32 32">
          {c}
        </svg>
      ))}
    </span>
  );
}

/** A Victorian encaustic floor tile (geometric, four colours). Markup string for reuse in the gateway. */
export const encausticSvg = (bg: string, a: string, b: string, line = "#14224D") =>
  `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="100" fill="${bg}"/>` +
  `<path d="M0 0h30A30 30 0 0 1 0 30ZM100 0v30A30 30 0 0 1 70 0ZM100 100H70a30 30 0 0 1 30-30ZM0 100V70a30 30 0 0 1 30 30Z" fill="${a}"/>` +
  `<path d="M50 18 82 50 50 82 18 50Z" fill="${b}"/>` +
  `<path d="M50 32a18 18 0 0 1 0 36 18 18 0 0 1 0-36Zm0 8a10 10 0 0 0 0 20 10 10 0 0 0 0-20Z" fill="${a}"/>` +
  `<path d="M50 18 82 50 50 82 18 50Z" fill="none" stroke="${line}" stroke-width="1.6"/>` +
  `<rect width="100" height="100" fill="none" stroke="${line}" stroke-width="1.2" opacity=".5"/></svg>`;

const P = { blue: "#3274E2", sun: "#FFC83D", coral: "#FF6B4A", mint: "#7FD8B6", blush: "#F8C7D1", navy: "#14224D", paper: "#FBF8F1" };
export const ENCAUSTIC_SETS: [string, string, string][] = [
  [P.paper, P.blue, P.coral],
  [P.blush, P.navy, P.sun],
  [P.sun, P.blue, P.paper],
  [P.mint, P.navy, P.blush],
  [P.paper, P.coral, P.blue],
  [P.blue, P.sun, P.paper],
];

/** A strip of encaustic tiles, like a hallway floor. */
export function TileStrip({ count = 8, className = "" }: { count?: number; className?: string }) {
  return (
    <div className={`vi-tiles ${className}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const [bg, a, b] = ENCAUSTIC_SETS[i % ENCAUSTIC_SETS.length];
        return <span key={i} dangerouslySetInnerHTML={{ __html: encausticSvg(bg, a, b) }} />;
      })}
    </div>
  );
}
