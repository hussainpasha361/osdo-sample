"use client";

import { useEffect, useRef, useState } from "react";
import { OSDO } from "@/lib/palette";
import { gsap, ScrollTrigger, useGSAP, motionOK, follow } from "@/lib/gsap";
import { RevealText } from "@/components/motion/Reveal";
import { approach } from "@/content/approach";

/**
 * From plan to space: one continuous drawing, scrubbed by scroll.
 *   Plan      walls draw as poché, dimensions appear
 *   Layout    furniture is drawn in outline
 *   Volume    the plan rotates and tilts into isometric; walls and furniture rise as a white model
 *   Material  colour washes in: stone, plaster, brick, timber, olive, orange
 *   Space     the pendant glows, planting grows, the room warms
 * Geometry is plain 3D boxes and faces, projected every frame and painted on one
 * canvas: as a hundred SVG shapes, all moving at once, it made slower machines
 * stutter just as the room rises. Illustrative only.
 */

type V3 = [number, number, number];
type Group = "floor" | "wall" | "cut" | "furn";
type Face = {
  pts: V3[];
  group: Group;
  model: string; // white study model
  mat: string; // material colour
  poche?: boolean; // the cut through a wall: dark in plan, and it stays dark as the room rises
  draw?: "wall" | "furn"; // outline draws in during that stage
  top?: boolean;
  appear?: "lintel";
};
type Line = { pts: V3[]; group: Group | "plan" | "detail" | "plant" | "late"; color?: string; width?: number; dash?: string };

const W = 420; // room width (x)
const D = 320; // room depth (y)
const H = 200; // wall height
const T = 12; // wall thickness
const LOW = 34; // cut height of the near walls

/** The room's materials. Brand colours come from the palette; the rest are
 *  illustration shades (R = right face, F = front face) used only here. */
const C = {
  charcoal: OSDO.charcoal,
  white: "#f4f0e8",
  whiteR: "#e6e0d4",
  whiteF: "#d7d0c2",
  floorM: "#ede8dd",
  stone: "#c8bead",
  plaster: "#ece4d5",
  brick: "#b4623c",
  wallTop: "#d9d1c3",
  olive: "#6b7653",
  oliveR: "#5a6446",
  oliveF: "#4b5439",
  orange: OSDO.orange,
  orangeR: "#a95d2f",
  rug: "#d89a6b",
  timber: OSDO.timber,
  timberR: "#8b623a",
  timberF: "#77532f",
  terracotta: "#b5683f",
  oxblood: "#7a2a22",
};

function box(x0: number, x1: number, y0: number, y1: number, h: number, mat: [string, string, string], group: Group = "furn"): Face[] {
  return [
    { pts: [[x1, y0, 0], [x1, y1, 0], [x1, y1, h], [x1, y0, h]], group, model: C.whiteR, mat: mat[1] },
    { pts: [[x0, y1, 0], [x1, y1, 0], [x1, y1, h], [x0, y1, h]], group, model: C.whiteF, mat: mat[2] },
    { pts: [[x0, y0, h], [x1, y0, h], [x1, y1, h], [x0, y1, h]], group, model: C.white, mat: mat[0], draw: group === "furn" ? "furn" : undefined, top: true },
  ];
}

/** Back wall (y = 0) and left wall (x = 0): inner faces plus caps; caps read as poché in plan. */
const ARCH = { x0: 300, x1: 370, spring: 112 };
const archPts = (): V3[] => {
  const pts: V3[] = [[ARCH.x0, 0, 0], [ARCH.x0, 0, ARCH.spring]];
  const r = (ARCH.x1 - ARCH.x0) / 2;
  const cx = ARCH.x0 + r;
  for (let a = 180; a >= 0; a -= 15) pts.push([cx + r * Math.cos((a * Math.PI) / 180), 0, ARCH.spring + r * Math.sin((a * Math.PI) / 180)]);
  pts.push([ARCH.x1, 0, 0]);
  return pts;
};

const FACES: Face[] = [
  // floor
  { pts: [[0, 0, 0], [W, 0, 0], [W, D, 0], [0, D, 0]], group: "floor", model: C.floorM, mat: C.stone },
  // rug
  { pts: [[96, 112, 0.5], [262, 112, 0.5], [262, 238, 0.5], [96, 238, 0.5]], group: "furn", model: C.white, mat: C.rug, draw: "furn", top: true },
  // back wall inner face + left wall inner face
  { pts: [[0, 0, 0], [W, 0, 0], [W, 0, H], [0, 0, H]], group: "wall", model: C.white, mat: C.plaster },
  { pts: [[0, 0, 0], [0, D, 0], [0, D, H], [0, 0, H]], group: "wall", model: C.whiteR, mat: C.brick },
  // arch opening (drawn on the back wall)
  { pts: archPts(), group: "wall", model: C.whiteF, mat: C.oxblood },
  // wall caps (plan poché)
  { pts: [[-T, -T, H], [ARCH.x0, -T, H], [ARCH.x0, 0, H], [-T, 0, H]], group: "wall", model: C.wallTop, mat: C.wallTop, poche: true, draw: "wall", top: true },
  { pts: [[ARCH.x1, -T, H], [W + T, -T, H], [W + T, 0, H], [ARCH.x1, 0, H]], group: "wall", model: C.wallTop, mat: C.wallTop, poche: true, draw: "wall", top: true },
  { pts: [[ARCH.x0, -T, H], [ARCH.x1, -T, H], [ARCH.x1, 0, H], [ARCH.x0, 0, H]], group: "wall", model: C.wallTop, mat: C.wallTop, appear: "lintel", top: true },
  { pts: [[-T, 0, H], [0, 0, H], [0, D, H], [-T, D, H]], group: "wall", model: C.wallTop, mat: C.wallTop, poche: true, draw: "wall", top: true },
  // furniture, back to front
  ...box(28, 46, 14, 228, 60, [C.olive, C.oliveR, C.oliveF]), // back B
  ...box(40, 252, 14, 30, 60, [C.olive, C.oliveR, C.oliveF]), // back A
  ...box(40, 252, 30, 80, 30, [C.olive, C.oliveR, C.oliveF]), // seat A
  ...box(46, 96, 80, 228, 30, [C.olive, C.oliveR, C.oliveF]), // seat B
  ...box(78, 116, 34, 52, 50, [C.orange, C.orangeR, C.orangeR]), // cushions
  ...box(140, 178, 34, 52, 50, [C.orange, C.orangeR, C.orangeR]),
  ...box(54, 72, 120, 158, 50, [C.orange, C.orangeR, C.orangeR]),
  ...box(130, 226, 128, 192, 26, [C.timber, C.timberR, C.timberF]), // coffee table
  ...box(356, 396, 28, 68, 46, [C.terracotta, "#9c5734", "#8a4c2d"]), // planter
  ...box(330, 404, 236, 296, 40, [C.timber, C.timberR, C.timberF]), // console
  // near walls, cut low (section caps stay dark)
  ...box(-T, 82, D, D + T, LOW, [C.charcoal, C.whiteR, C.whiteF], "cut"),
  ...box(172, W + T, D, D + T, LOW, [C.charcoal, C.whiteR, C.whiteF], "cut"),
  ...box(W, W + T, 0, D, LOW, [C.charcoal, C.whiteR, C.whiteF], "cut"),
];
FACES.forEach((f) => {
  if (f.group === "cut" && f.top) {
    f.poche = true;
    f.draw = "wall";
  }
});

function diagonals(): Line[] {
  const out: Line[] = [];
  for (let k = -D; k < W; k += 40) {
    const y0 = Math.max(0, -k);
    const y1 = Math.min(D, W - k);
    if (y1 > y0) out.push({ pts: [[k + y0, y0, 0.3], [k + y1, y1, 0.3]], group: "floor" });
  }
  for (let k = 0; k < W + D; k += 40) {
    const y0 = Math.max(0, k - W);
    const y1 = Math.min(D, k);
    if (y1 > y0) out.push({ pts: [[k - y0, y0, 0.3], [k - y1, y1, 0.3]], group: "floor" });
  }
  return out;
}

function plantLines(): Line[] {
  const out: Line[] = [];
  const base: V3 = [376, 48, 46];
  const fronds = [
    [-40, -10, 120],
    [30, 10, 130],
    [-10, 30, 150],
    [20, -30, 140],
    [-30, 26, 110],
    [40, -14, 112],
    [0, 0, 160],
  ];
  fronds.forEach(([dx, dy, dz]) => {
    const pts: V3[] = [];
    for (let i = 0; i <= 8; i++) {
      const s = i / 8;
      pts.push([base[0] + dx * s, base[1] + dy * s, base[2] + dz * Math.sin(s * 1.4) + 10 * s]);
    }
    out.push({ pts, group: "plant", color: C.olive, width: 1.6 });
  });
  return out;
}

const LINES: Line[] = [
  ...diagonals(),
  // timber battens on the back wall
  ...Array.from({ length: 9 }, (_, i): Line => ({ pts: [[200 + i * 10, 0.5, 0], [200 + i * 10, 0.5, H]], group: "detail", color: C.timberF, width: 2.2 })),
  // brick coursing on the left wall
  ...Array.from({ length: 15 }, (_, i): Line => ({ pts: [[0.5, 0, 12 + i * 12.5], [0.5, D, 12 + i * 12.5]], group: "detail", color: "#8f4b2c", width: 0.8 })),
  ...plantLines(),
  // pendant
  { pts: [[178, 160, H], [178, 160, 128]], group: "late", color: C.charcoal, width: 1 },
  // plan only: dimension lines, door swing
  { pts: [[0, -54, 0], [W, -54, 0]], group: "plan", color: C.orange, width: 1.4 },
  { pts: [[0, -64, 0], [0, -44, 0]], group: "plan", color: C.orange, width: 1.4 },
  { pts: [[W, -64, 0], [W, -44, 0]], group: "plan", color: C.orange, width: 1.4 },
  { pts: [[ARCH.x0, -64, 0], [ARCH.x0, -44, 0]], group: "plan", color: C.orange, width: 1.4 },
  { pts: [[ARCH.x1, -64, 0], [ARCH.x1, -44, 0]], group: "plan", color: C.orange, width: 1.4 },
  { pts: [[-54, 0, 0], [-54, D, 0]], group: "plan", color: C.orange, width: 1.4 },
  { pts: [[-64, 0, 0], [-44, 0, 0]], group: "plan", color: C.orange, width: 1.4 },
  { pts: [[-64, D, 0], [-44, D, 0]], group: "plan", color: C.orange, width: 1.4 },
  {
    pts: Array.from({ length: 10 }, (_, i): V3 => {
      const a = (i / 9) * (Math.PI / 2);
      return [82 + 90 * Math.sin(a), D - 90 * Math.cos(a), 0];
    }),
    group: "plan",
    color: C.charcoal,
    width: 0.9,
    dash: "4 4",
  },
  { pts: [[82, D, 0], [82, D - 90, 0]], group: "plan", color: C.charcoal, width: 1.2 },
];

const STAGES = ["Plan", "Layout", "Volume", "Material", "Space"] as const;
const BOUNDS = [0, 0.24, 0.4, 0.7, 0.86, 1.01];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const r = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
const hex = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const RGB = new Map<string, number[]>();
const rgb = (h: string) => {
  let v = RGB.get(h);
  if (!v) RGB.set(h, (v = hex(h)));
  return v;
};
const mix = (a: string, b: string, t: number) => {
  if (t <= 0 || a === b) return a;
  if (t >= 1) return b;
  const A = rgb(a);
  const B = rgb(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`;
};

/* ------------------------------------------------------------- The drawing */

const VIEW = { w: 1040, h: 760 };
const LABELS: { at: V3; text: string }[] = [
  { at: [190, 175, 0], text: "Living" },
  { at: [126, D + 46, 0], text: "Entry" },
  { at: [335, -78, 0], text: "opening" },
];

/** Orange dark enough for small text (--color-orange-ink). */
const INK = "#8f451a";

/** Painting order, back to front. */
const RUG = FACES[1];
const WALLS = FACES.filter((f) => f.group === "wall" || f === RUG);
const SOLIDS = FACES.filter((f) => f !== RUG && (f.group === "furn" || f.group === "cut"));
const PLANTS = LINES.filter((l) => l.group === "plant");

/** Lines that always look alike share one stroke: fifty strokes become a dozen. */
const bundle = (keep: (l: Line) => boolean) => {
  const by = new Map<string, Line[]>();
  LINES.filter(keep).forEach((l) => {
    const k = [l.group, l.color, l.width, l.dash].join();
    by.set(k, [...(by.get(k) ?? []), l]);
  });
  return [...by.values()];
};
const FLOOR_LINES = bundle((l) => l.group === "floor");
const DETAIL_LINES = bundle((l) => l.group === "detail");
const PLAN_LINES = bundle((l) => l.group === "late" || l.group === "plan");

/** Paints the drawing at progress p (0 to 1) into a canvas already scaled to VIEW. */
function paint(g: CanvasRenderingContext2D, p: number, font: string) {
  const t = ease(r(p, 0.4, 0.58));
  const eW = ease(r(p, 0.52, 0.68));
  const eF = ease(r(p, 0.58, 0.72));
  const drawW = r(p, 0.03, 0.2);
  const drawF = r(p, 0.22, 0.36);
  const dims = r(p, 0.12, 0.22) * (1 - r(p, 0.38, 0.46));
  const m = r(p, 0.7, 0.84);
  const L = r(p, 0.84, 0.97);
  const S = 1.32 + (1.2 - 1.32) * t;
  const cx = 520;
  const cy = 390 + 84 * t;
  const th = (Math.PI / 4) * t;
  const sy = 1 - 0.42265 * t;
  const cos = Math.cos(th);
  const sin = Math.sin(th);

  /** Where a point of the room falls on the sheet. */
  let X = 0;
  let Y = 0;
  const at = (q: V3, e: number) => {
    const u = q[0] - W / 2;
    const v = q[1] - D / 2;
    X = cx + (u * cos - v * sin) * S;
    Y = cy + (u * sin + v * cos) * sy * S - q[2] * e * t * S;
  };
  /** Adds an outline to the current path and returns its length. */
  const trace = (pts: V3[], e: number, close: boolean) => {
    let len = 0;
    at(pts[0], e);
    const x0 = X;
    const y0 = Y;
    g.moveTo(X, Y);
    for (let i = 1; i < pts.length; i++) {
      const px = X;
      const py = Y;
      at(pts[i], e);
      g.lineTo(X, Y);
      len += Math.hypot(X - px, Y - py);
    }
    if (close) {
      g.closePath();
      len += Math.hypot(x0 - X, y0 - Y);
    }
    return len;
  };
  /** The pen has drawn this much of the outline so far. */
  const pen = (len: number, done: number) => {
    if (done >= 1) return;
    g.setLineDash([len, len]);
    g.lineDashOffset = len * (1 - done);
  };

  const face = (f: Face) => {
    const e = f.group === "furn" ? eF : f.group === "floor" ? 1 : eW;
    let fo = 1;
    if (f.group === "furn") fo = f.top ? r(t, 0.15, 0.6) : clamp(eF * 3);
    else if (f.group === "floor") fo = 0.25 + 0.75 * Math.max(t, m);
    else if (!f.top || f.appear === "lintel") fo = clamp(eW * 3);
    const done = f.draw === "wall" ? drawW : f.draw === "furn" ? drawF : 1;
    const so = (f.draw ? Math.min(1, done * 4) : clamp(t * 2)) * (1 - 0.45 * m);
    if (fo <= 0 && so <= 0) return;
    g.beginPath();
    const len = trace(f.pts, e, true);
    if (fo > 0) {
      g.globalAlpha = fo;
      g.fillStyle = f.poche ? C.charcoal : mix(f.model, f.mat, m);
      g.fill();
    }
    if (so > 0) {
      g.globalAlpha = so;
      g.strokeStyle = C.charcoal;
      g.lineWidth = 1.2;
      pen(len, done);
      g.stroke();
      if (done < 1) g.setLineDash([]);
    }
  };

  const strokes = (sets: Line[][]) => {
    g.lineCap = "round";
    for (const set of sets) {
      const l = set[0];
      const o = l.group === "plan" ? dims : l.group === "floor" ? 0.25 * drawW * (1 - t) + 0.45 * m : m;
      if (o <= 0) continue;
      g.beginPath();
      for (const q of set) trace(q.pts, l.group === "detail" || l.group === "late" ? eW : 1, false);
      g.globalAlpha = o;
      g.strokeStyle = l.color ?? C.charcoal;
      g.lineWidth = l.width ?? 0.8;
      if (l.dash) g.setLineDash(l.dash.split(" ").map(Number));
      g.stroke();
      if (l.dash) g.setLineDash([]);
    }
    g.lineCap = "butt";
  };

  g.lineJoin = "round";
  g.setLineDash([]);
  g.lineDashOffset = 0;

  face(FACES[0]);
  strokes(FLOOR_LINES);
  // the pendant's light on the floor
  if (L > 0) {
    at([178, 160, 0], 0);
    g.save();
    g.translate(X, Y);
    g.scale(170 * S, 170 * S * sy);
    const light = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    light.addColorStop(0, "rgb(242 178 122 / 0.85)");
    light.addColorStop(0.6, "rgb(195 109 56 / 0.18)");
    light.addColorStop(1, "rgb(195 109 56 / 0)");
    g.globalAlpha = L;
    g.fillStyle = light;
    g.fillRect(-1, -1, 2, 2);
    g.restore();
  }
  WALLS.forEach(face);
  strokes(DETAIL_LINES);
  SOLIDS.forEach(face);
  // planting grows
  const grown = r(p, 0.8, 0.96);
  const plant = r(p, 0.8, 0.9);
  if (plant > 0) {
    g.lineCap = "round";
    g.globalAlpha = plant;
    for (const l of PLANTS) {
      g.beginPath();
      const len = trace(l.pts, 1, false);
      g.strokeStyle = l.color ?? C.charcoal;
      g.lineWidth = l.width ?? 0.8;
      pen(len, grown);
      g.stroke();
      g.setLineDash([]);
    }
    g.lineCap = "butt";
  }
  strokes(PLAN_LINES);
  // pendant shade
  if (m > 0) {
    g.beginPath();
    trace([[164, 160, 118], [192, 160, 118], [178, 160, 136]], eW, true);
    g.globalAlpha = m;
    g.fillStyle = mix(C.charcoal, C.orange, L);
    g.fill();
    g.strokeStyle = C.charcoal;
    g.lineWidth = 1;
    g.stroke();
  }
  const words = r(p, 0.14, 0.24) * (1 - r(p, 0.36, 0.44));
  if (words > 0) {
    g.globalAlpha = words;
    g.fillStyle = INK;
    g.font = `14px ${font}`;
    g.textAlign = "center";
    for (const l of LABELS) {
      at(l.at, 0);
      g.fillText(l.text, X, Y);
    }
  }
  g.globalAlpha = 1;
}

export default function PlanToSpace({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [stage, setStage] = useState(0);
  const lastStage = useRef(-1);
  /** The scrubbed scroll trigger, so a stage can be reached directly. Null under reduced motion. */
  const track = useRef<ScrollTrigger | null>(null);
  const [canJump, setCanJump] = useState(false);

  /** Scroll to the point where stage i is complete. */
  const jump = (i: number) => {
    const st = track.current;
    if (!st) return;
    const at = Math.min(BOUNDS[i + 1], 1) - 0.03;
    const y = st.start + (st.end - st.start) * at;
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  useEffect(() => {
    const c = canvas.current!;
    const g = c.getContext("2d");
    if (!g) return;
    const font = getComputedStyle(c).fontFamily;
    const state = { p: motionOK() ? 0 : 1 };
    let warm = "";

    const render = () => {
      const p = state.p;
      if (c.width && c.height) {
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.clearRect(0, 0, c.width, c.height);
        const k = Math.min(c.width / VIEW.w, c.height / VIEW.h);
        g.setTransform(k, 0, 0, k, (c.width - VIEW.w * k) / 2, (c.height - VIEW.h * k) / 2);
        paint(g, p, font);
      }
      // the sheet itself warms as the lamp comes on
      const tone = mix(OSDO.ivory2, "#ecd3bb", r(p, 0.84, 0.97) * 0.85);
      if (tone !== warm && sheet.current) sheet.current.style.backgroundColor = warm = tone;
      const s = Math.max(0, BOUNDS.findIndex((b, i) => p >= b && p < BOUNDS[i + 1]));
      if (s !== lastStage.current) {
        lastStage.current = s;
        setStage(s);
      }
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };

    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      // sharp on any screen, without asking a phone for nine dots per point
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.round(width * dpr);
      c.height = Math.round(height * dpr);
      render();
    });
    ro.observe(c);
    // a canvas neither waits for its typeface nor repaints when it arrives; a lost one comes back blank
    let live = true;
    document.fonts?.load(`14px ${font}`).then(() => live && render()).catch(() => {});
    c.addEventListener("contextrestored", render);
    const stop = () => {
      live = false;
      ro.disconnect();
      c.removeEventListener("contextrestored", render);
    };
    render();
    if (!motionOK()) return stop;

    const tween = gsap.to(state, {
      p: 1,
      ease: "none",
      onUpdate: render,
      scrollTrigger: { trigger: root.current!.querySelector(".pts-track"), start: "top top", end: "bottom bottom", scrub: follow() },
    });
    track.current = tween.scrollTrigger ?? null;
    setCanJump(true);
    return () => {
      stop();
      track.current = null;
      setCanJump(false);
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  useGSAP(
    () => {
      // Section entry: the drafting grid sweeps across the sheet.
      if (!motionOK()) return;
      gsap.fromTo(
        root.current!.querySelector(".pts-sheet"),
        { clipPath: "inset(0% 100% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 15%", scrub: follow() } }
      );
    },
    { scope: root }
  );

  return (
    <section ref={root} className="pts" aria-labelledby="pts-title" data-section="From plan to space">
      <div className="pts-track">
        <div className="pts-stick grid-12">
          <div className="pts-copy col-span-6 md:col-span-4">
            <RevealText as={headingLevel} id="pts-title" className="t-xl" text={approach.title} />
            <ol className="pts-list" aria-label="Stages">
              {STAGES.map((s, i) => (
                <li key={s} className={i === stage ? "is-on" : i < stage ? "is-past" : ""} aria-current={i === stage ? "step" : undefined}>
                  {canJump ? (
                    <button type="button" className="pts-jump" onClick={() => jump(i)}>
                      <span className="num">{String(i + 1).padStart(2, "0")}</span>
                      <span className="pts-stage">{s}</span>
                    </button>
                  ) : (
                    <>
                      <span className="num">{String(i + 1).padStart(2, "0")}</span>
                      <span className="pts-stage">{s}</span>
                    </>
                  )}
                </li>
              ))}
            </ol>
            <div className="pts-progress" aria-hidden="true">
              <span ref={bar} />
            </div>
          </div>

          <div ref={sheet} className="pts-sheet col-span-6 md:col-start-5 md:col-span-8">
            <canvas
              ref={canvas}
              className="pts-canvas"
              role="img"
              aria-label="An animated drawing: a floor plan is drawn, furnished, raised into a three-dimensional room, then finished with materials and light."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
