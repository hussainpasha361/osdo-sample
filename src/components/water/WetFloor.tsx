"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { liteMotion } from "@/lib/gsap";
import { prepare } from "@/lib/quiet";
import type { WetLook } from "./WetScene";

const Scene = dynamic(() => import("./WetScene"), { ssr: false });

/**
 * A strip of still water at the foot of a section, mirroring what stands above
 * it and answering the hand. Its code is fetched only once it is a few screens
 * away, and without it the strip is simply the section's own ground. `early` sets
 * how far away (percent of a screen) that may begin. Where several stand in a
 * row, `many` lets a phone keep only those around the screen: some allow no more
 * than eight live canvases on a page.
 */
export default function WetFloor({ className = "", early, many = false, children, ...look }: WetLook & { className?: string; early?: number; many?: boolean; children?: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = root.current!;
    const few = many && liteMotion();
    if (!near) return prepare(el, () => setNear(true), few ? 40 : 60, few ? 110 : early, few);
    if (!few) return;
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && setNear(false), { rootMargin: "130% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [near, early, many]);
  return (
    <div ref={root} className={`wet ${className}`}>
      {children}
      {near ? <Scene {...look} /> : null}
    </div>
  );
}
