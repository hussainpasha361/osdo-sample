"use client";

import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { BL, OSDO } from "@/lib/palette";
import { usePathname, useRouter } from "next/navigation";
import { gsap, motionOK } from "@/lib/gsap";
import { OSDO_WORDMARK, BATHLAB_LOGO } from "@/components/brand/logos";

/**
 * The gateway between OSDO and BathLab: an act of renovation.
 *
 * Breaking down: the page in view shudders, then comes apart. Its headings,
 * images, buttons and links fall away under gravity, and the floors behind
 * them follow. Building: the other brand is laid tile by tile (for BathLab,
 * tiles drawn in its blue ink on sketchbook paper), row upon row from the bottom of the screen, and its name is set in the middle. The route
 * changes underneath; on arrival the tiles turn away to reveal the new page.
 * The same act runs the other way back to OSDO. Under reduced motion it is a
 * plain navigation.
 */
type Target = "bathlab" | "osdo";
type Ctx = { go: (href: string, origin?: { x: number; y: number }) => void };
const GatewayCtx = createContext<Ctx | null>(null);

export const isBathLabPath = (p: string) => p === "/bathlab" || p.startsWith("/bathlab/") || p.startsWith("/bathlab#");

/** What falls: the visible pieces of the page, outermost first. */
const PIECES = "h1,h2,h3,h4,p,figure,img,video,svg,button,a,li,label,input,textarea,select,blockquote,.t-note,.nav-cell";
const MAX_PIECES = 90;

/** BathLab's tiles: glazed tile, hatching and plain fields in ink, paper and white. */
const INK = BL.ink;
const PAPER = BL.paper;
const grid = (n: number) => Array.from({ length: n - 1 }, (_, i) => ((i + 1) * 100) / n).map((p) => `M${p} 0V100M0 ${p}H100`).join("");
const BL_TILES = [
  `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="100" fill="${PAPER}"/><path d="${grid(3)}" stroke="${INK}" stroke-width="1.4" fill="none"/></svg>`,
  `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="100" fill="#fff"/><path d="${grid(4)}" stroke="${INK}" stroke-width="0.8" fill="none" opacity=".55"/></svg>`,
  `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="100" fill="${PAPER}"/><path d="${Array.from({ length: 14 }, (_, i) => `M${i * 10 - 40} 100L${i * 10 + 10} 0`).join("")}" stroke="${INK}" stroke-width="0.9" fill="none" opacity=".7"/></svg>`,
  `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="100" fill="${INK}"/></svg>`,
  `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="100" fill="${BL.blue}"/><path d="${grid(2)}" stroke="#fff" stroke-width="1" fill="none" opacity=".5"/></svg>`,
  `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="100" fill="#fff"/></svg>`,
];
const OSDO_TILES = [OSDO.ivory, OSDO.ivory2, OSDO.olive, OSDO.oliveDeep, OSDO.charcoal, OSDO.orange, OSDO.timber, OSDO.stone];

const rand = (a: number, b: number) => a + Math.random() * (b - a);
/** The first crossing of a visit plays at full length; later ones are brisker. */
const PACE_KEY = "osdo-crossed";
const pace = () => {
  try {
    return sessionStorage.getItem(PACE_KEY) ? 1.45 : 1;
  } catch {
    return 1;
  }
};
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

function visibleIn(r: DOMRect, vw: number, vh: number) {
  return r.width > 2 && r.height > 2 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
}

function collectPieces(shell: HTMLElement, vw: number, vh: number) {
  const found: HTMLElement[] = [];
  shell.querySelectorAll<HTMLElement>(PIECES).forEach((el) => {
    if (found.length >= MAX_PIECES * 3) return;
    const r = el.getBoundingClientRect();
    if (!visibleIn(r, vw, vh) || r.width * r.height > vw * vh * 0.45) return;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none" || cs.opacity === "0") return;
    found.push(el);
  });
  // keep the outermost piece of each nest so things fall whole
  const set = new Set(found);
  const outer = found.filter((el) => {
    for (let p = el.parentElement; p && p !== shell; p = p.parentElement) if (set.has(p)) return false;
    return true;
  });
  return outer.slice(0, MAX_PIECES);
}

function collectFloors(shell: HTMLElement, vw: number, vh: number) {
  const main = shell.querySelector("main");
  const candidates = [...Array.from(shell.children), ...(main ? Array.from(main.children) : [])] as HTMLElement[];
  return candidates.filter((el) => {
    if (el === main || el.tagName === "SCRIPT" || el.tagName === "STYLE") return false;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    return visibleIn(el.getBoundingClientRect(), vw, vh);
  });
}

export function GatewayProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const pending = useRef<{ target: Target; safety: number } | null>(null);
  const busy = useRef(false);
  const grid = useRef<{ rows: number; cols: number }>({ rows: 1, cols: 1 });

  const reveal = useCallback(() => {
    const el = root.current;
    const p = pending.current;
    if (!el || !p) return;
    pending.current = null;
    window.clearTimeout(p.safety);
    const html = document.documentElement;
    html.style.removeProperty("background");
    document.body.style.removeProperty("background");
    window.scrollTo(0, 0);
    const tiles = el.querySelectorAll(".gw-t");
    const { rows, cols } = grid.current;
    const speed = pace();
    try {
      sessionStorage.setItem(PACE_KEY, "1");
    } catch {}
    gsap
      .timeline({ delay: 0.2 / speed })
      .timeScale(speed)
      .to(el.querySelector(`.gw-plaque[data-brand="${p.target}"]`), { scale: 0.9, opacity: 0, duration: 0.35, ease: "power2.in" }, 0)
      .to(tiles, { rotationY: 90, opacity: 0, duration: 0.42, ease: "power2.in", stagger: { grid: [rows, cols], from: "center", amount: 0.45 } }, 0.15)
      .add(() => window.dispatchEvent(new Event("gateway:arrived")), 0.3)
      .add(() => {
        el.classList.remove("is-active");
        el.querySelector(".gw-wall")!.innerHTML = "";
        busy.current = false;
        window.__lenis?.start();
        // Keyboard and screen-reader users land at the start of the new page.
        document.getElementById("main")?.focus({ preventScroll: true });
      });
  }, []);

  const go = useCallback(
    (href: string, origin?: { x: number; y: number }) => {
      const el = root.current;
      const target: Target = isBathLabPath(href) ? "bathlab" : "osdo";
      if (busy.current) return;
      if (!el || !motionOK()) {
        router.push(href);
        return;
      }
      busy.current = true;
      router.prefetch(href);
      (document.activeElement as HTMLElement | null)?.blur?.();
      window.__lenis?.stop();

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const o = origin ?? { x: vw / 2, y: vh / 2 };
      const shell = document.querySelector<HTMLElement>("[data-gateway-shell]");
      const pieces = shell ? collectPieces(shell, vw, vh) : [];
      const floors = shell ? collectFloors(shell, vw, vh) : [];

      // Lay out the new brand's tiles, square, covering the screen.
      const cols = vw >= 1100 ? 8 : vw >= 700 ? 6 : 4;
      const size = Math.ceil(vw / cols);
      const rows = Math.ceil(vh / size);
      grid.current = { rows, cols };
      const wall = el.querySelector<HTMLElement>(".gw-wall")!;
      let markup = "";
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const pos = `left:${c * size}px;top:${r * size}px;width:${size + 1}px;height:${size + 1}px`;
          if (target === "bathlab") {
            markup += `<span class="gw-t" data-r="${r}" style="${pos}">${pick(BL_TILES)}</span>`;
          } else {
            markup += `<span class="gw-t" data-r="${r}" style="${pos};background:${pick(OSDO_TILES)}"></span>`;
          }
        }
      wall.innerHTML = markup;
      el.dataset.target = target;
      el.classList.add("is-active");

      const tiles = gsap.utils.toArray<HTMLElement>(".gw-t", wall);
      const plaque = el.querySelector(`.gw-plaque[data-brand="${target}"]`)!;
      const glyphs = plaque.querySelectorAll(".gw-glyph");
      gsap.set(el.querySelectorAll(".gw-plaque"), { autoAlpha: 0 });
      gsap.set(tiles, { y: -(vh + size) });

      // Inline pieces cannot move on their own; let them.
      pieces.forEach((p) => {
        if (getComputedStyle(p).display === "inline") p.style.display = "inline-block";
      });
      // What shows behind the falling floors.
      const backdrop = target === "bathlab" ? INK : OSDO.charcoal;
      document.documentElement.style.background = backdrop;
      document.body.style.background = backdrop;
      if (shell) {
        shell.style.background = "transparent";
        shell.style.backgroundImage = "none";
      }

      const tl = gsap.timeline().timeScale(pace());
      // 1. the shudder
      tl.to(floors, { keyframes: { x: [0, -5, 4, -3, 2, 0] }, duration: 0.3, ease: "none" }, 0);
      // 2. the pieces fall, nearest the click first
      const diag = Math.hypot(vw, vh);
      pieces.forEach((p) => {
        const r = p.getBoundingClientRect();
        const near = Math.hypot(r.left + r.width / 2 - o.x, r.top + r.height / 2 - o.y) / diag;
        tl.to(
          p,
          {
            y: vh - r.top + r.height + rand(40, 240),
            x: rand(-90, 90),
            rotation: rand(-38, 38),
            duration: rand(0.7, 1.05),
            ease: "power2.in",
          },
          0.2 + near * 0.35 + rand(0, 0.2)
        );
      });
      // 3. the floors give way, lowest first
      floors
        .slice()
        .sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)
        .forEach((f, i) => {
          tl.to(f, { y: vh * 1.15, rotation: i % 2 ? -rand(1.5, 4) : rand(1.5, 4), duration: 0.8, ease: "power3.in" }, 0.55 + i * 0.07);
        });
      // 4. the new brand is laid, row upon row from the floor
      const buildAt = 1.25;
      tiles.forEach((t) => {
        const r = Number(t.dataset.r);
        tl.to(t, { y: 0, duration: 0.5, ease: "back.out(1.15)" }, buildAt + (rows - 1 - r) * 0.085 + rand(0, 0.08));
      });
      const doneAt = buildAt + rows * 0.085 + 0.45;
      // 5. its name is set in the middle
      tl.fromTo(plaque, { autoAlpha: 0, y: -vh * 0.6, rotation: -4 }, { autoAlpha: 1, y: 0, rotation: 0, duration: 0.55, ease: "back.out(1.4)" }, doneAt - 0.35)
        .fromTo(glyphs, { opacity: 0, yPercent: -60 }, { opacity: 1, yPercent: 0, duration: 0.4, stagger: 0.035, ease: "back.out(2)" }, doneAt - 0.05)
        .add(() => {
          pending.current = { target, safety: window.setTimeout(reveal, 6000) };
          router.push(href);
        }, doneAt + 0.35);
    },
    [router, reveal]
  );

  // Arrival: once the new route has rendered, the tiles turn away.
  useEffect(() => {
    if (pending.current) reveal();
  }, [pathname, reveal]);

  return (
    <GatewayCtx.Provider value={{ go }}>
      {children}
      <div ref={root} className="gw" aria-hidden="true">
        <div className="gw-wall" />
        <div className="gw-plaque" data-brand="bathlab">
          <svg viewBox={BATHLAB_LOGO.viewBox} fill="currentColor">
            {[...BATHLAB_LOGO.word, ...BATHLAB_LOGO.by].map((g, i) => (
              <path key={i} className="gw-glyph" d={g.d} />
            ))}
          </svg>
        </div>
        <div className="gw-plaque" data-brand="osdo">
          <svg viewBox={OSDO_WORDMARK.viewBox} fill="currentColor">
            {OSDO_WORDMARK.letters.map((g, i) => (
              <path key={i} className="gw-glyph" d={g.d} />
            ))}
          </svg>
        </div>
      </div>
    </GatewayCtx.Provider>
  );
}

/** Navigate across the gateway. Falls back to a plain navigation outside the provider. */
export function useGateway() {
  const ctx = useContext(GatewayCtx);
  const router = useRouter();
  return ctx ?? { go: (href: string) => router.push(href) };
}
