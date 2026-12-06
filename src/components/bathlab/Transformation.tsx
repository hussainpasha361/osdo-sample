"use client";

import { useEffect, useRef } from "react";
import Note from "./Note";
import Drawn from "./Drawn";
import { transformation as t } from "@/content/bathlab";

/**
 * The before/after concept film: an existing bathroom, annotated, beside the
 * same room redrawn and rendered. It plays silently while in view and pauses
 * out of view; under reduced motion the poster shows the result.
 */
export default function Transformation() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = t.src;
          v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <section id="transformation" className="bl-sec blt" aria-labelledby="blt-title">
      <div className="bl-wrap blt-head">
        <div>
          <p className="bl-hand bl-kicker">before &amp; after</p>
          <h2 id="blt-title" className="bl-display bl-h2">
            From existing to reimagined
          </h2>
        </div>
        <p className="blt-note">An ordinary bathroom, read for what isn&apos;t working, then redrawn and brought to life.</p>
      </div>
      <Drawn as="figure" className="bl-wrap blt-figure">
        <div className="blt-frame">
          <video ref={ref} className="blt-video" poster={t.poster} muted loop playsInline preload="none" aria-label={t.alt} width={t.width} height={t.height} />
        </div>
        <Note arrow="down" className="blt-note-before">
          what we found
        </Note>
        <Note arrow="down" className="blt-note-after">
          what we&apos;d make
        </Note>
        <figcaption className="bl-cap">Concept film. A design concept, not a completed project.</figcaption>
      </Drawn>
    </section>
  );
}
