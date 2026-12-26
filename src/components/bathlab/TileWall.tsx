"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motionOK } from "@/lib/gsap";
import { materials } from "@/content/bathlab";

/**
 * The Material Lab's wall. BathLab's four surfaces, and a bathroom wall drawn
 * in ink to lay them on: pick a surface, then drag across the wall (or tap),
 * and each tile is set where you pass. Three buttons do the same for a whole
 * wall, half height, or a bare one, so nothing depends on dragging. What you
 * settle on can be carried into the enquiry below.
 *
 * The tiles are drawn, not photographed: a play surface, not a product range.
 */
const S = 60;
const COLS = 20;
const ROWS = 11;
const HALF = 5; // tiled up to here, counted from the floor
type Key = "tile" | "stone" | "timber" | "terrazzo";
const VARIANTS: Record<Key, number> = { tile: 3, stone: 3, timber: 2, terrazzo: 3 };
const labelOf = (k: string) => materials.find((m) => m.key === k)?.label.toLowerCase() ?? k;
const variant = (k: Key, c: number, r: number) => (k === "timber" ? c % 2 : (c * 7 + r * 13 + ((c * r) % 5)) % VARIANTS[k]);
const list = (keys: string[]) => (keys.length < 2 ? (keys[0] ?? "") : `${keys.slice(0, -1).join(", ")} and ${keys[keys.length - 1]}`);

const GRIT = ["M7 7h2M21 40h1M52 22h2M34 55h1M16 54h1", "M50 7h1M6 20h2M24 24h1M53 40h2M40 56h1", "M20 6h1M54 18h2M5 38h1M36 32h2M12 55h1"];

/** One 60 × 60 tile of each surface, in a few versions so no two neighbours match. */
function Surfaces() {
  const glaze = ["#1d34b0", "#2a47c6", "#2239ba"];
  const stone = ["#ead9c2", "#e4d1b6", "#efe1cd"];
  const bands = ["M2 16Q20 12 34 17T58 14M2 34Q16 38 32 33T58 37M2 49Q24 45 40 50T58 48", "M2 12Q22 17 38 12T58 16M2 29Q14 25 36 30T58 27M2 46Q26 50 58 43", "M2 21Q18 17 30 22T58 19M2 40Q28 35 44 41T58 39"];
  const pits = ["M12 25h4M40 26h3M24 42h5M49 7h3", "M20 21h4M46 37h4M10 38h3M33 54h4", "M14 9h4M42 30h5M22 31h3M50 51h3"];
  const oak = ["#c89a69", "#bf8f5e"];
  const chips = [
    ["M9 12l8-3 5 6-7 5zM38 36l9-2 3 7-8 4zM30 6l5 1-1 5-5-1z", "M41 11l8 2-2 7-7-2zM11 38l7-4 4 6-6 5zM27 49l5-2 3 4-5 3z", "M26 24l6-2 3 5-5 4zM6 26l3 1-1 4-3-1zM50 50l4-1 1 4-4 1z"],
    ["M34 9l8 1 1 7-8 1zM8 44l8-3 4 6-7 5zM47 27l5 2-2 5-5-2z", "M10 10l7 1-1 7-7-1zM31 38l8-2 3 7-8 3zM22 28l4-1 1 4-4 1z", "M24 14l4 1-1 5-4-1zM48 45l6-2 1 6-5 2zM6 30l4-1 1 3-4 1z"],
    ["M13 26l9-3 4 7-8 4zM42 44l7-1 2 6-7 2zM46 8l5 1-1 4-5-1z", "M30 10l7-2 3 6-6 4zM8 47l6-1 1 6-6 1zM45 25l6 1-1 6-6-1z", "M8 9l5-1 2 5-5 2zM29 40l5-2 3 5-5 3zM24 52l4 0 0 4-4 0z"],
  ];
  return (
    <defs>
      {glaze.map((f, i) => (
        <symbol key={i} id={`tw-tile-${i}`} viewBox="0 0 60 60">
          <rect x="1.2" y="1.2" width="57.6" height="57.6" rx="1.5" fill={f} />
          <path d="M5 5H55M5 5V55" stroke="#fff" strokeOpacity=".34" strokeWidth="1.6" fill="none" />
          <path d={["M10 34L34 10H46L10 46Z", "M12 24L24 12H30L12 30Z", "M14 44L44 14H50L14 50Z"][i]} fill="#fff" opacity=".15" />
          <path d="M57.6 3V57.6H3" stroke="#0c1a66" strokeOpacity=".5" strokeWidth="1.6" fill="none" />
        </symbol>
      ))}
      {stone.map((f, i) => (
        <symbol key={i} id={`tw-stone-${i}`} viewBox="0 0 60 60">
          <rect x=".6" y=".6" width="58.8" height="58.8" fill={f} />
          <path d={bands[i]} stroke="#c3a67f" strokeWidth="1.5" strokeOpacity=".6" fill="none" />
          <path d={pits[i]} stroke="#8e7350" strokeWidth="1.8" strokeLinecap="round" strokeOpacity=".65" />
        </symbol>
      ))}
      {oak.map((f, i) => (
        <symbol key={i} id={`tw-timber-${i}`} viewBox="0 0 60 60">
          <rect width="60" height="60" fill={f} />
          <path d="M0 0V60M12 0V60M24 0V60M36 0V60M48 0V60" stroke="#6b4522" strokeWidth="2" strokeOpacity=".75" />
          <path d="M4 0V60M16 0V60M28 0V60M40 0V60M52 0V60" stroke="#fff" strokeWidth="2.4" strokeOpacity=".22" />
          <path d={i ? "M8 0V22M20 14V60M44 30V60M56 0V40" : "M9 26V60M31 0V34M43 8V44M56 36V60"} stroke="#7d5530" strokeWidth=".9" strokeOpacity=".6" />
        </symbol>
      ))}
      {chips.map(([a, b, c], i) => (
        <symbol key={i} id={`tw-terrazzo-${i}`} viewBox="0 0 60 60">
          <rect x=".3" y=".3" width="59.4" height="59.4" fill="#f3ebdf" />
          <path d={b} fill="#cdb797" transform="translate(-9 -9) scale(1.3)" />
          <path d={c} fill="#a8bde6" transform="translate(-6 -6) scale(1.2)" />
          <path d={a} fill="#4a60c4" transform="translate(14 12) scale(.6)" />
          <path d={GRIT[i]} stroke="#b59d79" strokeWidth="1.8" strokeLinecap="round" />
        </symbol>
      ))}
    </defs>
  );
}

/** The room, in ink: fixtures filled with paper so the wall runs on behind them. */
function Fixtures({ halo = false }: { halo?: boolean }) {
  return (
    <g className={halo ? "tw-room tw-room--halo" : "tw-room"}>
      {/* floor */}
      <path className="p" d="M0 660H1200V720H0Z" />
      <path className="k" d="M0 660H1200" />
      <path className="h" d="M0 690H1200M90 660L20 720M250 660L200 720M410 660L380 720M570 660L560 720M730 660L740 720M890 660L920 720M1050 660L1100 720" />
      {/* mirror and wall light */}
      <path className="p k" d="M350 390V232A78 78 0 0 1 506 232V390Z" />
      <path className="h" d="M362 380V234A66 66 0 0 1 494 234V380ZM384 330L450 256M394 352L476 262M436 360L480 312" />
      <path className="p k" d="M556 214A21 21 0 1 0 598 214A21 21 0 1 0 556 214ZM577 235V262M563 262H591" />
      {/* vanity, basin and tap */}
      <path className="p k" d="M318 486H538V506H318ZM332 506H524V592H332Z" />
      <path className="h" d="M428 506V592M396 548H412M444 548H460M340 600H516" />
      <path className="p k" d="M372 446H484Q480 486 428 486Q376 486 372 446Z" />
      <path className="k" d="M428 446V414Q428 402 440 402H452V414M420 424H428" />
      <path className="h" d="M390 456Q396 474 416 479M466 456L456 470" />
      {/* bath with a towel over the rim */}
      <path className="p k" d="M610 512Q612 500 626 500H872Q886 500 888 512Q886 640 818 644H680Q612 640 610 512Z" />
      <path className="h" d="M622 514H876M640 534Q646 606 694 628M656 530Q662 590 700 618M860 540Q850 600 818 622" />
      <path className="k" d="M690 644V656M808 644V656" />
      <path className="p k" d="M764 494H812V590Q788 598 764 590Z" />
      <path className="h" d="M772 502V584M780 502V588M796 502V588M804 502V585M764 574H812" />
      {/* floor-standing bath filler */}
      <path className="k" d="M906 660V462Q906 448 892 448H876V462M898 486H914" />
      {/* shower: head, control and a glass screen */}
      <path className="k" d="M1096 120H1060V168M1026 180Q1060 156 1094 180Z" />
      <path className="h" d="M1036 192V330M1048 192V356M1060 192V340M1072 192V360M1084 192V328" strokeDasharray="5 9" />
      <path className="p k" d="M1044 392H1076V448H1044Z" />
      <path className="k" d="M1060 408V420M1050 432H1070" />
      <path className="k" d="M974 96V660M980 96V660" />
      {/* towel ladder on the left */}
      <path className="k" d="M118 660L150 250M214 660L182 250M147 292H185M142 364H190M136 440H196M130 516H202M124 592H208" />
      <path className="p k" d="M134 364H198V486Q166 494 134 486Z" />
      <path className="h" d="M144 372V482M154 372V486M178 372V486M188 372V483M134 468H198" />
    </g>
  );
}

export default function TileWall() {
  const svg = useRef<SVGSVGElement>(null);
  const cells = useRef<(SVGUseElement | null)[]>([]);
  const wall = useRef<(Key | null)[]>(Array(COLS * ROWS).fill(null));
  const timers = useRef<number[]>([]);
  const last = useRef<{ c: number; r: number } | null>(null);
  /** Lays at once whatever a spread still has to do; null when none is running. */
  const rest = useRef<(() => void) | null>(null);
  const begun = useRef(false);
  const [picked, setPicked] = useState<Key>("tile");
  const [used, setUsed] = useState<Key[]>([]);
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);

  const count = useCallback(() => {
    const on = new Set(wall.current.filter(Boolean));
    setUsed(materials.map((m) => m.key as Key).filter((k) => on.has(k)));
    setSent(false);
  }, []);

  /** Sets one tile, pressed into place. */
  const lay = useCallback((c: number, r: number, k: Key | null, animate = true) => {
    const i = r * COLS + c;
    const el = cells.current[i];
    if (!el || wall.current[i] === k) return;
    wall.current[i] = k;
    if (!k) {
      el.removeAttribute("href");
      return;
    }
    el.setAttribute("href", `#tw-${k}-${variant(k, c, r)}`);
    if (animate && motionOK()) {
      el.animate(
        [
          { opacity: 0, transform: "scale(0.6) rotate(-6deg)" },
          { opacity: 1, transform: "scale(1.05)", offset: 0.65 },
          { opacity: 1, transform: "none" },
        ],
        { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
    }
  }, []);

  /** Lays (or clears) many tiles at once, spreading from a corner. */
  const spread = useCallback(
    (want: (r: number) => Key | null, from: { c: number; r: number }) => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      begun.current = true;
      const rings = new Map<number, [number, number][]>();
      for (let r = 0; r < ROWS; r++)
        for (let c = 0; c < COLS; c++) {
          const d = Math.round(Math.hypot(c - from.c, (r - from.r) * 1.3));
          rings.set(d, [...(rings.get(d) ?? []), [c, r]]);
        }
      const now = !motionOK();
      rings.forEach((ring, d) => {
        const set = () => ring.forEach(([c, r]) => lay(c, r, want(r), !now));
        if (now) set();
        else timers.current.push(window.setTimeout(set, d * 34));
      });
      rest.current = () => {
        timers.current.forEach(clearTimeout);
        rings.forEach((ring) => ring.forEach(([c, r]) => lay(c, r, want(r), false)));
        rest.current = null;
      };
      timers.current.push(
        window.setTimeout(
          () => {
            rest.current = null;
            count();
          },
          now ? 0 : 26 * 34
        )
      );
    },
    [lay, count]
  );

  // The wall begins half tiled, laid as it comes into view.
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (begun.current) return; // someone got there first: leave their wall alone
        spread((r) => (r >= ROWS - HALF ? "tile" : null), { c: 0, r: ROWS - 1 });
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.current.forEach(clearTimeout);
    };
  }, [spread]);

  const cellAt = (e: React.PointerEvent) => {
    const m = svg.current?.getScreenCTM();
    if (!m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    const c = Math.floor(p.x / S);
    const r = Math.floor(p.y / S);
    return c >= 0 && c < COLS && r >= 0 && r < ROWS ? { c, r } : null;
  };
  /** Every tile between the last point and this one, so a quick stroke leaves no gaps. */
  const stroke = (e: React.PointerEvent) => {
    const to = cellAt(e);
    if (!to) return;
    const from = last.current ?? to;
    const n = Math.max(Math.abs(to.c - from.c), Math.abs(to.r - from.r), 1);
    for (let i = 0; i <= n; i++) lay(Math.round(from.c + ((to.c - from.c) * i) / n), Math.round(from.r + ((to.r - from.r) * i) / n), picked);
    last.current = to;
  };
  const down = useRef(false);
  const end = () => {
    if (!down.current) return;
    down.current = false;
    last.current = null;
    count();
  };

  /** Starts the enquiry with the surfaces on the wall. */
  const toEnquiry = () => {
    const area = document.querySelector<HTMLTextAreaElement>("#contact textarea");
    if (!area || !used.length) return;
    const line = `Surfaces I like: ${list(used.map(labelOf))}.`;
    const rest = area.value.replace(/^Surfaces I like:.*(\n+|$)/, "");
    area.value = rest ? `${line}\n\n${rest}` : `${line}\n`;
    area.dispatchEvent(new Event("input", { bubbles: true }));
    setSent(true);
  };

  const tiles = useMemo(
    () =>
      Array.from({ length: COLS * ROWS }, (_, i) => (
        <use
          key={i}
          ref={(el) => {
            cells.current[i] = el;
          }}
          className="tw-cell"
          x={(i % COLS) * S}
          y={Math.floor(i / COLS) * S}
          width={S}
          height={S}
        />
      )),
    []
  );

  return (
    <div className="tw">
      <fieldset className="tw-pick">
        <legend className="sr-only">Surface</legend>
        {materials.map((m) => (
          <label key={m.key} className="tw-opt">
            <input type="radio" name="surface" value={m.key} checked={picked === m.key} onChange={() => setPicked(m.key as Key)} />
            <span className="tw-opt-in">
              <svg className="tw-chip" viewBox="0 0 120 60" aria-hidden="true">
                <use href={`#tw-${m.key}-0`} width="60" height="60" />
                <use href={`#tw-${m.key}-1`} x="60" width="60" height="60" />
              </svg>
              <span className="tw-opt-text">
                <span className="tw-opt-name">{m.label}</span>
                <span className="tw-opt-line">{m.line}</span>
              </span>
            </span>
          </label>
        ))}
      </fieldset>

      <div className="tw-stage">
        <svg
          ref={svg}
          className="tw-svg"
          viewBox={`0 0 ${COLS * S} ${ROWS * S + S}`}
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label={`A bathroom wall drawn in ink, ${used.length ? `with ${list(used.map(labelOf))} on it` : "bare"}`}
          onPointerDown={(e) => {
            if (e.button) return;
            down.current = true;
            last.current = null;
            begun.current = true;
            rest.current?.();
            setTouched(true);
            stroke(e);
          }}
          onPointerMove={(e) => down.current && stroke(e)}
          onPointerUp={end}
          onPointerLeave={end}
          onPointerCancel={end}
        >
          <Surfaces />
          <path className="tw-setout" d={`${Array.from({ length: COLS + 1 }, (_, i) => `M${i * S} 0V${ROWS * S}`).join("")}${Array.from({ length: ROWS }, (_, i) => `M0 ${i * S}H${COLS * S}`).join("")}`} />
          {tiles}
          {/* first a margin of bare paper round every line, so the ink reads over any surface */}
          <Fixtures halo />
          <Fixtures />
        </svg>
        <p className={`bl-hand tw-hint ${touched ? "is-gone" : ""}`} aria-hidden="true">
          drag across the wall
        </p>
      </div>

      <div className="tw-tools">
        <div className="tw-btns" role="group" aria-label={`Lay ${labelOf(picked)}`}>
          <button type="button" className="tw-btn" onClick={() => (setTouched(true), spread(() => picked, { c: 0, r: ROWS - 1 }))}>
            Whole wall
          </button>
          <button type="button" className="tw-btn" onClick={() => (setTouched(true), spread((r) => (r >= ROWS - HALF ? picked : null), { c: 0, r: ROWS - 1 }))}>
            Half height
          </button>
          <button type="button" className="tw-btn" onClick={() => spread(() => null, { c: COLS, r: 0 })}>
            Clear
          </button>
        </div>
        <a href="#contact" className="tw-send" aria-disabled={!used.length} onClick={toEnquiry}>
          Add to my enquiry
          <svg width="16" height="12" viewBox="0 0 18 14" aria-hidden="true">
            <path d="M11 1l6 6-6 6M17 7H1" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </a>
        <p className="sr-only" aria-live="polite">
          {sent ? "Added to the enquiry form." : used.length ? `On the wall: ${list(used.map(labelOf))}.` : "The wall is bare."}
        </p>
      </div>
    </div>
  );
}
