import type { ImageMedia } from "./types";
import { officeGallery } from "./office";
import { projects } from "./projects";

/**
 * Surfaces seen up close, each cut from one of OSDO's own photographs. `at` is
 * where it lies in the photograph and `close` how near to begin; the names
 * only describe what the photograph shows.
 */
export type Surface = { name: string; place: string; href: string; photo: ImageMedia; at: [number, number]; close: number; focus?: number };

const from = (slug: string, file: string) => {
  const p = projects.find((q) => q.slug === slug)!;
  const photo = p.media.find((m) => m.kind === "image" && m.src.endsWith(file)) as ImageMedia;
  return { place: p.title, href: `/projects/${slug}`, photo };
};
const office = (file: string) => ({
  place: "The OSDO office",
  href: "/office",
  photo: officeGallery.find((m) => m.src.endsWith(file))!,
});

export const surfaces: Surface[] = [
  { name: "Fluted green", ...from("kaaliyas-steakhouse", "dining-booth.webp"), at: [0.76, 0.71], close: 2.7, focus: 0.6 },
  { name: "Brick", ...office("office-lounge.webp"), at: [0.735, 0.35], close: 2.6 },
  { name: "Textured plaster", ...from("bella-pizzeria", "sign-detail.webp"), at: [0.76, 0.47], close: 2.3 },
  { name: "Terrazzo", ...office("office-washroom.webp"), at: [0.13, 0.81], close: 2.5, focus: 0.6 },
  { name: "Clay tile", ...from("kaaliyas-steakhouse", "dining-room.webp"), at: [0.52, 0.665], close: 3.6 },
  { name: "Bolster cloth", ...office("office-bench-palm.webp"), at: [0.31, 0.865], close: 3.8 },
];
