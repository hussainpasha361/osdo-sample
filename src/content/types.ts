/**
 * Content model. Every component reads from these shapes, so swapping
 * placeholders for real OSDO assets is a data change, not a design change.
 */

export type Orientation = "portrait" | "landscape" | "square";

/** Tones used by generated placeholder plates (see components/media/Placeholder). */
export type PlateTone = "stone" | "timber" | "olive" | "ivory" | "charcoal" | "orange";
export type PlateDrawing = "plan" | "section" | "elevation" | "axo" | "detail" | "site";

type MediaBase = {
  /** Intrinsic size, used for aspect ratio and to prevent layout shift. */
  width: number;
  height: number;
  alt: string;
  caption?: string;
  /** Object position for crops, e.g. "50% 30%". */
  focus?: string;
  /**
   * Provenance flag. `placeholder` = generated plate, `temporary` = stand-in
   * imagery that is not confirmed OSDO work, `provisional` = genuine OSDO
   * material awaiting a higher-quality original, `final` = approved.
   */
  status: "placeholder" | "temporary" | "provisional" | "final";
  /** What the image is, when it matters to the layout or its label. */
  role?: "plan" | "before" | "after" | "render";
  /** Short visible label, e.g. "Existing plan". Shown as an annotation. */
  label?: string;
  /** Paper colour behind drawings shown with object-fit: contain. */
  paper?: string;
};

export type ImageMedia = MediaBase & { kind: "image"; src: string };
export type PlaceholderMedia = MediaBase & {
  kind: "placeholder";
  tone: PlateTone;
  drawing: PlateDrawing;
  /** Text printed on the plate so placeholders are unmistakable in review. */
  label: string;
};

export type Media = ImageMedia | PlaceholderMedia;

/**
 * Optional explicit layout for a project page. When omitted, the page composes
 * a layout automatically from the media orientations (lib/compose.ts).
 */
export type ProjectBlock =
  | { type: "full"; media: Media }
  | { type: "inset"; media: Media; align?: "left" | "right" }
  | { type: "pair"; media: [Media, Media] }
  | { type: "trio"; media: [Media, Media, Media] }
  | { type: "drawing"; media: Media; note?: string }
  | { type: "plans"; media: Media[]; note?: string }
  | { type: "chapter"; label: string; count?: number }
  | { type: "text"; text: string };

/** What a project is; the catalogue's filters are made from the kinds in use. */
export type ProjectKind = "restaurant" | "residential" | "commercial" | "office" | "religious";

export type Project = {
  slug: string;
  /** False keeps a project off the site until its material is confirmed. */
  published?: boolean;
  /** Completed work, or concepts and design studies (kept separate). */
  group: "completed" | "study";
  kind: ProjectKind;
  /** Display number, e.g. "01". Derived from order when omitted. */
  number?: string;
  title: string;
  /** Short facts. Leave undefined until OSDO confirms them; nothing is invented. */
  category?: string;
  location?: string;
  year?: string;
  area?: string;
  credits?: { label: string; value: string }[];
  /** One or two sentences at most. Optional. */
  summary?: string;
  /** Status line where completion is not confirmed, e.g. "Completion to be confirmed". */
  status?: string;
  /** How the imagery was made, e.g. "Rendered visualisations". Shown wherever the project appears. */
  mediaNote?: string;
  /** Set when the title is a working title. */
  titleNote?: string;
  /**
   * Before-and-after projects: plans and photograph sets presented as
   * separate, labelled chapters (camera angles differ, so no slider).
   */
  transformation?: { plans: [Media, Media]; before: Media[]; after: Media[] };
  /** The catalogue's photograph, and the one the project's page opens with. */
  cover: Media;
  /** The photograph shown when the project is chosen in the homepage hero. Projects without one are not listed there. */
  hero?: ImageMedia;
  /** Two more photographs of the same shape as each other, stacked beside the hero photograph from tablets up. */
  heroWith?: [ImageMedia, ImageMedia];
  /** An upright photograph that hangs beside the cover on the homepage. */
  detail?: ImageMedia;
  /** Two wide photographs in a row below them. */
  more?: ImageMedia[];
  /** All project media in preferred order. */
  media: Media[];
  /** Optional hand-authored layout; overrides the automatic composition. */
  blocks?: ProjectBlock[];
  /*
   * Modular project page sections. Each renders only when supplied by OSDO;
   * none may be written on OSDO's behalf.
   */
  /** Overview paragraph(s). Falls back to `summary`. */
  overview?: string[];
  /** The client's brief, in OSDO's words. */
  brief?: string;
  /** OSDO's design approach for this project. */
  approach?: string;
  /** Principal materials, e.g. ["Terracotta plaster", "Brushed steel"]. */
  materials?: string[];
  /** Drawings to show in their own chapter (plans, sections, sketches). */
  drawings?: Media[];
  /** Slugs of related projects, the next one first; without them the catalogue's order is followed. */
  related?: string[];
  isPlaceholder?: boolean;
};

/** Line drawing aligned to a photograph, in the photo's pixel coordinates. */
export type Drawing = {
  width: number;
  height: number;
  /** Primary linework, drawn first. */
  lines: string[];
  /** Hidden / construction lines, drawn dashed. */
  hidden?: string[];
  /** Organic linework (planting, soft furnishings), drawn lighter. */
  soft?: string[];
  /** Grid references and datums extending past the frame. */
  grid?: { axis: "x" | "y"; at: number; label: string }[];
  /** Point annotations, shown as small markers with a word. */
  notes?: { x: number; y: number; label: string }[];
};
