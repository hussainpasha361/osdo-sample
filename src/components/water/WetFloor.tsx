"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { prepare } from "@/lib/quiet";
import type { WetLook } from "./WetScene";

const Scene = dynamic(() => import("./WetScene"), { ssr: false });

/**
 * A strip of still water at the foot of a section, mirroring what stands above
 * it and answering the hand. Its code is fetched only once it is a few screens
 * away, and without it the strip is simply the section's own ground.
 */
export default function WetFloor({ className = "", children, ...look }: WetLook & { className?: string; children?: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => prepare(root.current!, () => setNear(true)), []);
  return (
    <div ref={root} className={`wet ${className}`}>
      {children}
      {near ? <Scene {...look} /> : null}
    </div>
  );
}
