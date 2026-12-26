"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, motionOK } from "@/lib/gsap";
import { hero } from "@/content/hero";
import ConstructedWordmark, { WORDMARK_VIEW } from "@/components/brand/ConstructedWordmark";
import { MARK_MORPH } from "@/components/brand/Wordmark";
import DrawingPhoto, { type DrawingPhotoHandle } from "./DrawingPhoto";
import HeroTools from "./HeroTools";
import { Link } from "@/components/layout/PageTransition";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

/**
 * KAALIYAS, drawn over its photograph, beside OSDO's wordmark.
 * - Load: the wordmark draws itself on its construction guides; the drawing
 *   traces itself over the photograph.
 * - Pointer: the wordmark answers like a compass; a lens reveals the
 *   photograph through the drawing.
 * - Scroll: KAALIYAS opens to its photograph while the wordmark folds into
 *   the OSDO mark and docks in the navigation. The frame then settles into a
 *   row of four, and the other flagship projects arrive as drawings that
 *   open in turn. Each pane leads to its project.
 * The Drawing/Photograph toggle offers the same to keyboard, touch and
 * reduced-motion visitors.
 */

type Rect = { left: number; top: number; width: number; height: number };
/** 0 before a, 1 after b, eased in between. */
const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};
const { VX, VY, VW: WORD_W, VH: WORD_H } = WORDMARK_VIEW;
const all = [hero, ...hero.panes];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const lead = useRef<DrawingPhotoHandle>(null);
  const leadPaneRef = useRef<DrawingPhotoHandle>(null);
  const panes = useRef<(DrawingPhotoHandle | null)[]>([]);
  const [mode, setMode] = useState<"drawing" | "photo">("drawing");
  const d = hero.drawing;
  // The sticky stage is 100svh: unlike innerHeight it does not change as mobile
  // browser toolbars show and hide, so every pane is measured against the same height.
  const stageH = () => root.current?.querySelector<HTMLElement>(".hero-stick")?.clientHeight || window.innerHeight;
  const metrics = () => {
    const vw = document.documentElement.clientWidth;
    return { vw, vh: stageH(), navH: vw < 900 ? 64 : 72, margin: Math.min(Math.max(20, vw * 0.034), 56) };
  };

  const startRect = useCallback((): Rect => {
    const { vw, vh, navH, margin } = metrics();
    const ar = d.width / d.height;
    if (vw < 900) {
      // Phone: a full-width frame between the name and the wordmark.
      const full = vw - margin * 2;
      const wordH = (full * WORD_H) / WORD_W;
      const top = navH + 92;
      const bottom = vh - wordH - 40 - 56;
      let height = Math.min(full / ar, bottom - top);
      const width = Math.min(full, height * ar);
      height = width / ar;
      return { left: (vw - width) / 2, top, width, height: Math.min(height, bottom - top) };
    }
    const height = vh - navH - 116;
    const width = Math.min(height * ar, vw * 0.38);
    return { left: vw - margin - width, top: navH + 60, width, height };
  }, [d.width, d.height]);

  /** Final state: four panes (a row on desktop, a 2×2 grid on phones). KAALIYAS takes the first. */
  const paneRect = useCallback((i: number): Rect => {
    const { vw, vh, navH, margin } = metrics();
    if (vw < 900) {
      const gap = 10;
      const top = navH + 14;
      const w = (vw - margin * 2 - gap) / 2;
      const h = (vh - top - 64 - gap) / 2;
      return { left: margin + (i % 2) * (w + gap), top: top + Math.floor(i / 2) * (h + gap), width: w, height: h };
    }
    const gap = Math.min(Math.max(10, vw * 0.012), 20);
    const top = navH + 22;
    const w = (vw - margin * 2 - gap * 3) / 4;
    return { left: margin + i * (w + gap), top, width: w, height: vh - top - 52 };
  }, []);

  // Place the frame before any scrolling.
  useEffect(() => {
    const place = () => {
      if (frame.current && (window.scrollY || 0) < 4) gsap.set(frame.current, startRect());
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [startRect]);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const ok = motionOK();
      const leadEl = el.querySelector(".hero-frame")!;
      const word = el.querySelector<HTMLElement>(".hero-word")!;
      const wsvg = word.querySelector("svg")!;
      const letter = (i: number) => wsvg.querySelector(`.fw-morph[data-letter="${i}"]`)!;
      const glyphsOf = (...ids: number[]) => ids.flatMap((i) => Array.from(letter(i).querySelectorAll(".fw-glyph")));

      if (ok) {
        // Wait for the loading screen on a first visit.
        const waiting = document.documentElement.classList.contains("is-loading");
        const tl = gsap.timeline({ delay: 0.1, paused: waiting });
        if (waiting) window.addEventListener("osdo:loaded", () => tl.play(), { once: true });
        tl.fromTo(el.querySelectorAll("[data-hero-fade]"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power2.out" }, 0.15)
          .fromTo(el.querySelectorAll(".hero-index li"), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.6, stagger: 0.07, ease: "power2.out" }, 0.9)
          .fromTo(leadEl.querySelectorAll('.hero-ink--paper [data-layer="lines"] [data-stroke]'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.5, ease: "power2.inOut", stagger: { amount: 0.7 } }, 0.2)
          .fromTo(leadEl.querySelectorAll('.hero-ink--paper [data-layer="soft"] [data-stroke]'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.out", stagger: { amount: 0.9 } }, 0.8)
          .fromTo(leadEl.querySelectorAll(".hero-note"), { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.12 }, 1.5)
          .add(() => leadEl.querySelector(".hero-ink--paper")?.classList.remove("draw--pending"));
      } else {
        el.querySelectorAll(".hero-ink--paper").forEach((n) => n.classList.remove("draw--pending"));
      }

      const mm = gsap.matchMedia();
      mm.add({ phone: "(max-width: 899px)", desk: "(min-width: 900px)" }, (ctx) => {
        const f = frame.current!;
        const phone = !!ctx.conditions?.phone;
        const touch = window.matchMedia("(pointer: coarse)").matches;
        // Where the finished mark docks: the logo mark in the navigation bar.
        const dock = () => {
          const mark = document.querySelector(".nav-mark")?.getBoundingClientRect();
          const k = word.offsetWidth / WORD_W;
          const { bbox } = MARK_MORPH;
          if (!mark) return { x: 0, y: 0, s: 1 };
          const s = mark.height / (bbox.h * k);
          return { x: mark.left - word.offsetLeft - (bbox.x - VX) * k * s, y: mark.top - word.offsetTop - (bbox.y - VY) * k * s, s };
        };
        const paneEls = gsap.utils.toArray<HTMLElement>(".hero-pane:not(.hero-pane--lead)", el);
        // Phones: KAALIYAS gets its own pane in the grid instead of the frame
        // being resized on every scroll step (layout work that stutters on phones).
        const leadPane = el.querySelector<HTMLElement>(".hero-pane--lead");
        // Phones skip the per-stroke drawing on the three panes: they arrive as finished drawings.
        if (phone) {
          paneEls.forEach((p) => {
            p.querySelector(".hero-ink--paper")?.classList.remove("draw--pending");
            gsap.set(p.querySelectorAll(".hero-ink--paper [data-stroke]"), { strokeDashoffset: 0 });
          });
        }
        const placePanes = () =>
          gsap.set(paneEls, {
            left: (i: number) => paneRect(i + 1).left,
            top: (i: number) => paneRect(i + 1).top,
            width: (i: number) => paneRect(i + 1).width,
            height: (i: number) => paneRect(i + 1).height,
          });
        placePanes();
        if (phone && leadPane) {
          const r = paneRect(0);
          gsap.set(leadPane, { left: r.left, top: r.top, width: r.width, height: r.height });
          leadPane.querySelector(".hero-ink--paper")?.classList.remove("draw--pending");
          gsap.set(leadPane.querySelectorAll(".hero-ink--paper [data-stroke]"), { strokeDashoffset: 0 });
        }

        // Stages (share of the hero's scroll):
        //   0.00-0.22  OSDO folds into the mark; KAALIYAS opens to its photograph
        //   0.22-0.36  the mark travels into the navigation and lands there
        //   0.30-0.48  KAALIYAS settles into the first of four panes
        //   0.42-0.62  the other three projects rise in, already drawn
        //   0.58-0.86  each opens to its photograph in turn; then a short hold
        const navMark = document.querySelector<SVGElement>(".nav-mark");
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            // A softer catch-up on desktop keeps every stage smooth; touch already has momentum.
            scrub: ok ? (touch ? 0.25 : 0.9) : true,
            invalidateOnRefresh: true,
            onUpdate: (s) => {
              const p = s.progress;
              word.classList.toggle("is-morphing", p > 0.004);
              el.classList.toggle("is-grid", p > 0.44);
              // Each drawing turns into its photograph in turn (on phones the
              // photograph fades in; on desktop it rises like a blind).
              lead.current?.setScroll(smooth(0.02, 0.24, p));
              if (phone) {
                leadPaneRef.current?.setScroll(1); // KAALIYAS is already a photograph by now
                panes.current.forEach((h, i) => h?.setScroll(smooth(0.5 + i * 0.1, 0.62 + i * 0.1, p)));
                return;
              }
              panes.current.forEach((h, i) => h?.setScroll(smooth(0.6 + i * 0.07, 0.72 + i * 0.07, p)));
            },
          },
        });
        tl.to(el.querySelectorAll(".hero-cue"), { opacity: 0, duration: 0.05 }, 0)
          .to(el.querySelectorAll(".hero-tools, .hero-sheet"), { opacity: 0, duration: 0.1 }, 0.02)
          // OSDO becomes the mark: the guides fade, S and the first O slip away,
          // the D turns onto its back and the last O settles on it.
          .to(wsvg.querySelectorAll(".fw-guide, .fw-node"), { opacity: 0, duration: 0.08 }, 0.02)
          .to(letter(0), { yPercent: 18, opacity: 0, duration: 0.1, ease: "power2.in" }, 0.03)
          .to(letter(1), { yPercent: 18, opacity: 0, duration: 0.1, ease: "power2.in" }, 0.05)
          .to(letter(2), { rotation: MARK_MORPH.d.rotation, scaleX: MARK_MORPH.d.scaleX, y: MARK_MORPH.d.y, svgOrigin: MARK_MORPH.d.origin, duration: 0.13, ease: "power3.inOut" }, 0.08)
          .to(letter(3), { x: MARK_MORPH.o.x, y: MARK_MORPH.o.y, scale: MARK_MORPH.o.scale, svgOrigin: MARK_MORPH.o.origin, duration: 0.14, ease: "power3.inOut" }, 0.09)
          .to(el.querySelectorAll(".hero-ident, .hero-index, .hero-fig"), { opacity: 0, y: -20, duration: 0.12 }, 0.12)
          // ...travels into the navigation, where the logo takes over as it lands.
          .set(word, { zIndex: 120, transformOrigin: "0 0" }, 0.22)
          .to(word, { x: () => dock().x, y: () => dock().y, scale: () => dock().s, duration: 0.13, ease: "power3.inOut" }, 0.22);
        if (navMark) {
          gsap.set(navMark, { transformOrigin: "50% 50%" });
          tl.fromTo(navMark, { opacity: 0 }, { opacity: 1, duration: 0.02, ease: "none", immediateRender: false }, 0.34).fromTo(
            navMark,
            { scale: 1 },
            { scale: 1.25, duration: 0.025, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false },
            0.35
          );
        }
        tl.to(word, { opacity: 0, duration: 0.02, ease: "none" }, 0.35);
        // KAALIYAS settles into the first of four panes on a charcoal ground...
        if (phone) {
          tl.to(f, { autoAlpha: 0, scale: 0.96, duration: 0.06, ease: "power2.in" }, 0.28);
        } else {
          tl.to(f, { left: () => paneRect(0).left, top: () => paneRect(0).top, width: () => paneRect(0).width, height: () => paneRect(0).height, duration: 0.18 }, 0.3);
        }
        tl.fromTo(el.querySelector(".hero-steel"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, 0.34)
          .to(el.querySelector(".hero-toggle-wrap"), { bottom: 9, duration: 0.12 }, 0.36)
          .fromTo(el.querySelector(".hero-panes-cap"), { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0.6)
          .to({}, { duration: 0.1 }, 0.9);
        // ...and the other three rise in, already drawn (never as blank boxes).
        paneEls.forEach((p) => {
          p.querySelector(".hero-ink--paper")?.classList.remove("draw--pending");
          gsap.set(p.querySelectorAll(".hero-ink--paper [data-stroke]"), { strokeDashoffset: 0 });
        });
        const arriving = phone ? [leadPane, ...paneEls] : paneEls;
        tl.fromTo(arriving, { yPercent: 12, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.14, stagger: 0.05, ease: "power3.out", immediateRender: true }, phone ? 0.38 : 0.42);

        // Ivory navigation over the charcoal ground.
        const nav = document.querySelector<HTMLElement>(".nav");
        const st = ScrollTrigger.create({
          trigger: el,
          start: () => `top+=${(el.offsetHeight - window.innerHeight) * 0.33} top`,
          end: "bottom top+=36",
          invalidateOnRefresh: true,
          onToggle: (s) => {
            if (!nav) return;
            if (s.isActive) nav.dataset.tone = "ivory";
            else if (nav.dataset.tone === "ivory") delete nav.dataset.tone;
          },
        });

        // Re-place the panes whenever ScrollTrigger re-measures, so they always
        // share the exact sizes the lead frame tweens to.
        window.addEventListener("resize", placePanes);
        ScrollTrigger.addEventListener("refresh", placePanes);
        return () => {
          st.kill();
          window.removeEventListener("resize", placePanes);
          ScrollTrigger.removeEventListener("refresh", placePanes);
          lead.current?.setScroll(0);
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [paneRect] }
  );

  const toggle = (m: "drawing" | "photo") => {
    setMode(m);
    lead.current?.setToggled(m === "photo");
    leadPaneRef.current?.setToggled(m === "photo");
    panes.current.forEach((h) => h?.setToggled(m === "photo"));
  };

  // Each pane opens its project. The images carry no labels; the name is for
  // screen readers and the cursor says "View project".
  const label = (p: (typeof all)[number]) => (
    <Link href={`/projects/${p.slug}`} className="hero-pane-link" aria-label={`${p.title}${p.note ? ` (${p.note})` : ""}`} data-cursor="View project" />
  );
  // Once the four panes are laid out, each names its project, numbered as in the index.
  const name = (p: (typeof all)[number], i: number) => (
    <span className="hero-pane-name t-note" aria-hidden="true">
      <span className="num">{String(i + 1).padStart(2, "0")}</span>
      {p.title}
    </span>
  );
  // One URL for the KAALIYAS photograph wherever it appears, so it downloads once.
  const leadSizes = "(min-width: 900px) 44vw, 100vw";

  return (
    <section ref={root} className="hero" aria-labelledby="hero-title" data-section="Home">
      <div className="hero-stick">
        <div className="hero-sheet" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <HeroTools />

        <div className="hero-ident">
          <h1 id="hero-title" className="t-m">
            {site.nameLines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h1>
          <p className="t-small mt-2 hero-ident-sub">{site.descriptor}</p>
        </div>

        <p className="hero-cue t-small" aria-hidden="true" data-hero-fade>
          <span />
          Scroll to open the drawings
        </p>

        <nav className="hero-index" aria-label="Selected projects">
          <p className="hero-index-kicker t-note">
            Selected projects <span className="hero-index-count">({String(projects.length).padStart(2, "0")} in the catalogue)</span>
          </p>
          <ol>
            {all.map((p, i) => (
              <li key={p.slug} className={i === 0 ? "is-shown" : undefined}>
                <Link href={`/projects/${p.slug}`}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="hero-index-title">{p.title}</span>
                  {i === 0 ? <span className="hero-index-here t-note">In view</span> : null}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <div className="hero-steel" aria-hidden="true" />
        <div className="hero-pane hero-pane--lead" data-carry style={{ position: "absolute" }}>
          <DrawingPhoto ref={leadPaneRef} photo={hero.photo} drawing={d} sizes={leadSizes} />
          {label(hero)}
          {name(hero, 0)}
        </div>
        {hero.panes.map((pane, i) => (
          <div key={pane.slug} className="hero-pane" data-carry style={{ position: "absolute" }}>
            <DrawingPhoto
              ref={(h) => {
                panes.current[i] = h;
              }}
              photo={pane.photo}
              drawing={pane.drawing}
              sizes="(min-width: 900px) 25vw, 50vw"
            />
            {label(pane)}
            {name(pane, i + 1)}
          </div>
        ))}
        <p className="hero-panes-cap t-note" aria-hidden="true">
          Selected projects, drawn and photographed
        </p>

        <div ref={frame} className="hero-frame" data-carry>
          <DrawingPhoto ref={lead} photo={hero.photo} drawing={d} sizes={leadSizes} priority />
          {label(hero)}
          {name(hero, 0)}
        </div>
        <p className="hero-fig t-note" data-hero-fade>
          <span>Fig. 01</span> {hero.caption}
        </p>
        <div className="hero-toggle-wrap" data-hero-fade>
          <div className="hero-toggle" role="group" aria-label="Hero view">
            <button type="button" aria-pressed={mode === "drawing"} onClick={() => toggle("drawing")}>
              Drawing
            </button>
            <button type="button" aria-pressed={mode === "photo"} onClick={() => toggle("photo")}>
              Photograph
            </button>
          </div>
        </div>

        <div className="hero-word">
          <ConstructedWordmark tone="dark" drawOn="load" delay={0.25} label="OSDO" extend={560} />
        </div>
      </div>
    </section>
  );
}
