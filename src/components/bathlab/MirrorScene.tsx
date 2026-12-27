"use client";

import { useEffect, useRef, useState } from "react";
import { motionOK } from "@/lib/gsap";
import { liveCanvas, unpacked } from "@/lib/liveCanvas";
import { createSteam } from "./steamGlass";

type Drip = { x: number; y: number; v: number; end: number; r: number };

/** The live steam over the mirror, loaded by SteamMirror. */
export default function MirrorScene({ src, crop }: { src: string; crop: [number, number, number, number] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [clear, setClear] = useState(false);
  const cleared = useRef(false);
  const wake = useRef(() => {});

  useEffect(() => {
    const c = ref.current!;
    const box = c.parentElement!;
    const still = !motionOK();
    let stop = () => {};
    let gone = false;
    unpacked(src, window.innerWidth < 900 ? 1024 : 1800).then(async (photo) => {
      if (gone || !photo) return;
      const steam = await createSteam(c, photo, crop);
      photo.close();
      if (!steam) return;
      if (gone) return steam.destroy();
      const drips: Drip[] = [];
      let from: [number, number] | null = null;
      let run = 0;
      let since = 0;
      let settle = 0; // how long the glass still has something to do, ms
      let hint = still ? 2 : 0; // a first wipe that shows how: 0 waiting, 0–1 under way
      const path = (k: number): [number, number] => [0.2 + k * 0.6, 0.5 + Math.sin(k * Math.PI * 2.2) * 0.17];
      const stroke = (x: number, y: number) => {
        if (from) {
          steam.wipe(from[0], from[1], x, y, 0.085);
          run += Math.hypot(x - from[0], y - from[1]);
          if (!still && run > 0.16) {
            run = 0;
            if (drips.length < 14) drips.push({ x: x + (Math.random() - 0.5) * 0.03, y: y + 0.07, v: 0.02 + Math.random() * 0.06, end: y + 0.16 + Math.random() * 0.4, r: 0.007 + Math.random() * 0.006 });
          }
        }
        from = [x, y];
        settle = 40000;
      };
      if (still) for (let k = 0; k <= 1; k += 0.02) stroke(...path(k));
      const live = liveCanvas(c, box, {
        resize: steam.resize,
        max: 1500,
        scale: 1,
        draw(dt) {
          if (hint < 1) {
            hint += dt / 1700;
            const k = Math.min(1, hint);
            stroke(...path(k * k * (3 - 2 * k)));
            if (hint >= 1) from = null;
          }
          for (let i = drips.length - 1; i >= 0; i--) {
            const d = drips[i];
            const y = d.y + d.v * (dt / 1000) * (0.4 + Math.abs(Math.sin(d.y * 40 + d.x * 90)) * 1.6);
            steam.wipe(d.x, d.y, d.x + Math.sin(y * 60) * 0.0006, y, d.r, 0.6);
            d.y = y;
            if (y > d.end || y > 1) drips.splice(i, 1);
          }
          since += dt;
          if (cleared.current) {
            steam.clear(true);
          } else if (!still && since > 420) {
            steam.gather(0.02);
            since = 0;
          }
          steam.draw();
          settle -= dt;
          return settle > 0;
        },
        onSeen: () => {
          if (hint < 1) settle = 40000;
        },
      });
      wake.current = () => {
        settle = cleared.current ? 1200 : 40000;
        if (!cleared.current) for (let i = 0; i < 30; i++) steam.clear(false);
        live.wake();
      };
      const move = (e: PointerEvent) => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        if (hint < 1) hint = 2;
        stroke(x, y);
        live.wake();
      };
      const leave = () => (from = null);
      box.addEventListener("pointermove", move, { passive: true });
      box.addEventListener("pointerleave", leave);
      stop = () => {
        box.removeEventListener("pointermove", move);
        box.removeEventListener("pointerleave", leave);
        live.destroy();
        steam.destroy();
      };
    });
    return () => {
      gone = true;
      stop();
    };
  }, [src, crop]);

  return (
    <>
      <canvas ref={ref} aria-hidden="true" />
      <button
        type="button"
        className="blsm-btn"
        onClick={() => {
          cleared.current = !cleared.current;
          setClear(cleared.current);
          wake.current();
        }}
      >
        {clear ? "Steam it up" : "Clear the mirror"}
      </button>
    </>
  );
}
