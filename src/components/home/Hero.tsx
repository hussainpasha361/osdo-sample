"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import Wordmark from "@/components/brand/Wordmark";
import { Link } from "@/components/layout/PageTransition";
import FadeImage from "@/components/media/FadeImage";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import type { ImageMedia, Project } from "@/content/types";
import { prepare } from "@/lib/quiet";

const Drawing = dynamic(() => import("./HeroDrawing"), { ssr: false });

const shape = (m: ImageMedia) => m.width / m.height;

const shown = projects.filter((p): p is Project & { hero: ImageMedia } => !!p.hero);

/**
 * The opening: OSDO's name on one side, its work on the other. Choosing a
 * project in the index (pointing at it, tabbing to it, or a first tap) puts
 * its photograph up at once; following it opens the project. The line drawing
 * is there for whoever asks for it, and only fetched then. On wide screens every
 * photograph is shown whole: the frames take their widths from the photographs.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  const [was, setWas] = useState(-1);
  const [all, setAll] = useState(false); // the other photographs, once the first is up and nobody is moving
  const [drawn, setDrawn] = useState(false);
  const tap = useRef(false);

  useEffect(() => {
    const el = root.current!;
    const ready = () => el.classList.add("is-in");
    if (document.documentElement.classList.contains("is-loading")) window.addEventListener("osdo:loaded", ready, { once: true });
    else ready();
    const stop = prepare(el, () => setAll(true), -60, 0);
    return () => {
      window.removeEventListener("osdo:loaded", ready);
      stop();
    };
  }, []);

  const choose = (i: number) => {
    setAll(true);
    if (i === at) return;
    setWas(at);
    setAt(i);
  };
  const p = shown[at];

  return (
    <section ref={root} className="hero" aria-labelledby="hero-title" data-section="Home" data-carry>
      <div className="hero-side">
        <div className="hero-ident">
          <h1 id="hero-title">
            {site.nameLines.map((l) => (
              <span key={l} className="hero-rise">
                <span>{l}</span>
              </span>
            ))}
          </h1>
          <p className="hero-what">{site.descriptor}</p>
        </div>

        <nav className="hero-index" aria-label="Selected projects">
          <ol>
            {shown.map((q, i) => (
              <li key={q.slug}>
                <Link
                  href={`/projects/${q.slug}`}
                  className={i === at ? "is-on" : undefined}
                  aria-label={q.title}
                  aria-current={i === at ? "true" : undefined}
                  data-cursor="View project"
                  onPointerEnter={(e) => e.pointerType === "mouse" && choose(i)}
                  onFocus={(e) => e.currentTarget.matches(":focus-visible") && choose(i)}
                  onPointerDown={(e) => (tap.current = e.pointerType !== "mouse")}
                  onClick={(e) => {
                    // a first tap shows the photograph; a second follows it
                    if (tap.current && i !== at) e.preventDefault();
                    tap.current = false;
                    choose(i);
                  }}
                >
                  <span className="num">{q.number}</span>
                  <span className="hero-name">{q.title}</span>
                  <span className="hero-short">{q.title.split(" ")[0]}</span>
                  <svg viewBox="0 0 20 14" width="20" height="14" aria-hidden="true">
                    <path d="m13 1 6 6-6 6M19 7H1" />
                  </svg>
                </Link>
              </li>
            ))}
          </ol>
          <Link href="/projects" className="hero-all u-line">
            All {projects.length} projects
          </Link>
        </nav>

        <div className="hero-word">
          <Wordmark />
        </div>
      </div>

      <div className="hero-stage">
        {shown.map((q, i) => (
          <div key={q.slug} className={`hero-shot ${i === at ? "is-on" : i === was ? "is-was" : ""}`} aria-hidden={i !== at} data-carry data-off={i === at ? undefined : ""}>
            {i === 0 || all ? (
              <>
                <div className="hero-main" style={{ flexGrow: shape(q.hero) }}>
                  <FadeImage src={q.hero.src} alt={i === at ? q.hero.alt : ""} fill priority={i === 0} loading={i === 0 ? undefined : "eager"} sizes={`(min-width: 900px) ${shape(q.hero) < 0.8 ? 29 : 42}vw, 100vw`} />
                  {drawn && i === at ? <Drawing slug={q.slug} /> : null}
                </div>
                {q.heroWith ? (
                  <div className="hero-more" style={{ flexGrow: 1 / (1 / shape(q.heroWith[0]) + 1 / shape(q.heroWith[1])) }}>
                    {q.heroWith.map((m) => (
                      <div key={m.src} style={{ flexGrow: 1 / shape(m) }}>
                        {/* lazy: phones never show these, so never fetch them */}
                        <FadeImage src={m.src} alt={i === at ? m.alt : ""} fill loading="lazy" sizes="(min-width: 900px) 32vw, 54vw" />
                      </div>
                    ))}
                  </div>
                ) : null}
              </>
            ) : null}
          </div>
        ))}
        {/* the index beside it holds the same link for keyboards and screen readers */}
        <Link href={`/projects/${p.slug}`} className="hero-open" tabIndex={-1} aria-hidden="true" data-cursor="View project">
          <span className="hero-tab">
            <span>View {p.title}</span>
            {p.mediaNote ? <span className="hero-tab-note">{p.mediaNote}</span> : null}
          </span>
        </Link>
        <button type="button" className="hero-draw" aria-pressed={drawn} onClick={() => setDrawn((d) => !d)}>
          {drawn ? "Photograph" : "Drawing"}
        </button>
      </div>
    </section>
  );
}
