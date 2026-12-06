"use client";

import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, motionOK } from "@/lib/gsap";
import { OSDO_WORDMARK, BATHLAB_LOGO } from "@/components/brand/logos";

/**
 * The gateway between OSDO and BathLab.
 *
 * Deconstruction: the page in view steps back and its construction grid
 * draws over it. Reconstruction: the grid's cells turn, one by one from the
 * link that was pressed, into the other brand's colour, and its logo assembles
 * letter by letter. The route changes underneath; on arrival the cells turn
 * away to reveal the new page. The same sequence runs in reverse on the way
 * back to OSDO. Under reduced motion it is a plain navigation.
 */
type Target = "bathlab" | "osdo";
type Ctx = { go: (href: string, origin?: { x: number; y: number }) => void };
const GatewayCtx = createContext<Ctx | null>(null);

export const isBathLabPath = (p: string) => p === "/bathlab" || p.startsWith("/bathlab/") || p.startsWith("/bathlab#");

const COLS = 8;
const ROWS = 5;

export function GatewayProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const pending = useRef<{ target: Target; tl: gsap.core.Timeline | null } | null>(null);
  const busy = useRef(false);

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
      (document.activeElement as HTMLElement | null)?.blur?.();
      window.__lenis?.stop();
      el.dataset.target = target;
      el.classList.add("is-active");

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const o = origin ?? { x: vw / 2, y: vh / 2 };
      const cells = gsap.utils.toArray<HTMLElement>(".gw-cell", el);
      // Stagger outward from where the visitor clicked.
      const delayOf = (i: number) => {
        const cx = ((i % COLS) + 0.5) * (vw / COLS);
        const cy = (Math.floor(i / COLS) + 0.5) * (vh / ROWS);
        return Math.hypot(cx - o.x, cy - o.y) / Math.hypot(vw, vh);
      };
      const shell = document.querySelector<HTMLElement>("[data-gateway-shell]");
      const logo = el.querySelector(`.gw-logo[data-brand="${target}"]`)!;
      const glyphs = logo.querySelectorAll(".gw-glyph");
      router.prefetch(href);

      const tl = gsap.timeline();
      tl.set(el.querySelectorAll(".gw-logo"), { autoAlpha: 0 })
        .set(logo, { autoAlpha: 1 })
        .set(glyphs, { opacity: 0 })
        .set(cells, { scaleY: 0, transformOrigin: "50% 100%" })
        // deconstruction: the grid draws, the page steps back
        .fromTo(el.querySelectorAll(".gw-line"), { scale: 0 }, { scale: 1, duration: 0.45, stagger: 0.025, ease: "power3.inOut" }, 0)
        .to(shell, { scale: 0.965, opacity: 0.35, duration: 0.5, ease: "power2.inOut" }, 0.05)
        // reconstruction: cells turn into the other brand
        .to(cells, { scaleY: 1, duration: 0.42, ease: "power3.inOut", stagger: (i) => 0.3 + delayOf(i) * 0.45 }, 0)
        .fromTo(glyphs, { opacity: 0, yPercent: 40 }, { opacity: 1, yPercent: 0, duration: 0.45, stagger: 0.035, ease: "expo.out" }, 0.75)
        .add(() => {
          pending.current = { target, tl: null };
          router.push(href);
        }, 1.05);
    },
    [router]
  );

  // Arrival: once the new route has rendered, the cells turn away.
  useEffect(() => {
    const el = root.current;
    const p = pending.current;
    if (!el || !p) return;
    pending.current = null;
    window.scrollTo(0, 0);
    const shell = document.querySelector<HTMLElement>("[data-gateway-shell]");
    if (shell) gsap.set(shell, { clearProps: "transform,opacity" });
    const cells = gsap.utils.toArray<HTMLElement>(".gw-cell", el);
    gsap
      .timeline({ delay: 0.25 })
      .to(el.querySelectorAll(`.gw-logo[data-brand="${p.target}"] .gw-glyph`), { opacity: 0, yPercent: -30, duration: 0.3, stagger: 0.02, ease: "power2.in" }, 0)
      .to(cells, { scaleY: 0, transformOrigin: "50% 0%", duration: 0.5, ease: "power3.inOut", stagger: { each: 0.02, from: "random" } }, 0.15)
      .to(el.querySelectorAll(".gw-line"), { opacity: 0, duration: 0.3 }, 0.55)
      .add(() => {
        el.classList.remove("is-active");
        gsap.set(el.querySelectorAll(".gw-line"), { clearProps: "opacity" });
        busy.current = false;
        window.__lenis?.start();
        // Keyboard and screen-reader users land at the start of the new page.
        document.getElementById("main")?.focus({ preventScroll: true });
        window.dispatchEvent(new Event("gateway:arrived"));
      });
  }, [pathname]);

  return (
    <GatewayCtx.Provider value={{ go }}>
      {children}
      <div ref={root} className="gw" aria-hidden="true">
        <div className="gw-cells">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="gw-cell" />
          ))}
        </div>
        <div className="gw-lines">
          {Array.from({ length: COLS - 1 }, (_, i) => (
            <span key={`c${i}`} className="gw-line gw-line--v" style={{ left: `${((i + 1) * 100) / COLS}%` }} />
          ))}
          {Array.from({ length: ROWS - 1 }, (_, i) => (
            <span key={`r${i}`} className="gw-line gw-line--h" style={{ top: `${((i + 1) * 100) / ROWS}%` }} />
          ))}
        </div>
        <svg className="gw-logo" data-brand="bathlab" viewBox={BATHLAB_LOGO.viewBox} fill="currentColor">
          {[...BATHLAB_LOGO.word, ...BATHLAB_LOGO.by].map((g, i) => (
            <path key={i} className="gw-glyph" d={g.d} />
          ))}
        </svg>
        <svg className="gw-logo" data-brand="osdo" viewBox={OSDO_WORDMARK.viewBox} fill="currentColor">
          {OSDO_WORDMARK.letters.map((g, i) => (
            <path key={i} className="gw-glyph" d={g.d} />
          ))}
        </svg>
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
