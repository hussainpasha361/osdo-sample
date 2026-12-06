"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { OSDO_WORDMARK } from "@/components/brand/logos";
import { MARK_MORPH } from "@/components/brand/Wordmark";

/**
 * First-visit loading screen, about two and a half seconds.
 * The official wordmark rises letter by letter, then folds into the OSDO
 * mark: S and the first O step aside, the D turns onto its back and the last
 * O settles on it. Lettering stays off-white only.
 * The sheet then lifts and the hero begins (window event "osdo:loaded").
 * Shown once per session, skippable with a tap or key, never under reduced
 * motion (the boot script decides via html.is-loading).
 */
const { viewBox, letters } = OSDO_WORDMARK;
const [vx, vy, vw, vh] = viewBox.split(" ").map(Number);
const VIEW_CX = vx + vw / 2;
const VIEW_CY = vy + vh / 2;
const { bbox } = MARK_MORPH;
const SHIFT = { x: VIEW_CX - (bbox.x + bbox.w / 2), y: VIEW_CY - (bbox.y + bbox.h / 2) };

export default function Loader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (!el || !html.classList.contains("is-loading")) return;
    window.__lenis?.stop();

    const letter = (i: number) => el.querySelector<SVGGElement>(`.ld-letter[data-letter="${i}"]`)!;
    const q = <T extends Element>(s: string) => el.querySelector<T>(s)!;

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      try {
        sessionStorage.setItem("osdo-intro", "1");
      } catch {}
      html.classList.remove("is-loading");
      el.style.display = "none";
      window.__lenis?.start();
    };

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    // the wordmark rises into place
    tl.fromTo(
      el.querySelectorAll(".ld-letter"),
      { yPercent: 0, y: 70, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, ease: "expo.out" },
      0.1
    )
      // S and the first O step aside
      .to(letter(0), { x: -90, opacity: 0, duration: 0.45, ease: "power2.in" }, 0.95)
      .to(letter(1), { y: 60, opacity: 0, duration: 0.4, ease: "power2.in" }, 0.98)
      // the D turns onto its back, the last O settles on it, the mark centres
      .to(letter(2), { rotation: MARK_MORPH.d.rotation, scaleX: MARK_MORPH.d.scaleX, y: MARK_MORPH.d.y, svgOrigin: MARK_MORPH.d.origin, duration: 0.6, ease: "power3.inOut" }, 1.15)
      .to(letter(3), { x: MARK_MORPH.o.x, y: MARK_MORPH.o.y, scale: MARK_MORPH.o.scale, svgOrigin: MARK_MORPH.o.origin, duration: 0.65, ease: "power3.inOut" }, 1.2)
      .to(q(".ld-stage"), { x: SHIFT.x, y: SHIFT.y, duration: 0.7, ease: "power3.inOut" }, 1.15)
      .fromTo(el.querySelectorAll(".ld-caption"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.06 }, 1.65)
      // exit: the sheet lifts
      .addLabel("exit", 2.25)
      .to(q(".ld-inner"), { opacity: 0, y: -16, duration: 0.35, ease: "power2.in" }, "exit")
      .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.8, ease: "expo.inOut" }, "exit+=0.1")
      .add(() => window.dispatchEvent(new Event("osdo:loaded")), "exit+=0.35")
      .add(finish);

    const skip = () => {
      if (tl.time() < tl.labels.exit) tl.seek("exit");
    };
    el.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    // Never trap the visitor, whatever happens.
    const safety = window.setTimeout(() => {
      window.dispatchEvent(new Event("osdo:loaded"));
      finish();
    }, 6000);

    return () => {
      el.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      window.clearTimeout(safety);
      tl.kill();
    };
  }, []);

  return (
    <div ref={root} className="loader" aria-hidden="true">
      <div className="ld-inner">
        <svg className="ld-svg" viewBox={viewBox} fill="currentColor" overflow="visible">
          <g className="ld-stage">
            {letters.map((l, i) => (
              <g key={i} className="ld-letter" data-letter={i}>
                <path d={l.d} />
              </g>
            ))}
          </g>
        </svg>
        <p className="ld-caption ld-name">Ovais &amp; Shahzad Design Office</p>
      </div>
      <span className="ld-caption ld-meta t-note">Architecture &amp; Interior Design</span>
      <span className="ld-skip t-note">Tap to skip</span>
    </div>
  );
}
