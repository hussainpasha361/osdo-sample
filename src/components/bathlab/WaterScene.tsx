"use client";

import { useEffect, useRef } from "react";
import { motionOK } from "@/lib/gsap";
import { liveCanvas } from "@/lib/liveCanvas";
import { createPool, tiledFloor } from "./pool";

/** The live water, loaded by Water. */
export default function WaterScene() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const box = c.parentElement!;
    const still = !motionOK();
    const font = `${getComputedStyle(c).getPropertyValue("--bl-display") || "Impact"}, Impact, sans-serif`;
    let gone = false;
    let stop = () => {};
    document.fonts.load(`400 200px ${font}`, "BathLab").catch(() => {}).then(async () => {
      if (gone) return;
      const pool = await createPool(c, (w, h) => tiledFloor(w, h, "BathLab", font));
      if (!pool) return;
      if (gone) return pool.destroy();
      let at: [number, number] | null = null;
      let quiet = 0;
      const live = liveCanvas(c, box, {
        resize: pool.resize,
        max: 1500,
        scale: 0.85,
        draw(dt, now) {
          quiet += dt;
          // left alone, a drop falls now and then
          if (!still && quiet > 2600) {
            quiet = 0;
            const x = 0.2 + Math.random() * 0.6;
            const y = 0.25 + Math.random() * 0.5;
            pool.touch(x, y, x, y, 0.55, 5);
          }
          pool.draw(dt, still ? 4000 : now);
          return !still;
        },
      });
      const move = (e: PointerEvent) => {
        const r = c.getBoundingClientRect();
        const p: [number, number] = [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height];
        if (at && !still) {
          const v = Math.hypot(p[0] - at[0], (p[1] - at[1]) * (r.height / r.width));
          pool.touch(at[0], at[1], p[0], p[1], Math.min(0.32, 0.05 + v * 5), 6);
          quiet = 0;
        }
        at = p;
      };
      const down = (e: PointerEvent) => {
        if (still) return;
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = 1 - (e.clientY - r.top) / r.height;
        pool.touch(x, y, x, y, 0.9, 8);
        quiet = 0;
      };
      const leave = () => (at = null);
      box.addEventListener("pointermove", move, { passive: true });
      box.addEventListener("pointerdown", down);
      box.addEventListener("pointerleave", leave);
      stop = () => {
        box.removeEventListener("pointermove", move);
        box.removeEventListener("pointerdown", down);
        box.removeEventListener("pointerleave", leave);
        live.destroy();
        pool.destroy();
      };
    });
    return () => {
      gone = true;
      stop();
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}
