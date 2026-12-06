"use client";

import Image from "next/image";
import { useState } from "react";
import { Corners } from "./Victorian";
import { materials } from "@/content/bathlab";

/**
 * Material Lab: choose a surface and the sample changes. Samples are
 * rendered as textures (no room drawings); a supplied mood image replaces
 * the texture when one is set.
 */
export default function MaterialLab() {
  const [k, setK] = useState(materials[0].key);
  const m = materials.find((x) => x.key === k)!;
  return (
    <section id="materials" className="bl-sec blm" aria-labelledby="blm-title">
      <div className="bl-wrap blm-grid">
        <div className="blm-copy">
          <p className="bl-kicker">Material Lab</p>
          <h2 id="blm-title" className="bl-display bl-h2">
            Pick a surface
          </h2>
          <div className="blm-list" role="radiogroup" aria-label="Material">
            {materials.map((x) => (
              <button key={x.key} type="button" role="radio" aria-checked={x.key === k} className="blm-opt" onClick={() => setK(x.key)}>
                <span className={`blm-swatch blm-tex blm-tex--${x.key}`} aria-hidden="true" />
                {x.label}
              </button>
            ))}
          </div>
        </div>
        <figure className="blm-stage vi-frame" aria-live="polite">
          <Corners />
          {m.image ? (
            <Image src={m.image.src} alt={m.image.alt} fill sizes="(min-width: 900px) 60vw, 100vw" />
          ) : (
            <span key={m.key} className={`blm-sample blm-tex blm-tex--${m.key}`} aria-hidden="true" />
          )}
          <figcaption className="blm-cap">
            <span className="vi-fig">
              <span>Specimen No. {materials.indexOf(m) + 1}.</span>
            </span>
            <strong>{m.label}</strong>
            <em>{m.line}</em>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
