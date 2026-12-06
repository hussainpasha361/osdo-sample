"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP, motionOK } from "@/lib/gsap";
import { hero } from "@/content/hero";
import Wordmark, { MARK_MORPH } from "@/components/brand/Wordmark";
import { OSDO_WORDMARK } from "@/components/brand/logos";
import DrawingPhoto, { type DrawingPhotoHandle } from "./DrawingPhoto";
import { site } from "@/content/site";

/**
 * A line drawing registered to a photograph of the OSDO office.
 * - Load: the drawing traces itself; the wordmark rises.
 * - Pointer: a lens reveals the photograph through the drawing.
 * - Scroll: the wordmark folds into the OSDO mark and docks in the
 *   navigation; the frame opens wide and the photograph comes through.
 *   The projects follow straight after.
 * The Drawing/Photograph toggle offers the same to keyboard, touch and
 * reduced-motion visitors.
 */

type Rect = { left: number; top: number; width: number; height: number };
const [VX, VY, VW] = OSDO_WORDMARK.viewBox.split(" ").map(Number);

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
      const wordH = (full * 252) / VW;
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

  /** Where the frame ends: opened wide, centred, never wider than the photograph itself. */
  const endRect = useCallback((): Rect => {
    const { vw, vh, navH, margin } = metrics();
    const top = navH + (vw < 900 ? 14 : 22);
    const width = Math.min(vw - margin * 2, d.width);
    return { left: (vw - width) / 2, top, width, height: vh - top - 64 };
  }, [d.width]);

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
      const letter = (i: number) => word.querySelector(`.hw-letter[data-letter="${i}"]`)!;

      if (ok) {
        // Wait for the loading screen on a first visit.
        const waiting = document.documentElement.classList.contains("is-loading");
        const tl = gsap.timeline({ delay: 0.1, paused: waiting });
        if (waiting) window.addEventListener("osdo:loaded", () => tl.play(), { once: true });
        tl.fromTo(el.querySelectorAll("[data-hero-fade]"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power2.out" }, 0.15)
          .fromTo(word.querySelectorAll(".hw-letter"), { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.06, ease: "expo.out" }, 0.1)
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
          const k = word.offsetWidth / VW;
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
              if (!phone) lead.current?.setScroll(gsap.utils.clamp(0, 1, s.progress / 0.6));
            },
          },
        });
        const { d: dm, o: om } = MARK_MORPH;
        tl
          // OSDO becomes the mark: S and the first O step aside, the D turns onto its back, the O settles on it.
          .to(letter(0), { x: -60, opacity: 0, duration: 0.08, ease: "power2.in" }, 0.02)
          .to(letter(1), { y: 50, opacity: 0, duration: 0.08, ease: "power2.in" }, 0.03)
          .to(letter(2), { rotation: dm.rotation, scaleX: dm.scaleX, y: dm.y, svgOrigin: dm.origin, duration: 0.12, ease: "power3.inOut" }, 0.06)
          .to(letter(3), { x: om.x, y: om.y, scale: om.scale, svgOrigin: om.origin, duration: 0.13, ease: "power3.inOut" }, 0.07)
          // ...then docks into the navigation bar.
          .set(word, { zIndex: 120, transformOrigin: "0 0" }, 0.2)
          .to(word, { x: () => dock().x, y: () => dock().y, scale: () => dock().s, duration: 0.14, ease: "power3.inOut" }, 0.2)
          .to(word, { opacity: 0, duration: 0.02 }, 0.34)
          .fromTo(".nav-mark", { scale: 1 }, { scale: 1.25, duration: 0.02, ease: "power2.out", yoyo: true, repeat: 1 }, 0.335)
          // The frame opens wide.
          .to(el.querySelectorAll(".hero-ident, .hero-cue"), { opacity: 0, y: -20, duration: 0.14 }, 0.12)
          .to(f, { left: () => endRect().left, top: () => endRect().top, width: () => endRect().width, height: () => endRect().height, ease: "power2.inOut", duration: 0.55 }, 0.2)
          .to({}, { duration: 0.1 }, 0.9);

        return () => {
          lead.current?.setScroll(0);
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [endRect] }
  );

  const toggle = (m: "drawing" | "photo") => {
    setMode(m);
    lead.current?.setToggled(m === "photo");
  };

  return (
    <section ref={root} className="hero" aria-labelledby="hero-title" data-section="Home">
      <div className="hero-stick">
        <div className="hero-ident" data-hero-fade>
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
          Scroll
        </p>

        <div ref={frame} className="hero-frame">
          <DrawingPhoto ref={lead} photo={hero.photo} drawing={d} sizes="(min-width: 900px) 80vw, 100vw" priority />
        </div>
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
          <Wordmark label={null} letterClass="hw-letter" />
        </div>
      </div>
    </section>
  );
}
