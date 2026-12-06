import type { Drawing, ImageMedia } from "./types";
import { officeArchDrawing } from "./drawings/office-arch";
import { officePhotos } from "./office";

/**
 * HERO
 *
 * One photograph of the OSDO office with a line drawing traced in the image's
 * own pixel space. Replace the photo and its drawing together. Genuine OSDO
 * office material (provisional quality) until a final hero image is chosen.
 */
export type DrawnPhoto = { photo: ImageMedia; drawing: Drawing };

export const hero: DrawnPhoto = {
  photo: officePhotos[0] as ImageMedia,
  drawing: officeArchDrawing,
};
