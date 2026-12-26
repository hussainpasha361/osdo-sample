"use client";

import { useEffect, useRef } from "react";
import { motionOK } from "@/lib/gsap";
import { liveCanvas } from "@/lib/liveCanvas";
import { OSDO } from "@/lib/palette";
import { createWetGround } from "./wetGround";

/** The live water, loaded by AfterRain: it mirrors the two photographs standing above it. */
export default function RainScene() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const box = c.parentElement!;
    const front = box.parentElement!.querySelector<HTMLElement>(".rain-front")!;
    const photos = [...front.querySelectorAll("img")];
    const still = !motionOK();
    let gone = false;
    let stop = () => {};
    Promise.all(photos.map((p) => p.decode().catch(() => {}))).then(() => {
      if (gone) return;
      const ground = createWetGround(c);
      if (!ground) return;
      const scene = document.createElement("canvas");
      const paint = () => {
        const f = front.getBoundingClientRect();
        const k = 1536 / f.width;
        scene.width = 1536;
        scene.height = Math.round(f.height * k);
        const x = scene.getContext("2d")!;
        x.fillStyle = OSDO.oliveDeep;
        x.fillRect(0, 0, scene.width, scene.height);
        photos.forEach((p) => {
          const r = p.getBoundingClientRect();
          if (p.naturalWidth) x.drawImage(p, (r.left - f.left) * k, (r.top - f.top) * k, r.width * k, r.height * k);
        });
        ground.mirror(scene, box.clientHeight / f.height);
      };
      let at: [number, number] | null = null;
      let next = 500;
      const live = liveCanvas(c, box, {
        resize(w, h) {
          ground.resize(w, h);
          paint();
        },
        max: 1500,
        scale: 0.85,
        draw(dt, now) {
          next -= dt;
          // the last drops of the rain
          if (!still && next < 0) {
            next = 500 + Math.random() * 900;
            const x = 0.06 + Math.random() * 0.88;
            const y = 0.05 + Math.random() * 0.85;
            ground.touch(x, y, x, y, 0.5, 3.4);
          }
          ground.draw(dt, still ? 4000 : now);
          return !still;
        },
      });
      const where = (e: PointerEvent): [number, number] => {
        const r = c.getBoundingClientRect();
        return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
      };
      const move = (e: PointerEvent) => {
        const p = where(e);
        if (at && !still) ground.touch(at[0], at[1], p[0], p[1], Math.min(0.26, 0.04 + Math.hypot(p[0] - at[0], (p[1] - at[1]) * 0.4) * 5), 4.5);
        at = p;
      };
      const down = (e: PointerEvent) => {
        const p = where(e);
        if (!still) ground.touch(p[0], p[1], p[0], p[1], 0.9, 6);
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
        ground.destroy();
      };
    });
    return () => {
      gone = true;
      stop();
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}
