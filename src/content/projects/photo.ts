import type { ImageMedia } from "../types";

/** One of a project's own images, kept in /public/media/projects/<slug>/. */
export function img(slug: string, file: string, width: number, height: number, alt: string, extra: Partial<ImageMedia> = {}): ImageMedia {
  return { kind: "image", src: `/media/projects/${slug}/${file}`, width, height, alt, status: "final", ...extra };
}
