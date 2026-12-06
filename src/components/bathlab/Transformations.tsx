"use client";

import Image from "next/image";
import { useState } from "react";
import { BathroomScene } from "./Sketch";
import { transformations } from "@/content/bathlab";

/**
 * A lightweight before/after comparison. Dragging the handle, or using the
 * slider with arrow keys, reveals the proposal. Every pair is a conceptual
 * example and is labelled so.
 */
export default function Transformations() {
  const t = transformations[0];
  const [v, setV] = useState(50);
  return (
    <section className="bl-sec blt" aria-labelledby="blt-title">
      <div className="bl-wrap blt-head">
        <div>
          <p className="bl-kicker">Transformations</p>
          <h2 id="blt-title" className="bl-display bl-h2">
            Before &amp; after
          </h2>
        </div>
        <p className="bl-small blt-note">{t.note} Not a completed client project.</p>
      </div>
      <div className="bl-wrap">
        <div className="blt-compare" style={{ ["--v" as string]: `${v}%` }}>
          <div className="blt-pane blt-before">
            {t.before ? (
              <Image src={t.before.src} alt={t.before.alt} fill sizes="(min-width: 900px) 80vw, 100vw" />
            ) : (
              <div className="blt-ph blt-ph--before">
                <BathroomScene annotate={false} title="" />
              </div>
            )}
            <span className="bl-tag blt-label blt-label--l">Existing</span>
          </div>
          <div className="blt-pane blt-after">
            {t.after ? (
              <Image src={t.after.src} alt={t.after.alt} fill sizes="(min-width: 900px) 80vw, 100vw" />
            ) : (
              <div className="blt-ph blt-ph--after">
                <BathroomScene annotate={false} title="" />
              </div>
            )}
            <span className="bl-tag blt-label blt-label--r">Proposed</span>
          </div>
          <span className="blt-handle" aria-hidden="true">
            <span />
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={v}
            onChange={(e) => setV(Number(e.target.value))}
            className="blt-range"
            aria-label="Compare existing and proposed: drag to reveal the proposal"
          />
        </div>
        {!t.before || !t.after ? <p className="bl-small blt-pending">Placeholder drawings shown until the concept images are supplied.</p> : null}
      </div>
    </section>
  );
}
