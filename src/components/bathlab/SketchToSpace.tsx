"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, motionOK, follow } from "@/lib/gsap";
import { sketchToSpace as s } from "@/content/bathlab";

/**
 * Sketch to space. The section holds still while you scroll, and a pen moves
 * across BathLab's ink drawing of the room: behind its line the sketch turns
 * into the finished render. A meter fills from "sketch" to "space". Under
 * reduced motion the room is shown half drawn, half rendered.
 */
export default function SketchToSpace() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const render = el.querySelector(".bls-render");
      const pen = el.querySelector(".bls-pen");
      const meter = el.querySelector(".bls-meter b");
      if (!motionOK()) {
        gsap.set(render, { clipPath: "inset(0% 50% 0% 0%)" });
        gsap.set(pen, { left: "50%" });
        gsap.set(meter, { scaleX: 0.5 });
        return;
      }
      gsap
        .timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${window.innerHeight * 1.6}`,
            pin: el.querySelector(".bls-pin"),
            scrub: follow(),
            invalidateOnRefresh: true,
          },
        })
        .fromTo(render, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: 1 }, 0)
        .fromTo(pen, { left: "0%" }, { left: "100%", ease: "none", duration: 1 }, 0)
        .fromTo(meter, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, 0)
        .fromTo(el.querySelector(".bls-word--sketch"), { opacity: 1 }, { opacity: 0.35, duration: 0.5 }, 0.5)
        .fromTo(el.querySelector(".bls-word--space"), { opacity: 0.35 }, { opacity: 1, duration: 0.5 }, 0.5)
        .to(pen, { opacity: 0, duration: 0.06 }, 0.96);
    },
    { scope: root }
  );

  return (
    <section ref={root} id="sketch-to-space" className="bls" aria-labelledby="bls-title">
      <div className="bls-pin">
        <div className="bl-wrap bls-grid">
          <div className="bls-copy">
            <p className="bl-hand bl-kicker">sketch to space</p>
            <h2 id="bls-title" className="bl-display bl-h2">
              The same room, sketched and rendered
            </h2>
            <p className="bls-lead">As you scroll, a pen line turns the ink sketch into the rendered room.</p>
            <div className="bls-meter" aria-hidden="true">
              <span className="bl-hand bls-word bls-word--sketch">sketch</span>
              <i>
                <b />
              </i>
              <span className="bl-hand bls-word bls-word--space">space</span>
            </div>
          </div>
          <figure className="bls-figure">
            <div className="bls-frame">
              <Image className="bls-img" src={s.sketch.src} alt={s.sketch.alt} width={s.sketch.width} height={s.sketch.height} sizes="(min-width: 900px) 46vw, 92vw" />
              <div className="bls-render">
                <Image className="bls-img" src={s.render.src} alt={s.render.alt} width={s.render.width} height={s.render.height} sizes="(min-width: 900px) 46vw, 92vw" />
              </div>
              <span className="bls-pen" aria-hidden="true">
                <svg viewBox="0 0 40 120">
                  <path d="M20 0V82" className="bls-pen-line" />
                  <path d="M20 118 L11 92 Q20 84 29 92 Z" className="bls-pen-nib" />
                  <path d="M20 118 V100" className="bls-pen-slit" />
                </svg>
              </span>
            </div>
            <figcaption className="bl-cap">Design concept</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
