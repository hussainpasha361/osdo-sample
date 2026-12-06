"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP, motionOK } from "@/lib/gsap";
import { hero } from "@/content/hero";
import ConstructedWordmark, { WORDMARK_VIEW } from "@/components/brand/ConstructedWordmark";
import { MARK_MORPH } from "@/components/brand/Wordmark";
import DrawingPhoto, { type DrawingPhotoHandle } from "./DrawingPhoto";
import { Link } from "@/components/layout/PageTransition";
import { site } from "@/content/site";
import { flagshipPanels } from "@/content/flagship";
import { getProject } from "@/content/projects";

/**
 * KAALIYAS, drawn over its photograph, beside OSDO's constructed wordmark.
 * - Load: the wordmark draws itself on its construction guides; the drawing
 *   traces itself over the photograph.
 * - Pointer: the wordmark answers like a compass; a lens reveals the
 *   photograph through the drawing.
 * - Scroll: the photograph comes through, the wordmark folds into the OSDO
 *   mark and docks in the navigation, and the projects follow straight after.
 * The Drawing/Photograph toggle offers the same to keyboard, touch and
 * reduced-motion visitors.
 */

type Rect = { left: number; top: number; width: number; height: number };
const { VX, VY, VW: WORD_W, VH: WORD_H } = WORDMARK_VIEW;
const index = flagshipPanels.map((p) => ({ slug: p.slug, title: getProject(p.slug)?.title ?? p.slug }));

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const lead = useRef<DrawingPhotoHandle>(null);
  const [mode, setMode] = useState<"drawing" | "photo">("drawing");
  const d = hero.drawing;
  // The sticky stage is 100svh: unlike innerHeight it does not change as mobile
  // browser toolbars show and hide.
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

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            // Touch scrolling already has momentum: a short catch-up keeps it responsive.
            scrub: ok ? (touch ? 0.15 : 0.6) : true,
            invalidateOnRefresh: true,
            onUpdate: (s) => {
              word.classList.toggle("is-morphing", s.progress > 0.004);
              // Phones keep the drawing; the toggle shows the photograph.
              if (!phone) lead.current?.setScroll(gsap.utils.clamp(0, 1, s.progress / 0.85));
            },
          },
        });
        tl.to(el.querySelectorAll(".hero-cue"), { opacity: 0, duration: 0.1 }, 0)
          // OSDO becomes the mark: S and the first O retract, the D turns into the arch, the O settles on top.
          .to(glyphsOf(0, 1), { fillOpacity: 0, duration: 0.08 }, 0.04)
          .to(glyphsOf(0, 1), { strokeDashoffset: 1, duration: 0.14, ease: "power2.in" }, 0.06)
          .to([letter(0), letter(1)], { opacity: 0, duration: 0.06 }, 0.16)
          .to(wsvg.querySelectorAll(".fw-guide, .fw-node"), { opacity: 0, duration: 0.12 }, 0.04)
          .to(letter(2), { rotation: MARK_MORPH.d.rotation, scaleX: MARK_MORPH.d.scaleX, y: MARK_MORPH.d.y, svgOrigin: MARK_MORPH.d.origin, duration: 0.2, ease: "power3.inOut" }, 0.1)
          .to(letter(3), { x: MARK_MORPH.o.x, y: MARK_MORPH.o.y, scale: MARK_MORPH.o.scale, svgOrigin: MARK_MORPH.o.origin, duration: 0.22, ease: "power3.inOut" }, 0.12)
          // ...then docks into the navigation bar.
          .set(word, { zIndex: 120, transformOrigin: "0 0" }, 0.38)
          .to(word, { x: () => dock().x, y: () => dock().y, scale: () => dock().s, duration: 0.24, ease: "power3.inOut" }, 0.38)
          .to(word, { opacity: 0, duration: 0.04 }, 0.6)
          .fromTo(".nav-mark", { scale: 1 }, { scale: 1.3, duration: 0.04, ease: "power2.out", yoyo: true, repeat: 1 }, 0.59)
          .to(el.querySelectorAll(".hero-ident, .hero-index"), { opacity: 0, y: -24, duration: 0.25 }, 0.3)
          .to({}, { duration: 0.06 }, 0.62);

        return () => {
          lead.current?.setScroll(0);
        };
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  const toggle = (m: "drawing" | "photo") => {
    setMode(m);
    lead.current?.setToggled(m === "photo");
  };

  return (
    <section ref={root} className="hero" aria-labelledby="hero-title" data-section="Home">
      <div className="hero-stick">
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

        <nav className="hero-index" aria-label="Selected projects">
          <p className="hero-index-kicker t-note">Selected projects</p>
          <ol>
            {index.map((p, i) => (
              <li key={p.slug} className={p.slug === hero.slug ? "is-shown" : undefined}>
                <Link href={`/projects/${p.slug}`}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="hero-index-title">{p.title}</span>
                  {p.slug === hero.slug ? <span className="hero-index-here t-note">In view</span> : null}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <p className="hero-cue t-small" aria-hidden="true" data-hero-fade>
          <span />
          Scroll
        </p>

        <div ref={frame} className="hero-frame">
          <DrawingPhoto ref={lead} photo={hero.photo} drawing={d} sizes="(min-width: 900px) 80vw, 100vw" priority />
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
          <ConstructedWordmark tone="dark" drawOn="load" delay={0.25} label="OSDO" />
        </div>
      </div>
    </section>
  );
}
