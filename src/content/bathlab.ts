import type { ImageMedia } from "./types";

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
  blue: "#3274E2",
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
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export const whatWeDo = [
  { key: "renovation", title: "Bathroom renovation", line: "Existing bathrooms, rethought and rebuilt." },
  { key: "new", title: "New bathroom design", line: "Bathrooms designed from the very start." },
  { key: "space", title: "Spatial improvement", line: "Better layouts from the same footprint." },
  { key: "materials", title: "Material & design innovation", line: "Surfaces, fittings and finishes explored." },
] as const;

/** Ink sketches cut from BathLab's sketch sheet (their handwritten labels are part of the drawing). */
export const sketches = {
  bath: img("/media/bathlab/sketch/bath.webp", 720, 599, "Ink sketch of a freestanding bathtub with a towel over its rim"),
  basin: img("/media/bathlab/sketch/basin.webp", 520, 405, "Ink sketch of a basin mixer beside a round vessel basin"),
  shower: img("/media/bathlab/sketch/shower.webp", 539, 525, "Ink sketch of a rain shower head and a shower control"),
  mirror: img("/media/bathlab/sketch/mirror.webp", 418, 324, "Ink sketch of an arched mirror"),
  light: img("/media/bathlab/sketch/light.webp", 210, 313, "Ink sketch of a globe wall light"),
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

export type Material = { key: string; label: string; line: string; image: ImageMedia };

/** Materials, drawn in ink on the sketch sheet. */
export const materials: Material[] = [
  { key: "tile", label: "Glazed tile", line: "Colour, gloss and pattern on the walls that work hardest.", image: img("/media/bathlab/sketch/swatch-tile.webp", 287, 160, "Ink sketch of a glazed tile grid") },
  { key: "stone", label: "Natural stone", line: "Travertine and honed stone, every slab its own.", image: img("/media/bathlab/sketch/swatch-stone.webp", 259, 140, "Ink sketch of a travertine stone swatch") },
  { key: "timber", label: "Timber", line: "Warm, water-resistant oak for vanities and joinery.", image: img("/media/bathlab/sketch/swatch-timber.webp", 259, 130, "Ink sketch of an oak timber swatch") },
  { key: "terrazzo", label: "Terrazzo", line: "Chips of stone set in a smooth, durable ground.", image: img("/media/bathlab/sketch/swatch-terrazzo.webp", 259, 130, "Ink sketch of a terrazzo swatch") },
];

/**
 * Provisional until BathLab confirms its process. No timelines or guarantees.
 * Each step shows a frame from the concept film: the same bathroom read,
 * reimagined, drawn, given its materials, and finished.
 */
export const processSteps = [
  { title: "Understand the space", line: "Measure, photograph and listen.", image: img("/media/bathlab/process/understand.webp", 640, 720, "Sketch of an existing bathroom annotated with what isn't working") },
  { title: "Explore ideas", line: "Sketches, layouts and references.", image: img("/media/bathlab/process/explore.webp", 640, 720, "First ideas noted on paper: rain shower, large backlit mirror, stone finish") },
  { title: "Develop the design", line: "Every detail resolved before work starts.", image: img("/media/bathlab/process/develop.webp", 640, 720, "Line drawing of the redesigned bathroom") },
  { title: "Select materials", line: "Tiles, stone, fittings and finishes.", image: img("/media/bathlab/process/materials.webp", 640, 720, "The drawing being washed with stone, timber and warm light") },
  { title: "Bring it to life", line: "From the sketch to the finished room.", image: img("/media/bathlab/process/life.webp", 640, 720, "Design concept: the finished bathroom") },
];

export const inquiryTypes = ["Bathroom renovation", "New bathroom design", "Not sure yet"] as const;
