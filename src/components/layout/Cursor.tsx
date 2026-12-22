"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * A small label that follows the pointer over elements with [data-cursor],
 * naming what a click will do ("View project", "Play film"). The system
 * cursor stays visible. Fine pointers only.
 *
 * It appears where the pointer is (never flying in from the corner), goes when
 * the pointer leaves the window, and re-reads what is underneath while the page
 * scrolls. The loop runs only while the label is showing.
 */
export default function Cursor() {
  const el = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");
    let x = 0,
      y = 0,
      cx = 0,
      cy = 0,
      raf = 0,
      scrollRaf = 0,
      on = false,
      inside = false;
    const place = () => {
      if (el.current) el.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    };
    const loop = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      place();
      raf = requestAnimationFrame(loop);
    };
    const show = (target: Element | null) => {
      const label = target?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
      if (label && tag.current && tag.current.textContent !== label) tag.current.textContent = label;
      if (!!label === on) return;
      on = !!label;
      el.current?.classList.toggle("is-on", on);
      cancelAnimationFrame(raf);
      if (on) {
        cx = x;
        cy = y;
        place();
        raf = requestAnimationFrame(loop);
      }
    };
    const move = (e: PointerEvent) => {
      inside = true;
      x = e.clientX;
      y = e.clientY;
      show(e.target as Element | null);
    };
    const leave = () => {
      inside = false;
      show(null);
    };
    const scroll = () => {
      if (!inside) return;
      cancelAnimationFrame(scrollRaf);
      scrollRaf = requestAnimationFrame(() => inside && show(document.elementFromPoint(x, y)));
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("blur", leave);
    root.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("blur", leave);
      root.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(scrollRaf);
      root.classList.remove("has-cursor");
    };
  }, []);

  useEffect(() => {
    el.current?.classList.remove("is-on");
  }, [pathname]);

  return (
    <div ref={el} className="cursor" aria-hidden="true">
      <span ref={tag} className="cursor-tag" />
    </div>
  );
}
