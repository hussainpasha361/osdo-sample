/**
 * Handwritten notes over the BathLab hero visual, in the manner of the
 * labels on BathLab's own renders: each word is written on from left to
 * right, then its arrow is drawn to the fixture. Coordinates are in the
 * image's own proportions (1000 × 750). Decorative; animated by
 * BathLabHero via the [data-note] groups.
 */
const NOTES = [
  { id: "mirror", text: "backlit mirror", x: 40, y: 62, w: 190, arrow: "M118 74 C 112 108, 100 140, 92 176", head: "M92 176 l-9 -12 M92 176 l12 -8" },
  { id: "shower", text: "rain shower", x: 655, y: 92, w: 160, arrow: "M800 106 C 832 128, 852 168, 862 214", head: "M862 214 l-12 -8 M862 214 l4 -14" },
  { id: "bath", text: "freestanding bath", x: 268, y: 708, w: 220, arrow: "M392 682 C 410 650, 430 628, 452 612", head: "M452 612 l-15 1 M452 612 l-3 14" },
  { id: "vanity", text: "stone vanity", x: 30, y: 708, w: 160, arrow: "M120 682 C 132 650, 146 626, 160 606", head: "M160 606 l-14 3 M160 606 l0 14" },
] as const;

export default function HeroNotes() {
  return (
    <svg className="blh-notes" viewBox="0 0 1000 750" aria-hidden="true">
      <defs>
        {NOTES.map((n) => (
          <clipPath key={n.id} id={`bln-${n.id}`}>
            <rect className="bln-write" x={n.x - 6} y={n.y - 40} width={n.w + 12} height={56} data-w={n.w + 12} />
          </clipPath>
        ))}
      </defs>
      {NOTES.map((n) => (
        <g key={n.id} data-note={n.id}>
          <text className="bln-text" x={n.x} y={n.y} clipPath={`url(#bln-${n.id})`}>
            {n.text}
          </text>
          <path className="bln-arrow" d={n.arrow} pathLength={1} />
          <path className="bln-head" d={n.head} pathLength={1} />
        </g>
      ))}
    </svg>
  );
}
