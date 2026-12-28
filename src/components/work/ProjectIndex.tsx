"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "@/components/layout/PageTransition";
import Media from "@/components/media/Media";
import type { Project } from "@/content/types";

/** Index mode: the catalogue as a schedule, with a photograph that follows the pointer. */
export default function ProjectIndex({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<string | null>(null);
  const prev = useRef<HTMLDivElement>(null);
  const at = useRef({ x: 0, y: 0, cx: 0, cy: 0, still: true });

  // Follows only while a project is pointed at; nothing runs in between.
  useEffect(() => {
    const el = prev.current;
    if (!active || !el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const p = at.current;
    let raf = 0;
    const loop = () => {
      p.cx += (p.x - p.cx) * 0.16;
      p.cy += (p.y - p.cy) * 0.16;
      const x = Math.min(p.cx + 28, window.innerWidth - el.offsetWidth - 16);
      el.style.transform = `translate3d(${x}px, ${p.cy - el.offsetHeight / 2}px, 0)`;
      raf = Math.abs(p.x - p.cx) + Math.abs(p.y - p.cy) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      p.x = e.clientX;
      p.y = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [active]);

  const point = (slug: string, x: number, y: number) => {
    const p = at.current;
    p.x = x;
    p.y = y;
    if (!active) [p.cx, p.cy] = [x, y]; // opens where the pointer is, never flying in from a corner
    setActive(slug);
  };

  // A column with nothing confirmed in it yet is left out.
  const place = projects.some((p) => p.location);
  const year = projects.some((p) => p.year);

  return (
    <div className="ix wrap">
      <ul className="ix-list" aria-label="Project index" onPointerLeave={() => setActive(null)}>
        <li className="ix-row ix-row--head t-note" aria-hidden="true">
          <span className="ix-c-num">No.</span>
          <span className="ix-c-title">Project</span>
          <span className="ix-c-cat">Type</span>
          {place ? <span className="ix-c-loc">Location</span> : null}
          {year ? <span className="ix-c-year">Year</span> : null}
        </li>
        {projects.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/projects/${p.slug}`}
              className="ix-row"
              data-cursor="View project"
              onPointerEnter={(e) => e.pointerType === "mouse" && point(p.slug, e.clientX, e.clientY)}
              onFocus={(e) => {
                if (!e.currentTarget.matches(":focus-visible")) return;
                const r = e.currentTarget.getBoundingClientRect();
                point(p.slug, r.right - r.width * 0.3, r.top + r.height / 2);
              }}
              onBlur={() => setActive(null)}
            >
              <span className="ix-thumb" aria-hidden="true">
                <Media media={p.cover} ratio="1 / 1" sizes="72px" showLabel={false} />
              </span>
              <span className="ix-c-num num t-small">{p.number}</span>
              <span className="ix-c-title">{p.title}</span>
              <span className="ix-c-cat t-small">
                {p.category}
                {p.status || p.mediaNote ? <span className="block text-orange-ink">{p.status ?? p.mediaNote}</span> : null}
              </span>
              {place ? <span className="ix-c-loc t-small">{p.location}</span> : null}
              {year ? <span className="ix-c-year t-small">{p.year}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
      <div ref={prev} className={`ix-preview ${active ? "is-on" : ""}`} aria-hidden="true">
        <div className="ix-preview-in">
          {projects.map((p) => (
            <div key={p.slug} className={`ix-preview-item ${active === p.slug ? "is-on" : ""}`}>
              <Media media={p.cover} fill sizes="400px" showLabel={false} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
