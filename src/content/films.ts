import { site } from "./site";

/**
 * FILMS
 *
 * OSDO's reels, shown as posters that lead to Instagram; nothing plays on this
 * site. Order here is display order, and any number of them can be listed.
 *
 * `reel` is the reel's own Instagram address. None has been supplied yet, so
 * each one opens OSDO's profile, and the section says so. Add an address here
 * and that film links straight to its reel; nothing else needs to change.
 * The posters are frames from OSDO's own films (kept in /assets/originals).
 */
export type Film = { id: string; title: string; poster: string; width: number; height: number; alt: string; reel?: string };

export const films: Film[] = [
  {
    id: "office",
    title: "Welcome to OSDO",
    poster: "/media/studio/office-reel-poster.jpg",
    width: 332,
    height: 488,
    alt: "Timber shelf and woven basket in the OSDO office.",
  },
  {
    id: "guess",
    title: "Guess the building",
    poster: "/media/films/reel-02-poster.jpg",
    width: 340,
    height: 560,
    alt: "Two members of the office play a guessing game about famous buildings across the meeting table.",
  },
  {
    id: "drawing",
    title: "At the drawing table",
    poster: "/media/films/reel-03-poster.jpg",
    width: 340,
    height: 560,
    alt: "The team sketches and annotates a design together around the office table.",
  },
];

/** Where a film opens: its own reel once known, OSDO's profile until then. */
export const filmLink = (f: Film) => ({ href: f.reel ?? site.instagram.url, direct: !!f.reel });
