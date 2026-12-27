"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { prepare } from "@/lib/quiet";

const Scene = dynamic(() => import("./WaterScene"), { ssr: false });

/**
 * Then fill it: straight after the wall you tile yourself, a tiled floor under
 * clear water that answers the hand. Without the live water the strip shows
 * still tiles.
 */
export default function Water() {
  const root = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => prepare(root.current!, () => setNear(true)), []);
  return (
    <section ref={root} className="blwt" aria-labelledby="blwt-title">
      <div className="bl-wrap blwt-head">
        <h2 id="blwt-title" className="bl-display bl-h2">
          Then fill it
        </h2>
        <p className="bl-hand blwt-note">go on, put a hand in</p>
      </div>
      <div className="blwt-pool">{near ? <Scene /> : null}</div>
    </section>
  );
}
