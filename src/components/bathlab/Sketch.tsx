/**
 * BathLab's sketchbook illustrations: original line drawings in BathLab blue.
 * A shared displacement filter gives every line a slight hand-drawn wobble.
 * Strokes use pathLength=1 so any of them can draw itself on ([data-ink]).
 * These are placeholders in the house style until the commissioned
 * illustrations arrive (see docs/bathlab-asset-manifest.md).
 */

export function SketchDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="bl-wobble" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <pattern id="bl-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1" opacity="0.55" />
        </pattern>
      </defs>
    </svg>
  );
}

const P = (d: string, k?: string) => <path d={d} pathLength={1} data-ink key={k ?? d.slice(0, 24)} />;

/** Floor and wall tile lines in one-point perspective (vanishing point 600,330). */
function tiles() {
  const out: string[] = [];
  // back wall wainscot tiles, 300..900 × 380..560
  for (let y = 380; y <= 560; y += 36) out.push(`M300 ${y} H900`);
  for (let x = 300; x <= 900; x += 40) out.push(`M${x} 380 V560`);
  // floor: radiating joints and receding courses
  for (let i = -6; i <= 6; i++) {
    const x0 = 600 + i * 50;
    const x1 = 600 + i * 200;
    out.push(`M${x0} 560 L${x1} 800`);
  }
  for (const y of [586, 620, 666, 730]) {
    const t = (y - 330) / (560 - 330);
    const half = 300 * t;
    out.push(`M${600 - half} ${y} H${600 + half}`);
  }
  return out;
}

/** The signature bathroom: tub under a window, vanity with a round mirror, a walk-in shower. */
export function BathroomScene({ className = "", annotate = true, title = "Sketch of a bathroom: a freestanding tub beneath a window, a vanity with a round mirror, a walk-in shower and tiled walls." }: { className?: string; annotate?: boolean; title?: string }) {
  return (
    <svg className={`bl-sketch ${className}`} viewBox="0 0 1200 800" role={title ? "img" : undefined} aria-label={title || undefined} aria-hidden={title ? undefined : true}>
      <g filter="url(#bl-wobble)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* room box */}
        <g strokeWidth={2.4}>
          {P("M300 120 H900 V560 H300 Z")}
          {P("M300 120 L40 0 M900 120 L1160 0")}
          {P("M300 560 L20 800 M900 560 L1180 800")}
        </g>
        {/* tiles */}
        <g strokeWidth={1} opacity={0.6}>
          {tiles().map((d, i) => P(d, `t${i}`))}
        </g>
        {/* window above the tub */}
        <g strokeWidth={2}>
          {P("M352 170 H528 V330 H352 Z")}
          {P("M440 170 V330 M352 250 H528")}
          {P("M344 338 H536")}
        </g>
        <rect x="358" y="176" width="76" height="68" fill="url(#bl-hatch)" stroke="none" opacity="0.35" />
        {/* freestanding tub */}
        <g strokeWidth={2.4}>
          {P("M322 452 C322 432 578 432 578 452 C578 472 322 472 322 452 Z")}
          {P("M336 454 C340 444 560 444 564 454")}
          {P("M322 452 C326 512 352 540 402 548 H498 C548 540 574 512 578 452")}
          {P("M380 548 L372 566 M520 548 L528 566")}
          {/* floor-standing filler */}
          {P("M600 548 V412 C600 396 622 396 622 410")}
          {P("M592 548 H608")}
        </g>
        <path d="M352 520 C380 540 520 540 548 520 L540 532 C510 548 390 548 360 532 Z" fill="url(#bl-hatch)" stroke="none" opacity="0.5" />
        {/* vanity, basin, tap */}
        <g strokeWidth={2.4}>
          {P("M660 448 H872 V530 H660 Z")}
          {P("M766 448 V530")}
          {P("M708 488 H724 M808 488 H824")}
          {P("M672 530 V552 M860 530 V552")}
          {P("M716 448 C716 434 816 434 816 448")}
          {P("M708 448 C708 426 824 426 824 448")}
          {P("M766 426 V398 C766 388 784 388 786 398 V404")}
          {P("M754 414 H778")}
        </g>
        <rect x="662" y="450" width="102" height="78" fill="url(#bl-hatch)" stroke="none" opacity="0.28" />
        {/* round mirror and wall light */}
        <g strokeWidth={2.2}>
          {P("M836 290 A70 70 0 1 1 696 290 A70 70 0 1 1 836 290 Z")}
          {P("M826 290 A60 60 0 1 1 706 290")}
          {P("M856 236 V262 M850 262 H862 M848 262 L852 284 H860 L864 262")}
        </g>
        {/* walk-in shower on the left wall */}
        <g strokeWidth={2.2}>
          {P("M250 160 L250 668")}
          {P("M250 160 L300 146")}
          {P("M250 668 L300 560")}
          {P("M120 108 L120 300 M120 108 L176 132")}
          {P("M150 130 C150 150 202 150 202 134 C202 120 150 118 150 130 Z")}
          {P("M108 356 H132 M120 344 V368")}
        </g>
        <g strokeWidth={1} opacity={0.6}>
          {[0, 1, 2, 3, 4, 5].map((i) => P(`M${160 + i * 7} ${158 + i * 2} L${150 + i * 9} ${232 + i * 14}`, `w${i}`))}
        </g>
        {/* towel rail and plant */}
        <g strokeWidth={2}>
          {P("M882 380 H950 M890 376 V392 M942 376 V392")}
          {P("M896 382 V448 C904 456 928 456 936 448 V382")}
          {P("M960 640 L968 700 H1012 L1020 640 Z")}
          {P("M990 640 C984 600 960 588 948 560 M990 640 C994 596 1012 580 1030 566 M990 640 C990 610 994 580 990 548")}
        </g>
        {/* bath mat */}
        <g strokeWidth={1.6}>{P("M390 600 L560 600 L580 660 L370 660 Z")}</g>
      </g>
      {annotate ? (
        <g className="bl-notes" fill="currentColor" stroke="none">
          <g className="bl-note">
            <path d="M470 556 C500 640 540 690 610 712" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <text x="618" y="718">freestanding tub</text>
          </g>
          <g className="bl-note">
            <path d="M836 300 C880 300 930 300 980 262" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <text x="986" y="258">round mirror</text>
          </g>
          <g className="bl-note">
            <path d="M200 420 C150 440 120 470 104 520" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <text x="40" y="540">walk-in shower</text>
          </g>
          <g className="bl-note">
            <path d="M760 760 C760 740 720 720 700 700" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <text x="770" y="770">terrazzo floor</text>
          </g>
        </g>
      ) : null}
    </svg>
  );
}

/** Small object studies used across the site (160 × 160). */
const OBJECTS: Record<string, string[]> = {
  tap: ["M48 128 H112", "M80 128 V70 C80 46 120 46 120 70 V84", "M114 84 H126", "M60 100 H100 M80 92 V108", "M120 96 C120 104 122 110 120 116"],
  tub: ["M20 70 C20 58 140 58 140 70 C140 82 20 82 20 70 Z", "M20 70 C24 112 44 128 70 130 H90 C116 128 136 112 140 70", "M50 130 L44 144 M110 130 L116 144", "M30 72 C34 66 126 66 130 72"],
  basin: ["M24 64 H136", "M36 64 C36 110 124 110 124 64", "M80 64 V40 C80 30 98 30 100 40 V46", "M70 52 H90", "M60 100 L58 140 H102 L100 100"],
  mirror: ["M126 76 A46 46 0 1 1 34 76 A46 46 0 1 1 126 76 Z", "M116 76 A36 36 0 1 1 44 76", "M80 122 V144 M60 144 H100"],
  shower: ["M40 20 V140", "M40 28 H96 V44", "M74 44 C74 58 118 58 118 44 C118 34 74 34 74 44 Z", "M82 62 L76 100 M92 64 L90 108 M102 64 L104 102 M112 62 L118 96"],
  tiles: ["M20 20 H140 V140 H20 Z", "M20 60 H140 M20 100 H140 M60 20 V140 M100 20 V140", "M28 28 L52 52 M68 68 L92 92 M108 108 L132 132"],
  plan: ["M20 24 H140 V136 H20 Z", "M20 88 H58 M58 88 A30 30 0 0 1 88 118", "M100 30 H134 V64 H100 Z", "M110 40 A8 8 0 1 0 110.1 40", "M28 30 H88 V58 H28 Z", "M36 36 C36 54 80 54 80 36", "M26 100 H54 V130 H26 Z"],
  swatch: ["M30 30 H130 V130 H30 Z", "M30 30 L130 130", "M48 30 L130 112", "M66 30 L130 94", "M30 48 L112 130", "M30 66 L94 130"],
  pencil: ["M30 130 L40 100 L118 22 L138 42 L60 120 Z", "M40 100 L60 120", "M108 32 L128 52"],
  key: ["M50 80 A26 26 0 1 1 50.1 80", "M76 80 H138 V96 M120 80 V92"],
};

export function SketchObject({ name, className = "" }: { name: keyof typeof OBJECTS; className?: string }) {
  return (
    <svg className={`bl-object ${className}`} viewBox="0 0 160 160" aria-hidden="true">
      <g filter="url(#bl-wobble)" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
        {OBJECTS[name].map((d, i) => P(d, `${name}${i}`))}
      </g>
    </svg>
  );
}

export type SketchObjectName = keyof typeof OBJECTS;
