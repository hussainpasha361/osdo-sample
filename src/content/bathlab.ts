import type { ImageMedia } from "./types";

/**
 * BATHLAB BY OSDO
 *
 * Content for the BathLab microsite (/bathlab). BathLab is a new venture with
 * no completed projects and no project drawings, so the site shows none: it
 * introduces what BathLab does, the directions and materials it works with,
 * and how to start. Copy follows the brief and stays provisional until
 * BathLab confirms it (especially the process).
 *
 * Optional mood images can be added later (see docs/bathlab-asset-manifest.md);
 * the design is complete without them.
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

/**
 * BathLab's colours: the logo blue leads, with the colours of glazed tile
 * around it. Text colours are chosen per surface for legible contrast.
 */
export const bathlabPalette = {
  blue: "#3274E2",
  sun: "#FFC83D",
  coral: "#FF6B4A",
  mint: "#7FD8B6",
  blush: "#F8C7D1",
  navy: "#14224D",
  paper: "#FBF8F1",
} as const;

/** Tile motifs used by the hero wall, the gateway and the homepage panel. */
export type TileMotif = "circle" | "quarter" | "arch" | "half" | "stripes" | "dot" | "plain" | "diamond";
export type Tile = { bg: keyof typeof bathlabPalette; fg: keyof typeof bathlabPalette; motif: TileMotif; turn?: 0 | 90 | 180 | 270 };

/** The hero's tile wall, 4 × 4, read left to right, top to bottom. */
export const heroTiles: Tile[] = [
  { bg: "sun", fg: "coral", motif: "quarter", turn: 0 },
  { bg: "paper", fg: "blue", motif: "circle" },
  { bg: "coral", fg: "blush", motif: "arch" },
  { bg: "mint", fg: "navy", motif: "stripes", turn: 90 },
  { bg: "navy", fg: "sun", motif: "half", turn: 90 },
  { bg: "blush", fg: "coral", motif: "dot" },
  { bg: "sun", fg: "blue", motif: "diamond" },
  { bg: "paper", fg: "coral", motif: "quarter", turn: 180 },
  { bg: "mint", fg: "paper", motif: "circle" },
  { bg: "coral", fg: "sun", motif: "quarter", turn: 270 },
  { bg: "paper", fg: "mint", motif: "arch", turn: 180 },
  { bg: "navy", fg: "blush", motif: "dot" },
  { bg: "blush", fg: "blue", motif: "half", turn: 0 },
  { bg: "sun", fg: "navy", motif: "stripes" },
  { bg: "navy", fg: "mint", motif: "quarter", turn: 90 },
  { bg: "coral", fg: "paper", motif: "circle" },
];

export const bathlabNav = [
  { href: "#what-we-do", label: "What We Do" },
  { href: "#directions", label: "Directions" },
  { href: "#materials", label: "Materials" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export const whatWeDo = [
  { key: "renovation", title: "Bathroom renovation", line: "Existing bathrooms, rethought and rebuilt.", color: "coral", motif: "quarter" },
  { key: "new", title: "New bathroom design", line: "Bathrooms designed from the very start.", color: "sun", motif: "arch" },
  { key: "space", title: "Spatial improvement", line: "Better layouts from the same footprint.", color: "mint", motif: "half" },
  { key: "materials", title: "Material & design innovation", line: "Surfaces, fittings and finishes explored.", color: "blush", motif: "circle" },
] as const;

export type Direction = {
  slug: string;
  title: string;
  /** One line on the direction. */
  line: string;
  /** The direction's palette, shown as swatches. */
  swatches: string[];
  /** Optional mood image (not a project photo). */
  image: ImageMedia | null;
};

/** Design directions a bathroom can start from (the brief's four editions). Ideas, not past projects. */
export const directions: Direction[] = [
  { slug: "blue", title: "The Blue Edition", line: "Glazed blue tile, white sanitaryware, brushed nickel.", swatches: ["#3274E2", "#8DB4F2", "#FBF8F1", "#C9CED6"], image: null },
  { slug: "stone", title: "The Stone Edition", line: "Honed natural stone, a carved basin, warm light.", swatches: ["#B9AE9C", "#E3DACB", "#8C7B66", "#F3EEE6"], image: null },
  { slug: "industrial", title: "The Industrial Edition", line: "Concrete, black steel and exposed pipework.", swatches: ["#5F6366", "#A9ACAD", "#1D1F21", "#C8793F"], image: null },
  { slug: "compact", title: "The Compact Edition", line: "A small footprint, planned to the centimetre.", swatches: ["#D9C2A3", "#F4EDE3", "#7FD8B6", "#FFC83D"], image: null },
];

export type Material = { key: string; label: string; line: string; image: ImageMedia | null };

/** Surfaces BathLab works with, shown as material samples. */
export const materials: Material[] = [
  { key: "ceramic", label: "Ceramic", line: "Glazed tile in any colour, gloss or matt.", image: null },
  { key: "stone", label: "Natural stone", line: "Honed or brushed, every slab unique.", image: null },
  { key: "terrazzo", label: "Terrazzo", line: "Chips of stone and glass set in a smooth ground.", image: null },
  { key: "glass", label: "Glass", line: "Screens, blocks and mosaics that carry light.", image: null },
  { key: "metal", label: "Brushed metal", line: "Fittings and trims in steel, brass and nickel.", image: null },
  { key: "timber", label: "Timber", line: "Warm, water-resistant joinery and slats.", image: null },
];

/** Provisional until BathLab confirms its process. No timelines or guarantees. */
export const processSteps = [
  { title: "Understand the space", line: "Measure, photograph and listen." },
  { title: "Explore ideas", line: "Layouts, references and directions." },
  { title: "Develop the design", line: "Every detail resolved before work starts." },
  { title: "Select materials", line: "Tiles, stone, fittings and finishes." },
  { title: "Bring it to life", line: "From the plan to the finished room." },
];

export const inquiryTypes = ["Bathroom renovation", "New bathroom design", "Not sure yet"] as const;
