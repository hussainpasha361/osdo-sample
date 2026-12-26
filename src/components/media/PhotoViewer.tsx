"use client";

import Image, { getImageProps } from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motionOK } from "@/lib/gsap";

type Shot = { src: string; w: number; h: number; caption: string; small: string; el: HTMLElement };

/**
 * One photograph at a time, as large as the screen allows. Every [data-zoom]
 * button on the page belongs to the set, in page order. The photograph grows
 * out of its place on the page; closing returns you to whichever one you were
 * looking at. A native dialog, so focus, Escape and screen readers behave.
 */
export default function PhotoViewer({ tone = "osdo" }: { tone?: "osdo" | "bathlab" }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const press = useRef<{ x: number; y: number } | null>(null);
  const [shots, setShots] = useState<Shot[]>([]);
  const [at, setAt] = useState(-1);
  const open = at >= 0;
  const shot = shots[at];

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const hit = (e.target as Element | null)?.closest<HTMLElement>("[data-zoom]");
      if (!hit) return;
      const all = [...document.querySelectorAll<HTMLElement>("[data-zoom]")];
      setShots(
        all.map((el) => ({
          src: el.dataset.zoom!,
          w: Number(el.dataset.w),
          h: Number(el.dataset.h),
          caption: el.dataset.caption ?? "",
          small: el.parentElement?.querySelector("img")?.currentSrc ?? "",
          el,
        }))
      );
      setAt(all.indexOf(hit));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Opening: the photograph comes forward from where it hangs on the page.
  useLayoutEffect(() => {
    const d = dlg.current;
    if (!open || !d || d.open) return;
    d.showModal();
    window.__lenis?.stop();
    const pic = frame.current;
    const from = shot?.el.getBoundingClientRect();
    if (!pic || !from || !motionOK()) return;
    const to = pic.getBoundingClientRect();
    const k = from.width / to.width;
    const x = from.left + from.width / 2 - (to.left + to.width / 2);
    const y = from.top + from.height / 2 - (to.top + to.height / 2);
    pic.animate([{ transform: `translate(${x}px, ${y}px) scale(${k})` }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
  }, [open, shot]);

  useEffect(() => () => window.__lenis?.start(), []);

  const step = useCallback((by: number) => setAt((i) => (i < 0 ? i : (i + by + shots.length) % shots.length)), [shots.length]);

  // the next photograph is fetched while this one is being looked at
  useEffect(() => {
    if (!open || shots.length < 2) return;
    const n = shots[(at + 1) % shots.length];
    const { props } = getImageProps({ src: n.src, alt: "", width: n.w, height: n.h, sizes: "100vw" });
    const img = new window.Image();
    img.sizes = props.sizes ?? "";
    img.srcset = props.srcSet ?? "";
  }, [open, at, shots]);

  const closed = () => {
    window.__lenis?.start();
    const el = shot?.el;
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.bottom < 80 || r.top > window.innerHeight - 80) {
        const y = window.scrollY + r.top - (window.innerHeight - r.height) / 2;
        if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
        else window.scrollTo(0, y);
      }
      el.focus({ preventScroll: true });
    }
    setAt(-1);
  };

  return (
    <dialog
      ref={dlg}
      className="pv"
      data-tone={tone}
      aria-label="Photographs"
      onClose={closed}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        else if (e.key === "ArrowLeft") step(-1);
      }}
      onPointerDown={(e) => (press.current = { x: e.clientX, y: e.clientY })}
      onPointerUp={(e) => {
        const p = press.current;
        press.current = null;
        if (!p || (e.target as Element).closest("button")) return;
        const dx = e.clientX - p.x;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - p.y)) step(dx < 0 ? 1 : -1);
        else if (Math.abs(dx) < 8 && !(e.target as Element).closest(".pv-pic")) dlg.current?.close();
      }}
    >
      {shot ? (
        <>
          <div className="pv-stage">
            <div ref={frame} className="pv-pic" style={{ ["--ar" as string]: shot.w / shot.h, ["--w" as string]: `${Math.round(shot.w * 1.5)}px`, backgroundImage: shot.small ? `url("${shot.small}")` : undefined }}>
              <Image key={shot.src} src={shot.src} alt={shot.caption} width={shot.w} height={shot.h} sizes="100vw" loading="eager" draggable={false} />
            </div>
          </div>
          <div className="pv-bar">
            <p className="pv-note" aria-live="polite">
              <span className="pv-count">
                {at + 1} / {shots.length}
              </span>
              <span className="pv-cap">{shot.caption}</span>
            </p>
            <div className="pv-btns">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photograph">
                <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
                  <path d="M7 1 1 7l6 6M1 7h18" />
                </svg>
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photograph">
                <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
                  <path d="m13 1 6 6-6 6M19 7H1" />
                </svg>
              </button>
              <button type="button" className="pv-close" onClick={() => dlg.current?.close()}>
                Close
              </button>
            </div>
          </div>
        </>
      ) : null}
    </dialog>
  );
}
