import type { ImageMedia } from "./types";

/**
 * BATHLAB BY OSDO
 *
 * Content for the BathLab microsite (/bathlab). BathLab is a new venture with
 * no completed projects yet: every concept, transformation and material
 * study here is a design concept and is labelled as such. Copy follows the
 * brief's direction and stays provisional until BathLab confirms it
 * (especially the process). Nothing here is a completed client project.
 *
 * Images are `null` until the generated assets arrive (see
 * docs/bathlab-asset-manifest.md for each file's exact requirements); the
 * interface shows a labelled illustrated placeholder in their place.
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

export const bathlabNav = [
  { href: "#concepts", label: "Concepts" },
  { href: "#what-we-do", label: "What We Do" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

/** Hero: the same bathroom as a sketch and as a space (matching render). */
export const bathlabHero = {
  /** Supplied illustration replaces the built-in SVG sketch when set. */
  sketch: null as ImageMedia | null,
  space: null as ImageMedia | null,
};

export const whatWeDo = [
  { key: "renovation", title: "Bathroom renovation", line: "Existing bathrooms, rethought and rebuilt." },
  { key: "new", title: "New bathroom design", line: "Bathrooms designed from the first sketch." },
  { key: "space", title: "Spatial improvement", line: "Better layouts from the same footprint." },
  { key: "materials", title: "Material & design innovation", line: "Surfaces, fittings and finishes explored." },
] as const;

export type Concept = {
  slug: string;
  title: string;
  /** One line on the direction. */
  line: string;
  /** Palette hint for the placeholder plate until the render arrives. */
  tones: [string, string];
  image: ImageMedia | null;
};

/** Provisional concept labels from the brief, not completed projects. */
export const concepts: Concept[] = [
  { slug: "blue", title: "The Blue Edition", line: "Glazed blue tile, white sanitaryware, brushed nickel.", tones: ["#3274E2", "#DDE8F9"], image: null },
  { slug: "stone", title: "The Stone Edition", line: "Honed natural stone, a carved basin, warm light.", tones: ["#B9AE9C", "#E9E3D8"], image: null },
  { slug: "industrial", title: "The Industrial Edition", line: "Concrete, black steel and exposed pipework.", tones: ["#5F6366", "#C9CBCB"], image: null },
  { slug: "compact", title: "The Compact Edition", line: "A small footprint, planned to the centimetre.", tones: ["#D9C2A3", "#F4EDE3"], image: null },
];

/** Conceptual before/after pairs. Never presented as client work. */
export const transformations = [
  {
    slug: "concept-01",
    title: "Concept transformation 01",
    note: "Conceptual example: an existing bathroom and a proposed redesign.",
    before: null as ImageMedia | null,
    after: null as ImageMedia | null,
  },
];

export type Material = { key: string; label: string; swatch: string; image: ImageMedia | null };

/** One bathroom in different materials (images to be supplied). */
export const materials: Material[] = [
  { key: "ceramic", label: "Ceramic", swatch: "#E8EEF6", image: null },
  { key: "stone", label: "Natural stone", swatch: "#CFC5B4", image: null },
  { key: "terrazzo", label: "Terrazzo", swatch: "#E6DED3", image: null },
  { key: "glass", label: "Glass", swatch: "#CFE3E8", image: null },
  { key: "metal", label: "Brushed metal", swatch: "#B9BCBF", image: null },
  { key: "timber", label: "Timber", swatch: "#C49A6C", image: null },
];

/** Provisional until BathLab confirms its process. No timelines or guarantees. */
export const processSteps = [
  { title: "Understand the space", line: "Measure, photograph and listen." },
  { title: "Explore ideas", line: "Sketches, layouts and references." },
  { title: "Develop the design", line: "Drawings that resolve every detail." },
  { title: "Select materials", line: "Tiles, stone, fittings and finishes." },
  { title: "Bring the design to life", line: "From drawing to finished room." },
];

export const inquiryTypes = ["Bathroom renovation", "New bathroom design", "Not sure yet"] as const;
