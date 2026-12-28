import { drawings } from "@/content/drawings";

/** A project's hero photograph as a line drawing on paper, traced in the photograph's own frame. */
export default function HeroDrawing({ slug }: { slug: string }) {
  const d = drawings[slug];
  if (!d) return null;
  return (
    <svg className="hero-drawing" viewBox={`0 0 ${d.width} ${d.height}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="100%" height="100%" />
      <g strokeWidth={d.width / 420}>
        {d.lines.map((l, i) => (
          <path key={i} d={l} pathLength={1} />
        ))}
      </g>
      <g strokeWidth={d.width / 640}>{d.soft?.map((l, i) => <path key={i} d={l} pathLength={1} />)}</g>
    </svg>
  );
}
