"use client";

import { useEffect, useRef, useState } from "react";
import Drawn from "./Drawn";
import ProcessSketch from "./ProcessSketch";
import { processSteps } from "@/content/bathlab";

/**
 * The general journey, provisional until BathLab confirms its process.
 *
 * Laptop and desktop: one large sheet stays in view beside the steps, and the
 * drawing on it is redrawn as you reach each one: the room measured, layout
 * options, an elevation, material samples, the finished room with the shower
 * running. Phones: each step carries its own drawing, traced as it arrives.
 */
export default function Process() {
  const root = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState(-1);

  useEffect(() => {
    const el = root.current;
    if (!el || !window.matchMedia("(min-width: 900px)").matches) return;
    const steps = Array.from(el.querySelectorAll<HTMLElement>(".blp-step"));
    // the step crossing the middle of the screen is the one on the sheet
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setOn(steps.indexOf(e.target as HTMLElement))),
      { rootMargin: "-48% 0px -48% 0px" }
    );
    steps.forEach((s) => io.observe(s));
    // the first drawing starts as soon as the sheet itself is in view
    const first = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        first.disconnect();
        setOn((v) => (v < 0 ? 0 : v));
      },
      { rootMargin: "0px 0px -35% 0px" }
    );
    first.observe(el);
    // the shower on the last sheet stops running while it is off the screen
    const seen = new IntersectionObserver(([e]) => el.parentElement!.classList.toggle("is-away", !e.isIntersecting));
    seen.observe(el);
    return () => {
      seen.disconnect();
      io.disconnect();
      first.disconnect();
    };
  }, []);

  return (
    <section id="process" className="bl-sec blp" aria-labelledby="blp-title">
      <div className="bl-wrap">
        <p className="bl-hand bl-kicker">the process</p>
        <h2 id="blp-title" className="bl-display bl-h2">
          How a project runs
        </h2>
        <div className="blp-grid">
          <ol ref={root} className="blp-list">
            <span className="blp-rule" aria-hidden="true" />
            {processSteps.map((s, i) => (
              <Drawn as="li" key={s.title} className={`blp-step ${i === on ? "is-on" : ""}`}>
                <span className="bl-hand blp-num">{i + 1}</span>
                <div className="blp-text">
                  <h3 className="blp-title">{s.title}</h3>
                  <p className="blp-line">{s.line}</p>
                </div>
                <div className="blp-sketch">
                  <ProcessSketch step={i} />
                </div>
              </Drawn>
            ))}
          </ol>
          <div className="blp-stage" aria-hidden="true">
            <div className="blp-sheet">
              {processSteps.map((s, i) => (
                <div key={s.title} className={`blp-plate vi-draw ${i === on ? "is-drawn is-on" : ""}`}>
                  <ProcessSketch step={i} />
                </div>
              ))}
              <span className="bl-hand blp-sheet-no">
                {Math.max(on, 0) + 1} of {processSteps.length}
              </span>
            </div>
          </div>
        </div>
        <p className="blp-note">A general outline. Each bathroom is planned individually.</p>
      </div>
    </section>
  );
}
