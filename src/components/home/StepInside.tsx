"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const Scene = dynamic(() => import("./StepInsideScene"), { ssr: false });

const QUERY = "(min-width: 900px) and (prefers-reduced-motion: no-preference)";
const watch = (cb: () => void) => {
  const m = window.matchMedia(QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/**
 * Step inside: the walk through OSDO's own arch into the office. Laptop and
 * desktop only, and only where motion is allowed. Elsewhere CSS leaves this
 * strip out and neither the scene's code nor its photograph is fetched. The
 * strip's height is set in CSS, so nothing moves when the scene arrives.
 */
export default function StepInside() {
  const show = useSyncExternalStore(
    watch,
    () => window.matchMedia(QUERY).matches,
    () => false
  );
  return (
    <div className="si" aria-hidden="true" data-section="Office" data-nav-tone="ivory">
      {show && <Scene />}
    </div>
  );
}
