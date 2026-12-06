import { bathlabPalette, type TileMotif } from "@/content/bathlab";

type Colour = keyof typeof bathlabPalette;

/** Motif geometry on a 100 × 100 tile. Shared with the gateway (plain SVG markup). */
export const MOTIF_SVG: Record<TileMotif, string> = {
  circle: '<circle cx="50" cy="50" r="34"/>',
  quarter: '<path d="M0 0H100A100 100 0 0 1 0 100Z"/>',
  arch: '<path d="M22 100V52a28 28 0 0 1 56 0v48Z"/>',
  half: '<path d="M0 50a50 50 0 0 1 100 0Z"/>',
  stripes: '<rect y="8" width="100" height="12"/><rect y="32" width="100" height="12"/><rect y="56" width="100" height="12"/><rect y="80" width="100" height="12"/>',
  dot: '<circle cx="22" cy="22" r="7"/><circle cx="50" cy="22" r="7"/><circle cx="78" cy="22" r="7"/><circle cx="22" cy="50" r="7"/><circle cx="50" cy="50" r="7"/><circle cx="78" cy="50" r="7"/><circle cx="22" cy="78" r="7"/><circle cx="50" cy="78" r="7"/><circle cx="78" cy="78" r="7"/>',
  diamond: '<path d="M50 6 94 50 50 94 6 50Z"/>',
  plain: "",
};

/** One glazed tile: a colour field with a simple geometric motif. Purely decorative. */
export default function Tile({
  bg,
  fg,
  motif,
  turn = 0,
  className = "",
}: {
  bg: Colour;
  fg: Colour;
  motif: TileMotif;
  turn?: number;
  className?: string;
}) {
  return (
    <span className={`bl-tile ${className}`} style={{ background: bathlabPalette[bg], color: bathlabPalette[fg] }} aria-hidden="true">
      <svg viewBox="0 0 100 100" fill="currentColor" preserveAspectRatio="none">
        <g transform={turn ? `rotate(${turn} 50 50)` : undefined} dangerouslySetInnerHTML={{ __html: MOTIF_SVG[motif] }} />
      </svg>
    </span>
  );
}
