import { Link } from "@/components/layout/PageTransition";
import Media from "@/components/media/Media";
import { ClipReveal } from "@/components/motion/Reveal";
import { projects } from "@/content/projects";
import type { Media as M, Project } from "@/content/types";

/**
 * Editorial previews: every project once more, told through images other
 * than the ones already shown above (never the cover or the flagship panel),
 * set like spreads in a printed monograph and framed in the office's own
 * vocabulary: steel-grid boxes like its shelving, fluted timber panels, and
 * orange corner marks and numbers as fine accents.
 */
const SHOWN: Record<string, string[]> = {
  "kaaliyas-steakhouse": ["dining-booth.webp"],
  "bella-pizzeria": ["corner-lamps.webp"],
  "academy-of-salon-science-by-peng": ["column-detail-front.webp"],
  "residential-transformation": ["06-renovated-entrance.webp"],
};

/** The second photograph, chosen by hand where the next in line looks too much like the first. */
const SIDE: Record<string, { file: string; focus: string }> = {
  "bella-pizzeria": { file: "sign-detail.webp", focus: "40% 50%" },
};

function picks(p: Project): M[] {
  const skip = SHOWN[p.slug] ?? [];
  const pool = (p.transformation ? p.transformation.after : p.media).filter(
    (m) => m.kind === "image" && m !== p.cover && m.role !== "plan" && !skip.some((s) => (m as { src: string }).src.endsWith(s))
  );
  const side = SIDE[p.slug];
  const own = side && pool.find((m) => (m as { src: string }).src.endsWith(side.file));
  return own ? [pool[0], { ...own, focus: side.focus }] : pool.slice(0, 2);
}

export default function EditorialProjects() {
  return (
    <section className="ed" aria-labelledby="ed-title" data-section="Projects">
      <div className="grid-12 ed-head">
        <h2 id="ed-title" className="t-kicker col-span-full text-graphite">
          From the catalogue
        </h2>
      </div>
      <ol className="ed-list">
        {projects.map((p, i) => {
          const [a, b] = picks(p);
          if (!a) return null;
          const facts = [p.category, p.location, p.year].filter(Boolean).join(", ");
          const flags = [p.status, p.mediaNote].filter(Boolean).join(". ");
          const wide = a.width >= a.height;
          return (
            <li key={p.slug} className={`ed-item ${i % 2 ? "ed-item--flip" : ""}`} style={{ ["--ed-ar" as string]: wide ? 1.5 : 0.8 }}>
              <Link href={`/projects/${p.slug}`} className="ed-link grid-12" data-cursor="View project">
                <div className="ed-main">
                  <span className={`ex-grid ${i % 2 ? "ex-grid--tl" : "ex-grid--br"}`} aria-hidden="true" />
                  <span className="cmark" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <ClipReveal drift={3}>
                    <Media media={a} ratio={wide ? "3 / 2" : "4 / 5"} sizes="(min-width: 768px) 50vw, 100vw" />
                  </ClipReveal>
                </div>
                {b ? (
                  <div className="ed-side">
                    <span className="ex-flute ex-flute--side" aria-hidden="true" />
                    <ClipReveal drift={3}>
                      {/* a wide photograph in this tall frame shows about half its width, so ask for twice the size */}
                      <Media media={b} ratio="4 / 5" sizes={b.width > b.height ? "(min-width: 768px) 48vw, 95vw" : "(min-width: 768px) 25vw, 50vw"} />
                    </ClipReveal>
                  </div>
                ) : null}
                <div className="ed-cap">
                  <span className="ex-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="t-l ed-title">{p.title}</h3>
                  {facts ? <p className="t-small text-graphite">{facts}</p> : null}
                  {flags ? <p className="t-note text-orange-ink">{flags}</p> : null}
                  {p.summary ? <p className="t-small mt-3 max-w-[40ch]">{p.summary}</p> : null}
                  <span className="u-line t-small mt-4 inline-block">View project</span>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
