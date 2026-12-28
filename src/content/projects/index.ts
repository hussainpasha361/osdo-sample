import type { Media, Orientation, Project, ProjectKind } from "../types";
import { academyByPeng } from "./academy-of-salon-science-by-peng";
import { bellaPizzeria } from "./bella-pizzeria";
import { creativeWorkspace } from "./creative-workspace";
import { kaaliyasSteakhouse } from "./kaaliyas-steakhouse";
import { residentialTransformation } from "./residential-transformation";

/**
 * PROJECTS
 *
 * One file per project, listed here in display order. Everything on the site
 * that shows projects (the homepage, the hero, the catalogue and its filters,
 * the project pages, the sitemap) reads from this list.
 *
 * To add a project:
 * 1. put its photographs in /public/media/projects/<slug>/ (WebP, 2000px or wider);
 * 2. copy one of the files beside this one and describe it. Only `slug`,
 *    `group`, `kind`, `title`, `cover` and `media` are needed; the page
 *    arranges the photographs by itself, and a fact that is left out is not shown;
 * 3. add it to `all` below.
 * With `published: false` it stays off the site until its material is confirmed.
 *
 * Source: OSDO master asset package (metadata kept in /assets/source-metadata).
 * Only supplied facts are used; nothing is written on OSDO's behalf.
 */
const all: Project[] = [kaaliyasSteakhouse, bellaPizzeria, residentialTransformation, academyByPeng, creativeWorkspace];

const list = all.filter((p) => p.published !== false);

/** Numbers follow the catalogue: completed work first, then concepts and studies. */
export const projects: Project[] = [...list.filter((p) => p.group === "completed"), ...list.filter((p) => p.group === "study")].map((p, i) => ({
  ...p,
  number: p.number ?? String(i + 1).padStart(2, "0"),
}));

export const completedProjects = projects.filter((p) => p.group === "completed");
export const studies = projects.filter((p) => p.group === "study");

/** What the catalogue's filters call each kind of project. Kinds with no projects are never shown. */
export const KINDS: Record<ProjectKind, string> = {
  restaurant: "Restaurants",
  residential: "Residential",
  commercial: "Commercial",
  office: "Offices",
  religious: "Religious",
};

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Previous and next: the related projects when they are named, otherwise the catalogue in order, wrapping around. */
export function getNeighbours(slug: string) {
  const p = getProject(slug)!;
  const related = p.related?.map(getProject).filter((r): r is Project => !!r);
  if (related?.length) return { prev: related[1] ?? related[0], next: related[0] };
  const i = projects.indexOf(p);
  return { prev: projects[(i - 1 + projects.length) % projects.length], next: projects[(i + 1) % projects.length] };
}

/** Kind, place and year on one line, as far as they are confirmed. */
export const factsOf = (p: Project) => [p.category, p.location, p.year].filter(Boolean).join(", ");
/** What a visitor should know about a project's status and its images. */
export const flagsOf = (p: Project) => [p.status, p.mediaNote].filter(Boolean).join(". ");

/** Images below this width never go edge to edge: they would soften on a large screen. */
export const FULL_BLEED_MIN = 1600;
export function orientationOf(m: Media): Orientation {
  const r = m.width / m.height;
  if (r > 1.1) return "landscape";
  if (r < 0.9) return "portrait";
  return "square";
}
