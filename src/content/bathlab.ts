import type { ImageMedia } from "./types";
import { BL } from "@/lib/palette";

/**
 * BATHLAB BY OSDO
 *
 * Content for the BathLab microsite (/bathlab). BathLab is a new venture
 * with no completed projects. Its imagery is supplied by BathLab: generated
 * concept visualisations, a sheet of ink sketches and a before/after concept
 * film. Every render and the film are shown as design concepts, never as
 * completed work. Copy follows the brief and stays provisional until
 * BathLab confirms it (especially the process).
 */

export const bathlab = {
  name: "BathLab",
  byline: "by OSDO",
  blue: BL.blue,
  summary: "BathLab by OSDO is an initiative dedicated to rethinking bathrooms through design, renovation and material innovation.",
  headline: ["Bathrooms,", "reimagined."],
  /** Contact details are OSDO's until BathLab has its own; null hides them. */
  email: null as string | null,
};

const img = (src: string, width: number, height: number, alt: string): ImageMedia => ({ kind: "image", src, width, height, alt, status: "final" });

/** The hero visual supplied by BathLab (it carries the BathLab logo). */
export const bathlabHero = img(
  "/media/bathlab/hero.webp",
  1448,
  1086,
  "Design concept: a bright bathroom with a freestanding bath, stone vanity and walk-in shower, overlaid with blue line drawing"
);

export const bathlabNav = [
  { href: "#what-we-do", label: "What We Do" },
  { href: "#sketch-to-space", label: "Sketch to Space" },
  { href: "#transformation", label: "Transformation" },
  { href: "#concepts", label: "Concepts" },
  { href: "#materials", label: "Material Lab" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export const whatWeDo = [
  { key: "renovation", title: "Bathroom renovation", line: "Existing bathrooms, rethought and rebuilt." },
  { key: "new", title: "New bathroom design", line: "Bathrooms designed from scratch." },
  { key: "space", title: "Spatial improvement", line: "Better layouts from the same footprint." },
  { key: "materials", title: "Material & design innovation", line: "Surfaces, fittings and finishes explored." },
] as const;

/** Ink sketches cut from BathLab's sketch sheet (their handwritten labels are part of the drawing). */
export const sketches = {
  bath: img("/media/bathlab/sketch/bath.webp", 1440, 1198, "Ink sketch of a freestanding bathtub with a towel over its rim"),
  basin: img("/media/bathlab/sketch/basin.webp", 1040, 810, "Ink sketch of a basin mixer beside a round vessel basin"),
  shower: img("/media/bathlab/sketch/shower.webp", 1078, 1050, "Ink sketch of a rain shower head and a shower control"),
  mirror: img("/media/bathlab/sketch/mirror.webp", 836, 648, "Ink sketch of an arched mirror"),
  light: img("/media/bathlab/sketch/light.webp", 420, 626, "Ink sketch of a globe wall light"),
};

/**
 * Sketch to space: one concept render and an ink-sketch version of it (made
 * from the render, in the style of BathLab's sketch sheet) for the scroll
 * transition.
 */
export const sketchToSpace = {
  sketch: img("/media/bathlab/concept-light-sketch.webp", 1199, 1312, "The same bathroom drawn in blue ink: freestanding bath, rain shower and stone vanity"),
  render: img("/media/bathlab/concept-light.webp", 1199, 1312, "Design concept: freestanding bath beneath a window, rain shower and stone vanity"),
};

/** The before/after concept film. */
export const transformation = {
  src: "/media/bathlab/transformation.mp4",
  poster: "/media/bathlab/transformation-poster.webp",
  width: 1600,
  height: 900,
  alt: "Concept film: an existing bathroom, annotated, beside the same room redrawn and rendered as a new design",
};

export type Concept = { slug: string; title: string; line: string; image: ImageMedia };

/** Design concepts (generated visualisations supplied by BathLab). Not completed projects. */
export const concepts: Concept[] = [
  {
    slug: "stone-and-oak",
    title: "Stone and oak",
    line: "Walk-in shower, backlit mirror, stone basin, fluted tile and a floating oak vanity.",
    image: img("/media/bathlab/concept-oak.webp", 1199, 1312, "Design concept: walk-in shower, backlit mirror and stone basin on a floating oak vanity, annotated in blue"),
  },
  {
    slug: "light-and-calm",
    title: "Light and calm",
    line: "A freestanding bath under a garden window, rain shower, ceramic tile and natural stone.",
    image: img("/media/bathlab/concept-light.webp", 1199, 1312, "Design concept: freestanding bath beneath a window, rain shower and stone vanity, annotated in blue"),
  },
  {
    slug: "green-tile",
    title: "Green tile",
    line: "Vertical green tile, a recessed niche, stone basin, oak vanity and warm wall lights.",
    image: img("/media/bathlab/concept-green.webp", 1199, 1312, "Design concept: green tiled walk-in shower, round backlit mirror and stone basin on an oak vanity, annotated in blue"),
  },
];

/** The steamed-up mirror: one of the concepts, cropped to the room (x, y, width, height as shares of the picture). */
export const mirror = {
  image: concepts[2].image,
  crop: [0.065, 0.1, 0.88, 0.449] as [number, number, number, number],
};

export type Material = { key: string; label: string; line: string; image: ImageMedia };

/** Materials, drawn in ink on the sketch sheet. */
export const materials: Material[] = [
  { key: "tile", label: "Glazed tile", line: "Colour, gloss and pattern, easy to wipe clean.", image: img("/media/bathlab/sketch/swatch-tile.webp", 574, 320, "Ink sketch of a glazed tile grid") },
  { key: "stone", label: "Natural stone", line: "Travertine and honed stone; no two slabs match.", image: img("/media/bathlab/sketch/swatch-stone.webp", 518, 280, "Ink sketch of a travertine stone swatch") },
  { key: "timber", label: "Timber", line: "Warm, water-resistant oak for vanities and joinery.", image: img("/media/bathlab/sketch/swatch-timber.webp", 518, 260, "Ink sketch of an oak timber swatch") },
  { key: "terrazzo", label: "Terrazzo", line: "Chips of stone set in a smooth, durable ground.", image: img("/media/bathlab/sketch/swatch-terrazzo.webp", 518, 260, "Ink sketch of a terrazzo swatch") },
];

/**
 * Provisional until BathLab confirms its process. No timelines or guarantees.
 */
export const processSteps = [
  { title: "Understand the space", line: "Measure, photograph and listen." },
  { title: "Explore ideas", line: "Sketches, layouts and references." },
  { title: "Develop the design", line: "Drawings for the layout, fittings and finishes." },
  { title: "Select materials", line: "Tiles, stone, fittings and finishes." },
  { title: "Bring it to life", line: "The room built to the drawings." },
];

export const inquiryTypes = ["Bathroom renovation", "New bathroom design", "Not sure yet"] as const;
