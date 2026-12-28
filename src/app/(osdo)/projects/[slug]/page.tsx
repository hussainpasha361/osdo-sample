import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/components/layout/PageTransition";
import Media from "@/components/media/Media";
import PhotoViewer from "@/components/media/PhotoViewer";
import ProjectBlocks from "@/components/work/ProjectBlocks";
import Transformation from "@/components/work/Transformation";
import { ClipReveal, RevealText } from "@/components/motion/Reveal";
import ContactBand from "@/components/home/ContactBand";
import { FULL_BLEED_MIN, getNeighbours, getProject, orientationOf, projects } from "@/content/projects";
import { site } from "@/content/site";
import { composeBlocks } from "@/lib/compose";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const cover = p.cover.kind === "image" ? [{ url: p.cover.src, alt: p.cover.alt }] : undefined;
  return {
    title: p.title,
    description: p.summary ?? `${p.title}${p.category ? `, ${p.category.toLowerCase()}` : ""}, by ${site.fullName}.`,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { images: cover },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { prev, next } = getNeighbours(slug);
  const blocks = project.transformation ? [] : composeBlocks(project, projects.indexOf(project));
  const groupLabel = project.group === "completed" ? "Completed project" : "Concept and design study";
  // A wide photograph with the resolution for it opens the page edge to edge; the others share the opening with the title.
  const wide = orientationOf(project.cover) === "landscape" && project.cover.width >= FULL_BLEED_MIN;

  const facts = [
    { k: "Project", v: groupLabel },
    { k: "Type", v: project.category },
    { k: "Location", v: project.location },
    { k: "Year", v: project.year },
    { k: "Area", v: project.area },
    { k: "Status", v: project.status, flag: true },
    { k: "Imagery", v: project.mediaNote, flag: true },
    { k: "Title", v: project.titleNote, flag: true },
    ...(project.credits?.map((c) => ({ k: c.label, v: c.value })) ?? []),
  ].filter((f) => f.v) as { k: string; v: string; flag?: boolean }[];

  const Facts = (
    <dl className="pj-facts">
      {facts.map((f) => (
        <div key={f.k}>
          <dt className="t-note">{f.k}</dt>
          <dd className={`t-small ${f.flag ? "text-orange-ink" : ""}`}>{f.v}</dd>
        </div>
      ))}
    </dl>
  );

  // Written sections appear only when OSDO has supplied them.
  const texts = [
    { k: "Overview", v: project.overview },
    { k: "The brief", v: project.brief ? [project.brief] : undefined },
    { k: "Approach", v: project.approach ? [project.approach] : undefined },
  ].filter((t) => t.v?.length) as { k: string; v: string[] }[];

  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${site.url}/projects` },
      { "@type": "ListItem", position: 3, name: project.title, item: `${site.url}/projects/${project.slug}` },
    ],
  };

  const cover = (
    <div className="pj-cover" data-carry-cover>
      <ClipReveal>
        <Media media={project.cover} fill={wide} sizes={wide ? "(min-width: 900px) 100vw, 160vw" : "(min-width: 900px) 50vw, 100vw"} priority zoom />
      </ClipReveal>
    </div>
  );

  return (
    <article data-section={project.title}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <header className={`pj-hero ${wide ? "pj-hero--wide" : "pj-hero--split"}`}>
        {wide ? cover : null}
        <div className="pj-words">
          <RevealText as="h1" className="duo pj-title" text={project.title} start="top 100%" />
          {project.summary ? <p className="t-m pj-sum">{project.summary}</p> : null}
          {Facts}
        </div>
        {wide ? null : cover}
      </header>

      {texts.length ? (
        <section className="pj-text grid-12 gap-y-10 pt-[clamp(48px,7vw,120px)]" aria-label="About the project">
          {texts.map((t) => (
            <div key={t.k} className="col-span-6 md:col-span-4">
              <h2 className="pj-h2">{t.k}</h2>
              {t.v.map((para, i) => (
                <p key={i} className="t-m mb-4 max-w-[34ch]">
                  {para}
                </p>
              ))}
            </div>
          ))}
          {project.materials?.length ? (
            <div className="col-span-6 md:col-span-4">
              <h2 className="pj-h2">Materials</h2>
              <ul className="grid gap-1.5">
                {project.materials.map((m) => (
                  <li key={m} className="t-small border-t border-[var(--line)] pt-2">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}

      <div className="pj-body">{project.transformation ? <Transformation project={project} /> : <ProjectBlocks blocks={blocks} />}</div>

      {project.drawings?.length ? (
        <section className="pb-[clamp(48px,7vw,120px)]" aria-label="Drawings">
          <div className="grid-12">
            <h2 className="pj-h2 col-span-full">Drawings</h2>
          </div>
          <ProjectBlocks blocks={[{ type: "plans", media: project.drawings }]} />
        </section>
      ) : null}

      <nav className="pj-next" aria-label="More projects">
        {projects.length > 1 ? (
          <Link href={`/projects/${next.slug}`} className={`pj-onward ${next.cover.width >= FULL_BLEED_MIN ? "" : "pj-onward--half"}`} data-cursor="Next project">
            <span className="pj-onward-pic">
              <Media media={next.cover} fill sizes={next.cover.width >= FULL_BLEED_MIN ? "100vw" : "(min-width: 900px) 50vw, 100vw"} showLabel={false} />
            </span>
            <span className="pj-onward-words">
              <span className="t-small">Next project</span>
              <span className="duo pj-next-title">
                {next.title.split(" ").map((w, i) => (
                  <span key={i}>{i ? ` ${w}` : w}</span>
                ))}
              </span>
            </span>
          </Link>
        ) : null}
        <div className="wrap pj-also">
          <Link href="/projects" className="u-line">
            All {projects.length} projects
          </Link>
          {projects.length > 2 ? (
            <Link href={`/projects/${prev.slug}`} className="u-line" data-cursor="Previous project">
              Previous: {prev.title}
            </Link>
          ) : null}
        </div>
      </nav>
      <ContactBand />
      <PhotoViewer />
    </article>
  );
}
