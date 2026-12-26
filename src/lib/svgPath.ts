/**
 * Small helpers for the logo's own outlines (absolute M, L, H, V, C and Z only),
 * used where a letter's counter becomes an opening you can see through.
 */
export type Matrix = [a: number, b: number, c: number, d: number, e: number, f: number];

/** Splits a path into its separate outlines. */
export const outlines = (d: string) => d.split(/(?=M)/).map((s) => s.trim()).filter(Boolean);

/** The path with every point carried through the matrix. */
export function transformPath(d: string, [a, b, c, dd, e, f]: Matrix) {
  let x = 0;
  let y = 0;
  const pt = (px: number, py: number) => `${(a * px + c * py + e).toFixed(2)} ${(b * px + dd * py + f).toFixed(2)}`;
  return (d.match(/[MLHVCZ][^MLHVCZ]*/g) ?? [])
    .map((seg) => {
      const n = (seg.slice(1).match(/-?\d*\.?\d+/g) ?? []).map(Number);
      const cmd = seg[0];
      if (cmd === "Z") return "Z";
      if (cmd === "H") return (x = n[n.length - 1]), `L${pt(x, y)}`;
      if (cmd === "V") return (y = n[n.length - 1]), `L${pt(x, y)}`;
      const pts: string[] = [];
      for (let i = 0; i < n.length; i += 2) pts.push(pt(n[i], n[i + 1]));
      x = n[n.length - 2];
      y = n[n.length - 1];
      return cmd + pts.join(" ");
    })
    .join("");
}
