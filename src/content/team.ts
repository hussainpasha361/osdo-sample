import type { ImageMedia } from "./types";

/**
 * MEET THE ARCHITECTS
 *
 * Names, portraits and the role as supplied by OSDO. Nothing here may be
 * invented: no qualifications, biographies or generated portraits. The cut-outs
 * are the supplied studio portraits with only their white backdrop removed,
 * scaled so that both stand at the same height with their eyes on one line; the
 * originals (ovais.webp, shehzad.webp) are kept beside them.
 */
export type Architect = { name: string; role: string; portrait: ImageMedia };

const portrait = (file: string, name: string): ImageMedia => ({
  kind: "image",
  src: `/media/team/${file}`,
  width: 900,
  height: 748,
  alt: `Black-and-white portrait of ${name}.`,
  status: "final",
});

export const architects: Architect[] = [
  { name: "Muhammad Ovais Kashif", role: "Architect", portrait: portrait("ovais-cut.webp", "Muhammad Ovais Kashif") },
  { name: "Shahzad Aziz", role: "Architect", portrait: portrait("shehzad-cut.webp", "Shahzad Aziz") },
];
