import type { CSSProperties } from "react";
import { Link } from "@/components/layout/PageTransition";
import Media from "@/components/media/Media";
import { ClipReveal, RevealText } from "@/components/motion/Reveal";
import { officePhotos } from "@/content/office";
import { factsOf, flagsOf, getProject, projects } from "@/content/projects";
import type { Media as M, Project } from "@/content/types";

/** The two that lead, at full scale, and the ones that follow them in a single row. */
const LEAD = ["kaaliyas-steakhouse", "bella-pizzeria"];
const ALSO = ["residential-transformation", "academy-of-salon-science-by-peng"];
const pick = (slugs: string[]) => slugs.map(getProject).filter((p): p is Project => !!p);

/** One project at full scale: its photograph runs off the page on one side, an upright one
    hangs beside it, and two more follow in a row. */
function Lead({ p }: { p: Project }) {
  const facts = factsOf(p);
  const href = `/projects/${p.slug}`;
  return (
    <article className="work-lead">
      <h3 className="duo work-name">
        <Link href={href} aria-label={p.title} data-cursor="View project">
          <RevealText as="span" text={p.title} />
        </Link>
      </h3>
      {/* the name is the same link, for keyboards and screen readers */}
      <Link href={href} className="work-main" tabIndex={-1} aria-hidden="true" data-cursor="View project">
        <ClipReveal>
          <Media media={p.cover} fill sizes="(min-width: 900px) 74vw, 100vw" />
        </ClipReveal>
      </Link>
      <div className="work-words">
        {p.summary ? <p className="work-sum">{p.summary}</p> : null}
        {facts ? <p className="t-small work-facts">{facts}</p> : null}
        <Link href={href} className="btn-line btn-line--onolive" aria-label={`View ${p.title}`}>
          <span>View project</span>
        </Link>
      </div>
      {p.detail ? (
        <Link href={href} className="work-detail" tabIndex={-1} aria-hidden="true" data-cursor="View project">
          <ClipReveal delay={0.12}>
            <Media media={p.detail} fill sizes={p.detail.width > p.detail.height ? "(min-width: 900px) 46vw, 96vw" : "(min-width: 900px) 24vw, 42vw"} />
          </ClipReveal>
        </Link>
      ) : null}
      {p.more ? (
        <div className="work-more">
          {p.more.map((m, i) => (
            <Link key={m.src} href={href} tabIndex={-1} aria-hidden="true" data-cursor="View project">
              <ClipReveal delay={i * 0.12}>
                <Media media={m} ratio="3 / 2" sizes="(min-width: 900px) 48vw, 100vw" />
              </ClipReveal>
            </Link>
          ))}
        </div>
      ) : null}
    </article>
  );
}

function Also({ href, title, photo, facts, flags, ratio }: { href: string; title: string; photo: M; facts?: string; flags?: string; ratio: number }) {
  return (
    <li style={{ "--ar": ratio } as CSSProperties}>
      <Link href={href} data-cursor={href === "/office" ? "Visit the office" : "View project"}>
        <ClipReveal>
          <Media media={photo} ratio={`${ratio} / 1`} sizes="(min-width: 900px) 40vw, 100vw" />
        </ClipReveal>
        <h3 className="duo work-small">
          {title.split(" ").map((w, i) => (
            <span key={i}>{i ? ` ${w}` : w}</span>
          ))}
        </h3>
        {facts ? <span className="t-small block">{facts}</span> : null}
        {flags ? <span className="t-small block work-flag">{flags}</span> : null}
      </Link>
    </li>
  );
}

/**
 * The work, curated: KAALIYAS and Bella at full scale, then one row with the
 * others and OSDO's own office. The whole catalogue is one step away.
 */
export default function Projects() {
  const [home, study] = pick(ALSO);
  return (
    <section className="work" aria-labelledby="work-title" data-section="Projects" data-nav-tone="ivory">
      <header className="work-head">
        <RevealText as="h2" id="work-title" className="duo work-title" text="Selected Projects" />
      </header>
      {pick(LEAD).map((p) => (
        <Lead key={p.slug} p={p} />
      ))}
      <ul className="work-also">
        {home ? <Also href={`/projects/${home.slug}`} title={home.title} photo={home.cover} facts={factsOf(home)} flags={flagsOf(home)} ratio={1} /> : null}
        <Also href="/office" title="Inside OSDO" photo={officePhotos[3]} facts="Our own office" ratio={1.5} />
        {study ? <Also href={`/projects/${study.slug}`} title={study.title} photo={study.cover} facts={factsOf(study)} flags={flagsOf(study)} ratio={1} /> : null}
      </ul>
      <div className="cat-cta wrap">
        <Link href="/projects" className="cat-cta-link" data-cursor="Open catalogue">
          <span className="cat-cta-label">View Full Project Catalogue</span>
          <sup className="cat-cta-count">{String(projects.length).padStart(2, "0")}</sup>
          <span className="cat-cta-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
}
