/**
 * Five ink drawings, one per process step, in BathLab's sketch style: fine
 * blue linework, light hatching and handwritten labels. Inside a Drawn
 * wrapper each line is traced in order (--d sets when a group starts), then
 * the labels appear. Decorative: the step text says the same.
 */
type Props = React.SVGProps<SVGPathElement>;
const P = ({ className = "", ...p }: Props) => <path className={`l ${className}`} pathLength={1} {...p} />;
const at = (s: number) => ({ ["--d" as string]: `${s}s` }) as React.CSSProperties;
const hatch = (x0: number, y0: number, x1: number, y1: number, step = 7) => {
  let d = "";
  for (let x = x0; x < x1 + (y1 - y0); x += step) {
    const sx = Math.min(x, x1);
    const sy = y0 + Math.max(0, x - x1);
    const ex = Math.max(x0, x - (y1 - y0));
    const ey = y1 - Math.max(0, x0 - (x - (y1 - y0)));
    d += `M${sx} ${sy} L${ex} ${ey}`;
  }
  return d;
};

function Understand() {
  // the existing room, measured: plan, door swing, fixtures, dimension lines
  return (
    <>
      <g style={at(0)}>
        <P d="M200 200 H60 V40 H260 V200 H236" />
        <P className="f" d="M200 194 H66 V46 H254 V194 H236" />
        <P className="f" d="M110 40 V46 M170 40 V46 M110 43 H170" />
      </g>
      <g style={at(0.5)}>
        <P className="f" d="M236 200 V164" />
        <P className="f" d="M200 200 A36 36 0 0 1 236 164" />
        <P className="f" d="M66 70 H84 V92 H66 M84 81 A13 9 0 1 0 110 81 A13 9 0 1 0 84 81" />
        <P className="f" d="M190 46 V62 H230 V46 M198 55 A12 6 0 1 0 222 55 A12 6 0 1 0 198 55" />
        <P className="f" d="M66 140 H120 V194 M66 140 L120 194 M120 140 L66 194" />
      </g>
      <g style={at(1)}>
        <P className="f" d="M60 24 H260 M60 18 V30 M260 18 V30 M56 28 L64 20 M256 28 L264 20" />
        <P className="f" d="M282 40 V200 M276 40 H288 M276 200 H288 M278 44 L286 36 M278 204 L286 196" />
      </g>
      <g style={at(1.5)}>
        <text x="112" y="14">measure every wall</text>
        <text x="140" y="228">what&apos;s there now</text>
        <P className="f" d="M138 222 C 120 220, 108 212, 104 200" />
      </g>
    </>
  );
}

function Explore() {
  // three layout options, one circled
  const frame = (x: number) => `M${x} 70 H${x + 80} V130 H${x} Z`;
  return (
    <>
      <g style={at(0)}>
        <P d={frame(20)} />
        <P d={frame(120)} />
        <P d={frame(220)} />
      </g>
      <g style={at(0.45)}>
        <P className="f" d="M28 76 H70 Q74 76 74 80 V88 Q74 92 70 92 H28 Q24 92 24 88 V80 Q24 76 28 76 Z" />
        <P className="f" d="M58 116 A7 7 0 1 0 72 116 A7 7 0 1 0 58 116" />
        <P className="f" d="M128 76 H138 V124 H128 Z" />
        <P className="f" d="M172 102 H196 V126 H172 Z M172 102 L196 126" />
        <P className="f" d="M238 100 A22 10 0 1 0 282 100 A22 10 0 1 0 238 100" />
        <P className="f" d="M282 74 H296 V84 H282 Z" />
      </g>
      <g style={at(0.9)}>
        <P className="f" d="M20 52 Q40 44 60 52 T100 52" />
        <P className="f" d="M150 58 L190 140" />
      </g>
      <g style={at(1.2)}>
        <P d="M214 96 C 208 58, 302 54, 308 94 C 312 136, 214 144, 210 104" />
        <P className="f" d="M262 176 C 264 166, 262 154, 258 146 M252 152 L258 146 L262 154" />
      </g>
      <g style={at(1.6)}>
        <text x="20" y="40">options</text>
        <text x="236" y="196">this one</text>
      </g>
    </>
  );
}

function Develop() {
  // an elevation of the vanity wall with dimensions
  return (
    <>
      <g style={at(0)}>
        <P d="M20 210 H300" />
        <P d="M40 20 V210" />
        <P className="f" d={hatch(28, 20, 40, 210, 8)} />
      </g>
      <g style={at(0.4)}>
        <P d="M86 134 H234 V140 H86 Z" />
        <P d="M90 140 H230 V172 H90 Z M160 140 V172 M118 156 H132 M188 156 H202" />
        <P className="f" d="M136 122 H184 Q182 134 160 134 Q138 134 136 122 Z" />
        <P className="f" d="M154 98 H166 Q172 98 172 106" />
      </g>
      <g style={at(0.8)}>
        <P d="M130 92 V52 A30 30 0 0 1 190 52 V92 Z" />
        <P className="f" d="M140 82 L152 70 M146 88 L164 70" />
        <P className="f" d="M206 60 A8 8 0 1 0 222 60 A8 8 0 1 0 206 60 M214 68 V76 M206 76 H222" />
        <P className="f" d={hatch(96, 176, 224, 182, 9)} />
      </g>
      <g style={at(1.2)}>
        <P className="f" d="M90 196 H230 M90 190 V202 M230 190 V202 M160 192 V200 M86 200 L94 192 M226 200 L234 192" />
      </g>
      <g style={at(1.6)}>
        <text x="226" y="34">elevation A</text>
        <text x="246" y="128">floating vanity</text>
        <P className="f" d="M260 134 C 252 144, 244 150, 234 152" />
      </g>
    </>
  );
}

function Materials() {
  // four samples fanned out, threaded on a tag string
  const sw = (x: number, r: number, inner: string, i: number) => (
    <g transform={`translate(${x} 72) rotate(${r} 35 35)`} style={at(0.15 + i * 0.25)}>
      <rect className="ps-fill" width="70" height="70" />
      <P d="M0 0 H70 V70 H0 Z" />
      <P className="f" d={inner} />
      <P className="f" d="M31 8 A4 4 0 1 0 39 8 A4 4 0 1 0 31 8" />
    </g>
  );
  const grain = [14, 26, 38, 50, 62].map((y) => `M4 ${y} Q20 ${y - 5} 35 ${y} T66 ${y}`).join("");
  const stone = "M12 22 l3 2 M30 30 l4 -1 M48 20 l2 3 M20 46 l3 1 M44 50 l4 2 M56 38 l2 -3 M14 60 l3 -1 M34 58 l2 2";
  const terr = "M14 20 a3 2 0 1 0 6 0 a3 2 0 1 0 -6 0 M40 26 a4 3 0 1 0 8 0 a4 3 0 1 0 -8 0 M24 44 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0 M50 50 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M16 58 a3 2 0 1 0 6 0 a3 2 0 1 0 -6 0 M36 38 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0";
  return (
    <>
      <g style={at(0)}>
        <P className="f" d="M40 70 C 110 46, 210 46, 292 74" />
      </g>
      {sw(26, -6, "M0 23 H70 M0 47 H70 M23 0 V70 M47 0 V70", 0)}
      {sw(96, -2, stone, 1)}
      {sw(166, 3, grain, 2)}
      {sw(232, 7, terr, 3)}
      <g style={at(1.5)}>
        <text x="44" y="176">tile</text>
        <text x="110" y="176">stone</text>
        <text x="186" y="176">oak</text>
        <text x="240" y="180">terrazzo</text>
        <text x="110" y="214">sampled by hand</text>
      </g>
    </>
  );
}

function Life() {
  // the finished room in one-point perspective, the shower running
  return (
    <>
      <g style={at(0)}>
        <P d="M100 60 H220 V150 H100 Z" />
        <P className="f" d="M100 60 L40 20 M220 60 L280 20 M100 150 L40 220 M220 150 L280 220" />
        <P className="f" d="M79 175 H241 M59 198 H261 M130 150 L106 220 M190 150 L214 220" />
      </g>
      <g style={at(0.5)}>
        <P className="f" d="M170 72 H206 V120 H170 Z M188 72 V120" />
        <P className="f" d="M176 116 C 176 100, 186 92, 194 86 M180 104 C 184 98, 190 98, 194 100 M186 112 C 192 104, 200 104, 202 108" />
        <P className="f" d="M70 24 V60 M58 64 A12 3 0 1 0 82 64 A12 3 0 1 0 58 64" />
      </g>
      <g style={at(0.9)}>
        <P d="M92 168 A56 8 0 1 0 204 168 A56 8 0 1 0 92 168" />
        <P d="M92 168 Q96 198 124 200 H172 Q200 198 204 168" />
        <P className="f" d="M104 182 L112 190 M112 180 L122 192 M184 182 L176 192" />
      </g>
      <g className="ps-water" aria-hidden="true">
        <path d="M62 70 V128 M66 70 V132 M70 70 V128 M74 70 V134 M78 70 V128" />
      </g>
      <g style={at(1.4)}>
        <P className="f" d="M244 92 V80 M238 86 H250 M256 112 V104 M252 108 H260" />
        <text x="214" y="236">the finished room</text>
      </g>
    </>
  );
}

const SKETCHES = [Understand, Explore, Develop, Materials, Life];

export default function ProcessSketch({ step }: { step: number }) {
  const S = SKETCHES[step] ?? Understand;
  return (
    <svg className="ps" viewBox="0 0 320 240" aria-hidden="true">
      <S />
    </svg>
  );
}
