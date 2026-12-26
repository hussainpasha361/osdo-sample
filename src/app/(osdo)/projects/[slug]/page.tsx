import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/components/layout/PageTransition";
import Media from "@/components/media/Media";
import PhotoViewer from "@/components/media/PhotoViewer";
import ProjectBlocks from "@/components/work/ProjectBlocks";
import Transformation from "@/components/work/Transformation";
import { ClipReveal, RevealText } from "@/components/motion/Reveal";
import LazyVideo from "@/components/media/LazyVideo";
import ContactBand from "@/components/home/ContactBand";
import { getNeighbours, getProject, groupOf, orientationOf, projects } from "@/content/projects";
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
  const group = groupOf(project);
  const { prev, next } = getNeighbours(slug);
  const blocks = project.transformation ? [] : composeBlocks(project, projects.indexOf(project));
  const groupLabel = project.group === "completed" ? "Completed project" : "Concept and design study";
  const landscape = orientationOf(project.cover) === "landscape";

  const facts = [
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
    <dl className="pj-facts grid grid-cols-2 gap-x-6 gap-y-4 pt-4">
      {facts.map((f) => (
        <div key={f.k}>
          <dt className="t-note text-graphite">{f.k}</dt>
          <dd className={`t-small mt-1 ${f.flag ? "text-orange-ink" : ""}`}>{f.v}</dd>
        </div>
      ))}
    </dl>
  );

  // Written sections appear only when OSDO has supplied them.
  const overview = project.overview ?? (project.summary && !project.blocks?.some((b) => b.type === "text") ? [project.summary] : undefined);
  const texts = [
    { k: "Overview", v: overview },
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

  const titleSize = landscape && project.title.length <= 22 ? "t-xxl" : "t-xl";
  const Title = (
    <>
      <p className="t-note pj-kicker flex gap-3">
        <span className="num">
          {project.number} / {String(group.length).padStart(2, "0")}
        </span>
        <span className="text-graphite">{groupLabel}</span>
      </p>
      <RevealText as="h1" className={`${titleSize} pj-title`} text={project.title} start="top 100%" />
    </>
  );

  return (
    <article data-section={project.title}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      {landscape ? (
        <header className="pj-hero">
          <div className="grid-12 items-end gap-y-8 pb-[clamp(32px,5vw,72px)]">
            <div className="col-span-6 md:col-span-8">{Title}</div>
            <div className="col-span-6 md:col-span-4">{Facts}</div>
          </div>
          <div className="wrap pj-cover" data-carry-cover>
            <ClipReveal>
              <Media media={project.cover} sizes="(min-width: 768px) 94vw, 100vw" priority zoom />
            </ClipReveal>
          </div>
        </header>
      ) : (
        <header className="pj-hero pj-hero--split">
          <div className="grid-12 gap-y-10">
            <div className="col-span-6 md:col-span-6 flex flex-col justify-between gap-10">
              <div>{Title}</div>
              <div className="max-w-[420px]">{Facts}</div>
            </div>
            <div className="col-span-6 md:col-start-7 md:col-span-6" data-carry-cover>
              <ClipReveal>
                <Media media={project.cover} sizes="(min-width: 768px) 48vw, 100vw" ratio={orientationOf(project.cover) === "portrait" ? "4 / 5" : undefined} priority zoom />
              </ClipReveal>
            </div>
          </div>
        </header>
      )}

      {texts.length ? (
        <section className="pj-text grid-12 gap-y-10 pt-[clamp(48px,7vw,120px)]" aria-label="About the project">
          {texts.map((t) => (
            <div key={t.k} className="col-span-6 md:col-span-4">
              <h2 className="t-kicker text-graphite mb-4">{t.k}</h2>
              {t.v.map((para, i) => (
                <p key={i} className="t-m mb-4 max-w-[34ch]">
                  {para}
                </p>
              ))}
            </div>
          ))}
          {project.materials?.length ? (
            <div className="col-span-6 md:col-span-4">
              <h2 className="t-kicker text-graphite mb-4">Materials</h2>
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

      <div className="py-[clamp(48px,7vw,120px)]">{project.transformation ? <Transformation project={project} /> : <ProjectBlocks blocks={blocks} />}</div>

      {project.drawings?.length ? (
        <section className="pb-[clamp(48px,7vw,120px)]" aria-label="Drawings">
          <div className="grid-12">
            <h2 className="t-kicker text-graphite col-span-full mb-6">Drawings</h2>
          </div>
          <ProjectBlocks blocks={[{ type: "plans", media: project.drawings }]} />
        </section>
      ) : null}

      {project.film ? (
        <section className="wrap pb-[clamp(48px,7vw,120px)]" aria-label="Film">
          <h2 className="t-kicker text-graphite mb-6">Film</h2>
          <div className="max-w-[520px]">
            <LazyVideo media={project.film} />
          </div>
        </section>
      ) : null}

      <nav className="pj-next" aria-label="More projects">
        <div className="grid-12 pj-next-grid items-end gap-y-10 py-[clamp(48px,7vw,112px)]">
          {group.length > 1 ? (
            <>
              <Link href={`/projects/${prev.slug}`} className="col-span-3 md:col-span-3" data-cursor="Previous project">
                <span className="t-note text-graphite">Previous</span>
                <span className="t-m mt-2 block u-line w-fit">{prev.title}</span>
              </Link>
              <Link href="/projects" className="col-span-3 md:col-span-3 md:col-start-5 justify-self-end md:justify-self-start t-small u-line self-end">
                All projects
              </Link>
              <Link href={`/projects/${next.slug}`} className="pj-onward col-span-6 md:col-start-8 md:col-span-5 block" data-cursor="Next project">
                <span className="pj-onward-kicker t-note text-graphite">Next project</span>
                <span className="pj-onward-row mt-3 flex items-end justify-between gap-6">
                  <span className="t-xl pj-next-title min-w-0">{next.title}</span>
                  <span className="pj-onward-pic w-[28%] shrink-0">
                    <Media media={next.cover} ratio="4 / 5" sizes="(min-width: 900px) 100vw, 160px" showLabel={false} />
                  </span>
                </span>
              </Link>
            </>
          ) : (
            <Link href="/projects" className="col-span-full t-m u-line w-fit">
              All projects
            </Link>
          )}
        </div>
      </nav>
      <ContactBand />
      <PhotoViewer />
    </article>
  );
}
