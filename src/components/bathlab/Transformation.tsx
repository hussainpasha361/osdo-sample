"use client";

import { useEffect, useRef, useState } from "react";
import Note from "./Note";
import Drawn from "./Drawn";
import { transformation as t } from "@/content/bathlab";

/**
 * The before/after concept film: an existing bathroom, annotated, beside the
 * same room redrawn and rendered. Plays silently while in view (never under
 * reduced motion, where the poster shows the result); a button pauses it.
 */
export default function Transformation() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !paused) {
          if (!v.src) v.src = t.src;
          v.play().then(() => setPlaying(true)).catch(() => {});
        } else if (!e.isIntersecting && !v.paused) {
          v.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [paused]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      if (!v.src) v.src = t.src;
      setPaused(false);
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      setPaused(true);
      v.pause();
      setPlaying(false);
    }
  };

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
          <button type="button" className="blt-toggle" onClick={toggle} aria-label={playing ? "Pause the film" : "Play the film"}>
            {playing ? (
              <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                <path d="M6 4h3v12H6zM11 4h3v12h-3z" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                <path d="M6 3.5v13l10.5-6.5z" fill="currentColor" />
              </svg>
            )}
          </button>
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
