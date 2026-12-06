import type { Drawing, ImageMedia } from "./types";
import { flagshipPanels } from "./flagship";

/**
 * HERO
 *
 * KAALIYAS Steakhouse: a photograph with its line drawing traced in the
 * image's own pixel space (the same pair that leads the flagship panels).
 * Replace the photo and its drawing together.
 */
export type DrawnPhoto = { photo: ImageMedia; drawing: Drawing; slug: string; caption: string };

const k = flagshipPanels[0];
export const hero: DrawnPhoto = {
  photo: k.photo,
  drawing: k.drawing,
  slug: k.slug,
  caption: "KAALIYAS Steakhouse, open kitchen",
};
