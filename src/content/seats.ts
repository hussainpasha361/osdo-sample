import type { ImageMedia } from "./types";
import { projects } from "./projects";

/**
 * Take a seat: OSDO's two restaurants from their own tables. Every photograph
 * was taken from a seat; `look` is where in it the eye first rests (0 left,
 * 1 right). The names only describe what the photograph shows, and `plan`
 * picks the symbol drawn for it (home/SeatPlan.tsx), which is a sketch of
 * what is around that seat, not a survey drawing.
 */
export type Seat = { name: string; plan: "room" | "stair" | "brick" | "banquette" | "sign" | "lamps"; look: number; photo: ImageMedia };
export type SeatPlace = { title: string; href: string; seats: Seat[] };

const place = (slug: string, seats: [Seat["plan"], string, string, number][]): SeatPlace => {
  const p = projects.find((q) => q.slug === slug)!;
  return {
    title: p.title,
    href: `/projects/${slug}`,
    seats: seats.map(([plan, name, file, look]) => ({
      plan,
      name,
      look,
      photo: p.media.find((m) => m.kind === "image" && m.src.endsWith(`/${file}`)) as ImageMedia,
    })),
  };
};

export const seatPlaces: SeatPlace[] = [
  place("kaaliyas-steakhouse", [
    ["room", "Down the long room", "dining-long-view.webp", 0.72],
    ["stair", "Looking to the stair", "dining-stair.webp", 0.4],
    ["brick", "By the brick wall", "dining-banquettes.webp", 0.12],
  ]),
  place("bella-pizzeria", [
    ["banquette", "Along the banquette", "banquette-wall.webp", 0.85],
    ["sign", "Facing the sign", "sign-wall-dusk.webp", 0.5],
    ["lamps", "Under the lamps", "terrace-blue-hour.webp", 0.4],
  ]),
];
