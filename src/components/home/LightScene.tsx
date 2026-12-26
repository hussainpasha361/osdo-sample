"use client";

import { useEffect, useRef } from "react";
import { motionOK } from "@/lib/gsap";
import { liveCanvas } from "@/lib/liveCanvas";
import { createLightRoom } from "./lightRoom";

/**
 * The room itself, loaded by Light. The sun follows the pointer across the
 * section and eases after it; before anyone moves it, it rises a little as the
 * section scrolls by.
 */
export default function LightScene() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const slider = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const c = canvas.current!;
    const input = slider.current!;
    const box = c.parentElement!;
    const room = createLightRoom(c);
    if (!room) return;
    const still = !motionOK();
    const sun = { x: -0.62, y: 0.3 };
    const to = { ...sun };
    let touched = false;
    const set = (x: number, y: number) => {
      to.x = Math.max(-1, Math.min(1, x));
      to.y = Math.max(0, Math.min(1, y));
      input.value = String(Math.round((to.x + 1) * 50));
      live.wake();
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = box.getBoundingClientRect();
      touched = true;
      set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - (e.clientY - r.top) / r.height);
    };
    const scroll = () => {
      if (touched || still) return;
      const r = box.getBoundingClientRect();
      const p = 1 - r.bottom / (window.innerHeight + r.height);
      if (p < 0 || p > 1) return;
      set(-0.95 + p * 0.9, 0.05 + p * 0.6);
    };
    const slide = () => {
      touched = true;
      const v = Number(input.value) / 50 - 1;
      set(v, 0.75 - Math.abs(v) * 0.6);
    };
    const live = liveCanvas(c, box, {
      resize: room.resize,
      draw(dt) {
        const k = still ? 1 : 1 - Math.exp(-dt / 260);
        sun.x += (to.x - sun.x) * k;
        sun.y += (to.y - sun.y) * k;
        room.draw(sun.x, sun.y);
        return Math.abs(to.x - sun.x) + Math.abs(to.y - sun.y) > 0.0015;
      },
      onSeen: scroll,
      max: 1500,
      scale: 0.8,
    });
    const area = box.closest<HTMLElement>(".light")!;
    area.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    input.addEventListener("input", slide);
    return () => {
      area.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      input.removeEventListener("input", slide);
      live.destroy();
      room.destroy();
    };
  }, []);

  return (
    <>
      <canvas ref={canvas} className="light-canvas" aria-hidden="true" />
      <label className="light-sun">
        <span className="sr-only">Move the sun from left to right</span>
        <input ref={slider} type="range" min="0" max="100" defaultValue="20" />
      </label>
    </>
  );
}
