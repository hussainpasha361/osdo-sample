"use client";

import { useEffect, useMemo, useState } from "react";
import { Link } from "@/components/layout/PageTransition";
import Media from "@/components/media/Media";
import { ClipReveal } from "@/components/motion/Reveal";
import { ScrollTrigger } from "@/lib/gsap";
import ProjectIndex from "./ProjectIndex";
import type { Project } from "@/content/types";

const STUDIES = "Concepts & Studies";
/** Filter label for a project: the first part of its category, or the studies group. */
const kindOf = (p: Project) => (p.group === "study" ? STUDIES : (p.category ?? "Other").split(",")[0].replace(/ renovation$/i, "").trim());

/**
 * The full catalogue: every project, filterable by type, as a grid of
 * editorial cards or as a drawing-schedule index. Concepts and design
 * studies stay labelled and apart from completed work.
 */
export default function Catalogue({ projects }: { projects: Project[] }) {
  const [view, setView] = useState<"grid" | "index">("grid");
  const [filter, setFilter] = useState("All");
  const kinds = useMemo(() => {
    const k = Array.from(new Set(projects.map(kindOf)));
    return ["All", ...k.filter((x) => x !== STUDIES), ...(k.includes(STUDIES) ? [STUDIES] : [])];
  }, [projects]);
  const list = filter === "All" ? projects : projects.filter((p) => kindOf(p) === filter);

  // Coming back from a project keeps the filter and view you were browsing with.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem("osdo-catalogue") ?? "null");
      if (saved?.view === "index" || saved?.view === "grid") setView(saved.view);
      if (typeof saved?.filter === "string" && kinds.includes(saved.filter)) setFilter(saved.filter);
    } catch {}
  }, [kinds]);
  useEffect(() => {
    try {
      sessionStorage.setItem("osdo-catalogue", JSON.stringify({ view, filter }));
    } catch {}
  }, [view, filter]);

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 60);
    return () => window.clearTimeout(id);
  }, [view, filter]);

  return (
    <div className="cat">
      <div className="cat-tools wrap">
        <div className="cat-filters" role="group" aria-label="Filter by type">
          {kinds.map((k) => (
            <button key={k} type="button" className="mode-btn" aria-pressed={filter === k} onClick={() => setFilter(k)}>
              {k}
              <span className="num t-note ml-1.5">{k === "All" ? projects.length : projects.filter((p) => kindOf(p) === k).length}</span>
            </button>
          ))}
        </div>
        <div className="modes" role="group" aria-label="View">
          <button type="button" className="mode-btn" aria-pressed={view === "grid"} onClick={() => setView("grid")}>
            Grid
          </button>
          <button type="button" className="mode-btn" aria-pressed={view === "index"} onClick={() => setView("index")}>
            Index
          </button>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {list.length} projects shown
      </p>

      {view === "grid" ? (
        <ol className="cat-grid">
          {list.map((p) => {
            const facts = [p.category, p.location, p.year].filter(Boolean).join(", ");
            const flags = [p.status, p.mediaNote].filter(Boolean).join(". ");
            return (
              <li key={p.slug} className="cat-card">
                <Link href={`/projects/${p.slug}`} className="cat-link" data-cursor="View project">
                  <span className="cat-frame">
                    <span className="ex-grid ex-grid--br" aria-hidden="true" />
                    <span className="cmark" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                  <ClipReveal drift={3}>
                    <Media media={p.cover} ratio="4 / 5" sizes="(min-width: 1100px) 31vw, (min-width: 768px) 46vw, 100vw" />
                  </ClipReveal>
                  </span>
                  <span className="cat-cap">
                    <span className="ex-num cat-num">{p.group === "study" ? `S${p.number}` : p.number}</span>
                    <span className="grid gap-1">
                      <span className="cat-title">{p.title}</span>
                      {facts ? <span className="t-note text-graphite">{facts}</span> : null}
                      {flags ? <span className="t-note text-orange-ink">{flags}</span> : null}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      ) : (
        <ProjectIndex projects={list} />
      )}
    </div>
  );
}
