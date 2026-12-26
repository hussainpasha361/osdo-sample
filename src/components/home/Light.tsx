"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { RevealText } from "@/components/motion/Reveal";
import { onEnter } from "@/lib/onEnter";

const Scene = dynamic(() => import("./LightScene"), { ssr: false });

/**
 * Move the sun: a room with OSDO's own mark cut through its wall, and the
 * daylight that comes through it. The pointer moves the sun, and the mark's
 * light travels over the floor. Laptop and desktop; its code is fetched only
 * as the section comes near.
 */
export default function Light() {
  const root = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(min-width: 900px)").matches) return;
    return onEnter(root.current!, 120, () => setNear(true));
  }, []);
  return (
    <section ref={root} className="light" aria-labelledby="light-title" data-nav-tone="ivory" data-section="Light">
      <div className="light-stage">{near ? <Scene /> : null}</div>
      <div className="light-copy">
        <RevealText as="h2" id="light-title" className="t-xxl" text={["Move", "the sun"]} />
        <p className="t-m">Daylight through OSDO&apos;s own mark.</p>
      </div>
    </section>
  );
}
