"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, motionOK } from "@/lib/gsap";
import Drawn from "./Drawn";
import Note from "./Note";
import HeroNotes from "./HeroNotes";
import { bathlab, bathlabHero } from "@/content/bathlab";

/**
 * BathLab's opening: the headline in ink on sketchbook paper beside BathLab's
 * hero visual, a calm render drawn over in blue line. The visual opens from
 * a hairline, then handwritten notes write themselves onto it, each with an
 * arrow drawn to its fixture. On scroll the visual drifts and settles.
 */
export default function BathLabHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !motionOK()) return;
    gsap.set(el.querySelectorAll(".blh-line"), { yPercent: 105 });
    gsap.set(el.querySelectorAll(".blh-fade"), { opacity: 0, y: 14 });
    gsap.set(el.querySelector(".blh-visual"), { clipPath: "inset(0% 100% 0% 0%)" });
    const notes = gsap.utils.toArray<SVGGElement>("[data-note]", el);
    notes.forEach((n) => {
      const r = n.ownerSVGElement?.querySelector<SVGRectElement>(`#bln-${n.dataset.note} rect`);
      if (r) gsap.set(r, { attr: { width: 0 } });
      gsap.set(n.querySelectorAll(".bln-arrow, .bln-head"), { strokeDashoffset: 1 });
    });
    const play = () => {
      const tl = gsap.timeline();
      tl.to(el.querySelector(".blh-visual"), { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" }, 0)
        .fromTo(el.querySelector(".blh-visual img"), { scale: 1.08 }, { scale: 1, duration: 2.2, ease: "power2.out" }, 0)
        .to(el.querySelectorAll(".blh-line"), { yPercent: 0, duration: 0.9, stagger: 0.09, ease: "expo.out" }, 0.15)
        .to(el.querySelectorAll(".blh-fade"), { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.45);
      // the notes are written on, one after another, then their arrows are drawn
      notes.forEach((n, i) => {
        const r = n.ownerSVGElement?.querySelector<SVGRectElement>(`#bln-${n.dataset.note} rect`);
        const w = Number(r?.dataset.w ?? 0);
        const at = 1.3 + i * 0.55;
        if (r) tl.to(r, { attr: { width: w }, duration: 0.7, ease: "power1.inOut" }, at);
        tl.to(n.querySelector(".bln-arrow"), { strokeDashoffset: 0, duration: 0.45, ease: "power2.inOut" }, at + 0.5).to(
          n.querySelector(".bln-head"),
          { strokeDashoffset: 0, duration: 0.2, ease: "power2.out" },
          at + 0.9
        );
      });
    };
    if (document.querySelector(".gw.is-active")) {
      window.addEventListener("gateway:arrived", play, { once: true });
      return () => window.removeEventListener("gateway:arrived", play);
    }
    play();
  }, []);

  return (
    <section ref={root} id="top" className="blh" aria-labelledby="blh-title">
      <div className="bl-wrap blh-grid">
        <div className="blh-copy">
          <p className="blh-fade bl-hand blh-kicker">bathroom design &amp; renovation</p>
          <h1 id="blh-title" className="bl-display blh-title">
            {bathlab.headline.map((l) => (
              <span key={l} className="blh-mask">
                <span className="blh-line">{l}</span>
              </span>
            ))}
          </h1>
          <p className="blh-fade blh-lead">Bathroom design, renovation and creation, from the first sketch to the finished room.</p>
          <div className="blh-fade blh-actions">
            <a href="#contact" className="bl-btn">
              Start a bathroom project
            </a>
            <a href="#transformation" className="bl-btn bl-btn--line">
              See a transformation
            </a>
          </div>
        </div>
        <Drawn as="figure" className="blh-figure">
          <div className="blh-visual">
            <Image src={bathlabHero.src} alt={bathlabHero.alt} width={bathlabHero.width} height={bathlabHero.height} sizes="(min-width: 900px) 58vw, 100vw" priority />
            <HeroNotes />
          </div>
          <Note arrow="down-right" className="blh-note">
            sketch to space
          </Note>
          <figcaption className="bl-cap">Design concept</figcaption>
        </Drawn>
      </div>
    </section>
  );
}
