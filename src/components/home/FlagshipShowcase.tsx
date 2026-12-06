"use client";

import { useRef, useState } from "react";
import { Link } from "@/components/layout/PageTransition";
import { gsap, useGSAP, motionOK } from "@/lib/gsap";
import { flagshipPanels } from "@/content/flagship";
import { getProject } from "@/content/projects";
import DrawingPhoto, { type DrawingPhotoHandle } from "./DrawingPhoto";

/**
 * Four flagship projects, drawn and photographed: the drawing/annotation
 * interaction from the office hero, applied to OSDO's work.
 * - Arrival: each panel's linework traces itself and its notes appear.
 * - Scroll: the panels open to their photographs one after another.
 * - Pointer: hovering a panel widens it and a lens reveals the photograph.
 * - Keyboard: each panel is a link; focus widens it too. Enter opens the project.
 * - Phones: panels stack; each opens to its photograph as it crosses the
 *   middle of the screen. A tap opens the project.
 */
export default function FlagshipShowcase() {
  const root = useRef<HTMLElement>(null);
  const handles = useRef<(DrawingPhotoHandle | null)[]>([]);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const panels = gsap.utils.toArray<HTMLElement>(".fs-panel", el);
      const ok = motionOK();
      if (ok) {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el.querySelector(".fs-row"), start: "top 80%", once: true } });
        panels.forEach((p, i) => {
          tl.fromTo(p.querySelectorAll('.hero-ink--paper [data-stroke]'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut", stagger: { amount: 0.5 } }, i * 0.14)
            .fromTo(p.querySelectorAll(".hero-note"), { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.06 }, 0.9 + i * 0.14)
            .fromTo(p.querySelector(".fs-meta"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.3 + i * 0.1);
        });
        tl.add(() => el.querySelectorAll(".hero-ink--paper").forEach((n) => n.classList.remove("draw--pending")));
      } else {
        el.querySelectorAll(".hero-ink--paper").forEach((n) => n.classList.remove("draw--pending"));
      }

      const mm = gsap.matchMedia();
      mm.add({ desk: "(min-width: 900px)", phone: "(max-width: 899px)" }, (ctx) => {
        if (ctx.conditions?.desk) {
          // One scrubbed pass opens the four panels in turn.
          gsap.timeline({
            scrollTrigger: {
              trigger: el.querySelector(".fs-row"),
              start: "top 35%",
              end: "bottom 45%",
              scrub: ok ? 0.5 : true,
              onUpdate: (s) => handles.current.forEach((h, i) => h?.setScroll(gsap.utils.clamp(0, 1, (s.progress - i * 0.2) / 0.3))),
            },
          });
        } else {
          panels.forEach((p, i) =>
            gsap.timeline({
              scrollTrigger: {
                trigger: p,
                start: "top 65%",
                end: "center 40%",
                scrub: ok ? 0.3 : true,
                onUpdate: (s) => handles.current[i]?.setScroll(s.progress),
              },
            })
          );
        }
        return () => handles.current.forEach((h) => h?.setScroll(0));
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="fs" aria-labelledby="fs-title" data-section="Projects">
      <div className="fs-head grid-12">
        <div className="col-span-6 md:col-span-8">
          <p className="t-kicker text-graphite mb-4">Projects</p>
          <h2 id="fs-title" className="t-xl">
            Selected Projects
          </h2>
        </div>
        <p className="col-span-6 md:col-span-4 md:justify-self-end self-end t-small text-graphite max-w-[34ch]">
          Hover or scroll to see each drawing open into the space it describes.
        </p>
      </div>

      <ol className="fs-row" onMouseLeave={() => setActive(0)}>
        {flagshipPanels.map((f, i) => {
          const p = getProject(f.slug)!;
          const facts = [p.category, p.location].filter(Boolean).join(", ");
          return (
            <li key={f.slug} className="fs-item" data-active={active === i || undefined}>
              <Link
                href={`/projects/${p.slug}`}
                className="fs-panel"
                aria-label={`${p.title}${p.mediaNote ? `, ${p.mediaNote.toLowerCase()}` : ""}. View project`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                data-cursor="View project"
              >
                <div className="fs-media">
                  <span className="cmark" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <DrawingPhoto
                    ref={(h) => {
                      handles.current[i] = h;
                    }}
                    photo={f.photo}
                    drawing={f.drawing}
                    sizes="(min-width: 900px) 45vw, 100vw"
                  />
                  {p.mediaNote ? <span className="fs-flag t-note">{p.mediaNote}</span> : null}
                </div>
                <div className="fs-meta">
                  <span className="fs-num num t-note">{String(i + 1).padStart(2, "0")}</span>
                  <span className="fs-text">
                    <span className="fs-title">{p.title}</span>
                    {facts ? <span className="fs-facts t-note">{facts}</span> : null}
                  </span>
                  <span className="fs-go" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="16" height="16">
                      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
