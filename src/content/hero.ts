import type { Drawing, ImageMedia } from "./types";
import { flagshipPanels } from "./flagship";
import { getProject } from "./projects";

/**
 * HERO
 *
 * KAALIYAS Steakhouse leads: a photograph with its line drawing traced in the
 * image's own pixel space. On scroll it settles into a row of four with the
 * other flagship projects, which arrive as drawings and open in turn.
 * Replace a photo and its drawing together.
 */
export type DrawnPhoto = { photo: ImageMedia; drawing: Drawing; slug: string; title: string; note?: string; caption?: string };

const drawn = (i: number): DrawnPhoto => {
  const f = flagshipPanels[i];
  const p = getProject(f.slug);
  return { photo: f.photo, drawing: f.drawing, slug: f.slug, title: p?.title ?? f.slug, note: p?.mediaNote };
};

export const hero: DrawnPhoto & { panes: DrawnPhoto[] } = {
  ...drawn(0),
  caption: "KAALIYAS Steakhouse, open kitchen",
  panes: [drawn(1), drawn(2), drawn(3)],
};
