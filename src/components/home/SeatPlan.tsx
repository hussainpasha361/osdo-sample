import type { ReactNode } from "react";
import type { Seat } from "@/content/seats";

/**
 * Where a seat is, drawn as an architect draws furniture on a plan: seen from
 * above, the chair that is yours at the foot of the drawing, and in front of
 * it what the photograph shows from there.
 */
const Table = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => <rect className="sp-top" x={x} y={y} width={w} height={h} rx="1.5" />;
const Chair = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M-6 -5h12v8a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4z" />
    <path d="M-7.5 4.5a8 8 0 0 0 15 0" />
  </g>
);
const Bench = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <>
    <rect className="sp-top" x={x} y={y} width={w} height={h} rx="1.5" />
    <path d={w > h ? `M${x} ${y + 3.5}h${w}` : `M${x + (x > 60 ? w - 3.5 : 3.5)} ${y}v${h}`} />
  </>
);
const Palm = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <path
    d={Array.from({ length: 9 }, (_, i) => {
      const a = (i / 9) * Math.PI * 2 + x;
      const l = r * (i % 2 ? 0.78 : 1);
      const at = (b: number, k: number) => `${(x + Math.cos(b) * k).toFixed(1)} ${(y + Math.sin(b) * k).toFixed(1)}`;
      return `M${x} ${y}Q${at(a + 0.35, l * 0.6)} ${at(a, l)}`;
    }).join("")}
  />
);
const Lamp = ({ x, y }: { x: number; y: number }) => (
  <>
    <circle cx={x} cy={y} r="7.5" strokeDasharray="2.6 2.2" />
    <circle className="sp-dot" cx={x} cy={y} r="1.6" />
  </>
);

const plans: Record<Seat["plan"], { me: number; turn?: number; around: ReactNode }> = {
  brick: {
    me: 42,
    turn: 13,
    around: (
      <>
        <path className="sp-top" d="M8 30h9v89H8z" />
        <path d="M8 38h9M8 46h9M8 54h9M8 62h9M8 70h9M8 78h9M8 86h9M8 94h9M8 102h9M8 110h9" />
        <rect className="sp-top" x="8" y="7" width="26" height="23" rx="1.5" />
        <Palm x={21} y={18.5} r={10} />
        <Bench x={38} y={7} w={74} h={10} />
        <Table x={44} y={20} w={26} h={12} />
        <Table x={78} y={20} w={26} h={12} />
        <Chair x={57} y={41} />
        <Chair x={91} y={41} />
        <Table x={21} y={50} w={36} h={16} />
        <Chair x={68} y={58} r={-90} />
        <Table x={21} y={82} w={42} h={22} />
      </>
    ),
  },
  stair: {
    me: 60,
    around: (
      <>
        <path className="sp-top" d="M8 8h50v18H8z" />
        <path d="M15 8v18M22 8v18M29 8v18M36 8v18M43 8v18M50 8v18M11 17h43m-5-4 5 4-5 4" />
        <rect className="sp-top" x="68" y="12" width="42" height="13" rx="6" />
        <Palm x={77} y={18.5} r={5} />
        <Palm x={89} y={18.5} r={5} />
        <Palm x={101} y={18.5} r={5} />
        <Table x={34} y={50} w={30} h={15} />
        <Table x={76} y={46} w={36} h={16} />
        <Chair x={85} y={71} />
        <Chair x={102} y={71} />
        <Table x={38} y={82} w={44} h={22} />
      </>
    ),
  },
  room: {
    me: 60,
    around: (
      <>
        <Bench x={8} y={7} w={104} h={10} />
        <Table x={14} y={20} w={24} h={12} />
        <Table x={48} y={20} w={24} h={12} />
        <Table x={82} y={20} w={24} h={12} />
        <Chair x={26} y={41} />
        <Chair x={60} y={41} />
        <Chair x={94} y={41} />
        <Chair x={49} y={72} r={180} />
        <Chair x={71} y={72} r={180} />
        <Table x={34} y={82} w={52} h={22} />
      </>
    ),
  },
  banquette: {
    me: 42,
    turn: 15,
    around: (
      <>
        <Bench x={8} y={7} w={13} h={112} />
        <path className="sp-wall" d="M60 9h52" />
        <Table x={66} y={16} w={40} h={12} />
        <Chair x={76} y={37} />
        <Chair x={96} y={37} />
        <Table x={24} y={14} w={32} h={16} />
        <Table x={24} y={46} w={32} h={16} />
        <Chair x={66} y={54} r={-90} />
        <Table x={24} y={82} w={36} h={22} />
        <Chair x={71} y={93} r={-90} />
      </>
    ),
  },
  sign: {
    me: 60,
    around: (
      <>
        <path className="sp-wall" d="M10 9h100" />
        <Table x={24} y={19} w={72} h={15} />
        <Chair x={14} y={27} r={90} />
        <Chair x={106} y={27} r={-90} />
        <Chair x={38} y={43} />
        <Chair x={60} y={43} />
        <Chair x={82} y={43} />
        <Table x={38} y={82} w={44} h={22} />
      </>
    ),
  },
  lamps: {
    me: 74,
    turn: -12,
    around: (
      <>
        <Bench x={99} y={7} w={13} h={112} />
        <Table x={62} y={12} w={34} h={16} />
        <Table x={62} y={46} w={34} h={16} />
        <Chair x={52} y={20} r={90} />
        <Chair x={52} y={54} r={90} />
        <path d="M8 37h15M8 71h15M8 31v12M8 65v12" />
        <Lamp x={30} y={37} />
        <Lamp x={30} y={71} />
        <Table x={58} y={82} w={38} h={22} />
      </>
    ),
  },
};

export default function SeatPlan({ plan }: { plan: Seat["plan"] }) {
  const { me, turn = 0, around } = plans[plan];
  return (
    <svg className="sp" viewBox="0 0 120 134" aria-hidden="true">
      <g transform={`rotate(${turn} ${me} 116)`}>
        <path className="sp-view" d={`M${me} 116L${me - 50} 4H${me + 50}Z`} />
      </g>
      <g>{around}</g>
      <g className="sp-me">
        <Chair x={me} y={116} />
      </g>
    </svg>
  );
}
