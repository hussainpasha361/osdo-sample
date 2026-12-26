import { projects } from "./projects";
import type { ImageMedia } from "./types";

/**
 * One evening at Bella Pizzeria. The photographs were all taken on the same
 * evening while the light went; the times are the camera's own, read from the
 * photograph files (minutes past midnight).
 */
const bella = projects.find((p) => p.slug === "bella-pizzeria")!;
const shot = (file: string, h: number, m: number) => ({
  media: bella.media.find((x) => x.kind === "image" && x.src.endsWith(file)) as ImageMedia,
  at: h * 60 + m,
});

export const evening = {
  slug: bella.slug,
  shots: [shot("terrace-counter.webp", 17, 42), shot("terrace-dusk.webp", 17, 43), shot("terrace-blue-hour.webp", 18, 3), shot("sign-room.webp", 18, 7)],
};
