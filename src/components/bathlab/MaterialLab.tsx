"use client";

import Image from "next/image";
import { useState } from "react";
import { BathroomScene } from "./Sketch";
import { materials } from "@/content/bathlab";

/**
 * Material Lab: the same bathroom in different materials. Until the matched
 * renders arrive, the sketch is washed with each material's colour and
 * surface pattern so the selector already works.
 */
export default function MaterialLab() {
  const [k, setK] = useState(materials[0].key);
  const m = materials.find((x) => x.key === k)!;
  return (
    <section className="bl-sec blm" aria-labelledby="blm-title">
      <div className="bl-wrap blm-grid">
        <div className="blm-copy">
          <p className="bl-kicker">Material Lab</p>
          <h2 id="blm-title" className="bl-display bl-h2">
            One room, many surfaces
          </h2>
          <div className="blm-list" role="radiogroup" aria-label="Material">
            {materials.map((x) => (
              <button key={x.key} type="button" role="radio" aria-checked={x.key === k} className="blm-opt" onClick={() => setK(x.key)}>
                <span className={`blm-swatch blm-tex--${x.key}`} style={{ background: x.swatch }} aria-hidden="true" />
                {x.label}
              </button>
            ))}
          </div>
        </div>
        <figure className={`blm-stage blm-tex--${m.key}`} style={{ ["--mat" as string]: m.swatch }} aria-live="polite">
          {m.image ? (
            <Image src={m.image.src} alt={m.image.alt} fill sizes="(min-width: 900px) 60vw, 100vw" />
          ) : (
            <>
              <span className="blm-wash" aria-hidden="true" />
              <BathroomScene annotate={false} title={`Sketch of the bathroom in ${m.label.toLowerCase()}`} />
            </>
          )}
          <figcaption className="bl-tag blm-cap">
            {m.label}
            {m.image ? "" : ", illustrative"}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
