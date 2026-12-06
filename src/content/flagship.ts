import type { Drawing, ImageMedia } from "./types";
import { getProject } from "./projects";
import { kaaliyasKitchenDrawing } from "./drawings/kaaliyas-kitchen";
import { bellaTerraceDrawing } from "./drawings/bella-terrace";
import { pengColumnDrawing } from "./drawings/peng-column";
import { residentialEntranceDrawing } from "./drawings/residential-entrance";

/**
 * FLAGSHIP PROJECTS
 *
 * The four projects that open the homepage, each as a photograph with a line
 * drawing traced over it in the image's own pixel space. Order is display
 * order; KAALIYAS leads. Replace a photo and its drawing together.
 *
 * Provenance (internal): the KAALIYAS image is AI-enhanced from OSDO's
 * material; the Peng images are design visualisations, labelled as such
 * wherever they appear. Drawings are illustrative tracings, not survey drawings.
 */
export type FlagshipPanel = { slug: string; photo: ImageMedia; drawing: Drawing };

const photo = (slug: string, file: string) => {
  const p = getProject(slug);
  const m = p?.media.find((x) => x.kind === "image" && x.src.endsWith(file));
  if (!p || !m || m.kind !== "image") throw new Error(`Flagship image not found: ${slug}/${file}`);
  return m;
};

export const flagshipPanels: FlagshipPanel[] = [
  { slug: "kaaliyas-steakhouse", photo: photo("kaaliyas-steakhouse", "open-kitchen.webp"), drawing: kaaliyasKitchenDrawing },
  { slug: "bella-pizzeria", photo: photo("bella-pizzeria", "bella-02.webp"), drawing: bellaTerraceDrawing },
  { slug: "academy-of-salon-science-by-peng", photo: photo("academy-of-salon-science-by-peng", "column-detail-front.webp"), drawing: pengColumnDrawing },
  { slug: "residential-transformation", photo: photo("residential-transformation", "06-renovated-entrance.webp"), drawing: residentialEntranceDrawing },
];
