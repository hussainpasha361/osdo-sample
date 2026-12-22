export type BriefProgress = { name: boolean; email: boolean; message: boolean; started: boolean; scope: string };
export const EMPTY_BRIEF: BriefProgress = { name: false, email: false, message: false, started: false, scope: "Both" };

const WALLS = ["M124 220 H436", "M150 220 V108 M410 220 V108"];
const ROOF = ["M128 119 L280 38 L432 119", "M150 108 H410", "M350 75 V46 H372 V87"];
const OUTSIDE = [
  "M70 220 V150 M70 186 L86 170",
  "M36 134 a34 34 0 1 0 68 0 a34 34 0 1 0 -68 0",
  "M492 220 C464 190 472 124 492 84 C512 124 520 190 492 220",
  "M150 238 H410 M150 232 V244 M410 232 V244",
];
const FACADE = ["M178 134 H254 V182 H178 Z M216 134 V182 M178 158 H254", "M320 220 V144 H372 V220 M362 184 V190"];
const ROOM = [
  "M280 108 V138 M260 158 C260 145 269 138 280 138 C291 138 300 145 300 158 Z",
  "M176 220 V190 H187 V174 H249 V190 H260 V220 M187 190 H249 M218 174 V190",
  "M290 202 H342 M299 202 V220 M333 202 V220",
  "M354 146 H402 M354 172 H402 M362 146 V133 H371 V146 M384 172 V158 H395 V172",
];

/**
 * A house that draws itself as the enquiry is written: the walls with the name,
 * the roof with the email address, and the lights come on with the description.
 * The chosen scope decides whether the outside, the inside or both are drawn.
 * Until then it waits as faint construction lines. Decorative: the form says
 * everything it needs to on its own.
 */
export default function BriefDrawing({ brief }: { brief: BriefProgress }) {
  const outside = brief.scope !== "Interior design";
  const inside = brief.scope !== "Architecture";
  const groups = [
    { key: "walls", paths: WALLS, on: brief.name, show: true },
    { key: "roof", paths: ROOF, on: brief.email, show: true },
    { key: "outside", paths: OUTSIDE, on: brief.started, show: outside },
    { key: "facade", paths: FACADE, on: brief.started, show: !inside },
    { key: "room", paths: ROOM, on: brief.started, show: inside },
  ];
  return (
    <svg className="brief" viewBox="30 30 490 218" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
      <path className={`brief-light ${brief.message ? "is-on" : ""}`} d={inside ? "M260 158 L206 219 H354 L300 158 Z" : "M178 134 H254 V182 H178 Z"} />
      <path className={`brief-glow ${brief.message ? "is-on" : ""}`} d="M151 109 H409 V219 H151 Z" />
      {groups.map((g) => (
        <g key={g.key} className={`brief-group ${g.show ? "is-shown" : ""} ${g.on ? "is-drawn" : ""}`}>
          {g.paths.map((d) => (
            <path key={d} className="brief-ghost" d={d} />
          ))}
          {g.paths.map((d, i) => (
            <path key={d} className="brief-ink" d={d} pathLength={1} style={{ transitionDelay: `${i * 0.12}s` }} />
          ))}
        </g>
      ))}
    </svg>
  );
}
