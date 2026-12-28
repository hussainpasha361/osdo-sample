"use client";

import { useEffect, useId, useRef } from "react";
import { gsap, useGSAP, motionOK } from "@/lib/gsap";
import { onEnter } from "@/lib/onEnter";
import { OSDO_WORDMARK } from "./logos";

/**
 * The official OSDO wordmark (League Spartan), set out on its construction
 * guides like a drawing. It draws itself (on load in the hero, on view in
 * the footer): the guides are ruled, the letter outlines are traced, then
 * the letters fill in. The pointer becomes a compass: rays run from every
 * construction node to it and the letters lean towards it. A click redraws
 * the nearest letter. The letters stay black or off-white; orange is only
 * for the construction. Static under reduced motion.
 */
const { viewBox, letters } = OSDO_WORDMARK;
const [VX, VY, VW, VH] = viewBox.split(" ").map(Number);
const TOP = VY;
const BASE = VY + VH;
const MID = (TOP + BASE) / 2;
const CENTRES: [number, number][] = letters.map(({ box: [x, y, w, h] }) => [x + w / 2, y + h / 2]);
const [O1, , D, O2] = letters.map((l) => l.box);

const guides = [
  `M${VX - 20} ${TOP}H${VX + VW + 20}`,
  `M${VX - 20} ${BASE}H${VX + VW + 20}`,
  `M${VX - 20} ${MID}H${VX + VW + 20}`,
  ...CENTRES.map(([cx]) => `M${cx} ${TOP - 26}V${BASE + 26}`),
  ...[O1, O2].map(([x, y, w, h]) => {
    const r = Math.max(w, h) / 2 + 8;
    const cx = x + w / 2;
    const cy = y + h / 2;
    return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  }),
  `M${D[0]} ${TOP - 26}V${BASE + 26}`,
];
const nodes: [number, number][] = [...CENTRES, [D[0], D[1]], [D[0], D[1] + D[3]]];

const BASES = { light: [234, 230, 219], dark: [37, 38, 34] };

/** The construction carried on above the letters: the letter axes and the D's
 * stem run upward, crossed by ruled lines at the letters' quarter height, and
 * the whole grid fades out towards the top. */
function extensionGuides(rise: number) {
  const top = TOP - rise;
  const step = VH / 2;
  const verticals = [...CENTRES.map(([cx]) => cx), D[0], O1[0], O2[0] + O2[2]].map((x) => `M${x} ${TOP - 26}V${top}`);
  const rules: string[] = [];
  for (let y = TOP - step; y > top; y -= step) rules.push(`M${VX - 20} ${y}H${VX + VW + 20}`);
  return { top, paths: [...verticals, ...rules] };
}

export const WORDMARK_VIEW = { VX, VY, VW, VH };

/**
 * tone "light": off-white letters (footer, on olive). tone "dark": charcoal letters on ivory (hero).
 * drawOn "load" draws immediately (hero); "scroll" waits until it enters view.
 */
export default function ConstructedWordmark({
  className = "",
  tone = "light",
  drawOn = "scroll",
  delay = 0,
  label = "OSDO",
  extend = 0,
}: {
  className?: string;
  tone?: "light" | "dark";
  drawOn?: "load" | "scroll";
  delay?: number;
  label?: string;
  /** Carry the construction lines this far above the letters (wordmark units). */
  extend?: number;
}) {
  const maskId = `fwx-${useId().replace(/:/g, "")}`;
  const ext = extend > 0 ? extensionGuides(extend) : null;
  const ref = useRef<SVGSVGElement>(null);
  const drawn = useRef(false);
  const base = BASES[tone];

  useGSAP(
    () => {
      const svg = ref.current;
      if (!svg || !motionOK()) {
        svg?.classList.remove("draw--pending");
        drawn.current = true;
        return;
      }
      const waiting = drawOn === "load" && document.documentElement.classList.contains("is-loading");
      const glyphs = svg.querySelectorAll(".fw-glyph");
      const tl = gsap.timeline({
        ...(drawOn === "scroll" ? { paused: true } : { delay, paused: waiting }),
        onComplete: () => {
          svg.classList.remove("draw--pending");
          drawn.current = true;
        },
      });
      tl.fromTo(svg.querySelectorAll(".fw-guide"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: 0.035, ease: "power2.inOut" })
        .fromTo(svg.querySelectorAll(".fw-node"), { scale: 0, transformOrigin: "center" }, { scale: 1, duration: 0.45, stagger: 0.05, ease: "back.out(2)" }, 0.4)
        .fromTo(glyphs, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, stagger: 0.12, ease: "expo.inOut" }, 0.5)
        .fromTo(glyphs, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.6, stagger: 0.12, ease: "power2.out" }, 1.25);
      if (waiting) window.addEventListener("osdo:loaded", () => tl.play(), { once: true });
      if (drawOn === "scroll") return onEnter(svg, -15, () => tl.play());
    },
    { scope: ref }
  );

  // The cursor becomes a compass point.
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const groups = Array.from(svg.querySelectorAll<SVGGElement>(".fw-letter"));
    const rays = Array.from(svg.querySelectorAll<SVGLineElement>(".fw-ray"));
    const cross = svg.querySelector<SVGGElement>(".fw-cross")!;
    const read = svg.querySelector<SVGTextElement>(".fw-read")!;
    const moving = motionOK();
    const movers = groups.map((g) => ({
      x: gsap.quickTo(g, "x", { duration: 0.6, ease: "power3.out" }),
      y: gsap.quickTo(g, "y", { duration: 0.6, ease: "power3.out" }),
      r: gsap.quickTo(g, "rotation", { duration: 0.8, ease: "power3.out" }),
    }));
    groups.forEach((g, i) => gsap.set(g, { svgOrigin: `${CENTRES[i][0]} ${CENTRES[i][1]}` }));

    const toLocal = (e: PointerEvent) => {
      const pt = svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      return pt.matrixTransform(svg.getScreenCTM()!.inverse());
    };
    const leave = () => {
      svg.classList.remove("is-live");
      if (moving) movers.forEach((m) => (m.x(0), m.y(0), m.r(0)));
    };
    const move = (e: PointerEvent) => {
      if (!drawn.current) return;
      if (svg.closest(".is-morphing")) return leave();
      const p = toLocal(e);
      svg.classList.add("is-live");
      cross.setAttribute("transform", `translate(${p.x} ${p.y})`);
      read.setAttribute("x", String(p.x + 16));
      read.setAttribute("y", String(p.y - 14));
      read.textContent = `x ${String(Math.round(p.x - VX)).padStart(4, "0")}  y ${String(Math.round(p.y - VY)).padStart(4, "0")}`;
      rays.forEach((ray, i) => {
        const [nx, ny] = nodes[i];
        ray.setAttribute("x1", String(nx));
        ray.setAttribute("y1", String(ny));
        ray.setAttribute("x2", String(p.x));
        ray.setAttribute("y2", String(p.y));
        ray.style.opacity = String(Math.max(0.12, 1 - Math.hypot(p.x - nx, p.y - ny) / 520));
      });
      if (!moving) return;
      groups.forEach((_, i) => {
        const [cx, cy] = CENTRES[i];
        const dx = p.x - cx;
        const dy = p.y - cy;
        const k = Math.max(0, 1 - Math.hypot(dx, dy) / 260);
        movers[i].x(dx * 0.07 * k);
        movers[i].y(dy * 0.07 * k);
        movers[i].r((dx / 260) * 7 * k);
      });
    };
    const click = (e: PointerEvent) => {
      if (!drawn.current || svg.closest(".is-morphing")) return;
      const p = toLocal(e);
      let best = 0;
      let bd = Infinity;
      CENTRES.forEach(([cx, cy], i) => {
        const d = Math.hypot(p.x - cx, p.y - cy);
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      if (bd > 200) return;
      const glyph = groups[best].querySelector(".fw-glyph");
      const pulse = svg.querySelectorAll<SVGCircleElement>(".fw-pulse")[best];
      if (moving && glyph) {
        gsap
          .timeline()
          .to(glyph, { fillOpacity: 0, duration: 0.2 })
          .fromTo(glyph, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, ease: "expo.inOut" })
          .to(glyph, { fillOpacity: 1, duration: 0.4 }, "-=0.25");
        gsap.fromTo(pulse, { attr: { r: 20 }, opacity: 0.9 }, { attr: { r: 170 }, opacity: 0, duration: 1.1, ease: "power2.out" });
      }
      if (e.pointerType !== "mouse") window.setTimeout(leave, 1400);
    };
    svg.addEventListener("pointermove", move);
    svg.addEventListener("pointerleave", leave);
    svg.addEventListener("pointerdown", click);
    return () => {
      svg.removeEventListener("pointermove", move);
      svg.removeEventListener("pointerleave", leave);
      svg.removeEventListener("pointerdown", click);
    };
  }, [base]);

  return (
    <svg ref={ref} className={`footer-word footer-word--${tone} draw--pending ${className}`} viewBox={viewBox} overflow="visible" role="img" aria-label={label}>
      {ext ? (
        <>
          <defs>
            <linearGradient id={`${maskId}-g`} gradientUnits="userSpaceOnUse" x1="0" y1={TOP} x2="0" y2={ext.top}>
              <stop offset="0" stopColor="#fff" />
              <stop offset="0.55" stopColor="#fff" stopOpacity="0.7" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id={maskId} maskUnits="userSpaceOnUse" x={VX - 40} y={ext.top} width={VW + 80} height={TOP - ext.top + 30}>
              <rect x={VX - 40} y={ext.top} width={VW + 80} height={TOP - ext.top + 30} fill={`url(#${maskId}-g)`} />
            </mask>
          </defs>
          <g mask={`url(#${maskId})`}>
            {ext.paths.map((d, i) => (
              <path key={`x${i}`} className="fw-guide fw-guide--ext" d={d} pathLength={1} data-stroke />
            ))}
          </g>
        </>
      ) : null}
      {guides.map((d, i) => (
        <path key={`g${i}`} className="fw-guide" d={d} pathLength={1} data-stroke />
      ))}
      <g className="fw-rays" aria-hidden="true">
        {nodes.map((_, i) => (
          <line key={`r${i}`} className="fw-ray" />
        ))}
      </g>
      {CENTRES.map(([x, y], i) => (
        <circle key={`p${i}`} className="fw-pulse" cx={x} cy={y} r={20} opacity={0} />
      ))}
      {letters.map((l, i) => (
        <g key={`L${i}`} className="fw-morph" data-letter={i}>
          <g className="fw-letter">
            <path className="fw-glyph" d={l.d} pathLength={1} data-stroke />
          </g>
        </g>
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={`n${i}`} className="fw-node" cx={x} cy={y} r={5} />
      ))}
      <g className="fw-cross" aria-hidden="true">
        <circle r={10} />
        <path d="M-22 0H22M0 -22V22" />
      </g>
      <text className="fw-read" aria-hidden="true" />
    </svg>
  );
}
