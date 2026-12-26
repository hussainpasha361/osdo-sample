"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Note from "./Note";
import { mirror } from "@/content/bathlab";
import { onEnter } from "@/lib/onEnter";

const Scene = dynamic(() => import("./MirrorScene"), { ssr: false });

/**
 * Wipe the mirror: a steamed-up bathroom mirror with one of BathLab's design
 * concepts in it. Laptop and desktop; without the live steam the concept is
 * simply shown.
 */
export default function SteamMirror() {
  const root = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(min-width: 900px)").matches) return;
    return onEnter(root.current!, 180, () => setNear(true));
  }, []);
  const [x, y, w, h] = mirror.crop;
  return (
    <section ref={root} className="blsm" aria-labelledby="blsm-title">
      <div className="bl-wrap blsm-in">
        <div className="blsm-head">
          <p className="bl-hand bl-kicker">after a hot shower</p>
          <h2 id="blsm-title" className="bl-display bl-h2">
            Wipe the mirror
          </h2>
        </div>
        <figure className="blsm-fig">
          <div className="blsm-glass">
            <Image
              src={mirror.image.src}
              alt={mirror.image.alt}
              width={mirror.image.width}
              height={mirror.image.height}
              sizes="90vw"
              style={{ width: `${100 / w}%`, height: `${100 / h}%`, left: `${(-x / w) * 100}%`, top: `${(-y / h) * 100}%` }}
            />
            {near ? <Scene src={mirror.image.src} crop={mirror.crop} /> : null}
          </div>
          <Note arrow="down-left" className="blsm-note">
            use your hand
          </Note>
          <figcaption className="bl-cap">Design concept, not a completed project.</figcaption>
        </figure>
      </div>
    </section>
  );
}
