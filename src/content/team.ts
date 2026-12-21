import type { ImageMedia } from "./types";

/**
 * MEET THE TEAM
 *
 * Portraits and names as supplied by OSDO (Drive folder "OSDO Team"). Nothing
 * here may be invented: no titles, biographies or generated portraits. Add a
 * `role` or `bio` only when OSDO supplies one. The layout adapts to any team size.
 */
export type TeamMember = {
  name: string;
  role?: string;
  /** Optional short line; leave out unless supplied. */
  bio?: string;
  portrait?: ImageMedia;
  founder?: boolean;
};

const portrait = (file: string, width: number, height: number, name: string): ImageMedia => ({
  kind: "image",
  src: `/media/team/${file}`,
  width,
  height,
  alt: `Black-and-white portrait of ${name}.`,
  focus: "50% 30%",
  status: "final",
});

export const team: TeamMember[] = [
  { name: "Muhammad Ovais Kashif", portrait: portrait("ovais.webp", 912, 912, "Muhammad Ovais Kashif") },
  { name: "Shahzad Aziz", portrait: portrait("shehzad.webp", 826, 895, "Shahzad Aziz") },
];

/** Optional collective photograph, shown above the portraits. None supplied yet. */
export const teamPhoto: ImageMedia | null = null;
