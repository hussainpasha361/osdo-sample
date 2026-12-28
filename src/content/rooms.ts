import { officeGallery } from "./office";
import { getProject } from "./projects";
import type { ImageMedia } from "./types";

/**
 * STEP INSIDE
 *
 * Six real rooms, each one a photograph wide and sharp enough to fill the
 * screen. The names only say what the photograph shows. Order is the order in
 * the grid (home/StepInside.tsx): the first and the last take the large places.
 */
export type Room = { name: string; place: string; href: string; photo: ImageMedia };

const from = (slug: string, file: string, name: string): Room => {
  const p = getProject(slug)!;
  return { name, place: p.title, href: `/projects/${slug}`, photo: p.media.find((m) => m.kind === "image" && m.src.endsWith(`/${file}`)) as ImageMedia };
};
const office = (file: string, name: string): Room => ({
  name,
  place: "OSDO, our own office",
  href: "/office",
  photo: officeGallery.find((m) => m.src.endsWith(`/${file}`))!,
});

export const rooms: Room[] = [
  from("bella-pizzeria", "terrace-overview.webp", "The terrace at night"),
  from("kaaliyas-steakhouse", "shelf-planting.webp", "Behind the planters"),
  office("office-glass-partition.webp", "Along the glass"),
  from("bella-pizzeria", "sign-room.webp", "The covered room"),
  office("office-lounge.webp", "The brick wall"),
  from("bella-pizzeria", "banquette-wall.webp", "Beside the banquette"),
];
