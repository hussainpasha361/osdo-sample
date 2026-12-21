import type { ImageMedia, Media, Orientation, Project, VideoMedia } from "./types";

/**
 * PROJECTS
 *
 * Source: OSDO master asset package (metadata kept in /assets/source-metadata).
 * Only supplied facts are used. Dates, areas, clients and credits stay
 * undefined until OSDO confirms them. Order here is display order within each
 * group; `group` keeps concepts and design studies apart from completed work.
 */

const PLAN_PAPER = { residential: "#e2eae1", academy: "#efe6da", workspace: "#fbebe2" };

function img(slug: string, file: string, width: number, height: number, alt: string, extra: Partial<ImageMedia> = {}): ImageMedia {
  return { kind: "image", src: `/media/projects/${slug}/${file}`, width, height, alt, status: "final", ...extra };
}

/* ---------------------------------------------------------------- KAALIYAS */
const K = "kaaliyas-steakhouse";
const kaaliyas = {
  booth: img(K, "dining-booth.webp", 1600, 2400, "A dining booth at KAALIYAS: green banquette and terrazzo table beside a fluted green planter, open shelving and a pendant light."),
  planter: img(K, "dining-planter.webp", 2400, 1600, "Dining room under linear ceiling lights, snake plants in a fluted green planter in the foreground."),
  corner: img(K, "street-corner.webp", 2000, 1333, "KAALIYAS on its street corner: a black glazed frontage with the restaurant's name and planting along the pavement."),
  entrance: img(K, "entrance.webp", 1333, 2000, "The KAALIYAS entrance, glass doors in a black frame with potted plants on either side."),
  signage: img(K, "signage.webp", 1333, 2000, "The KAALIYAS sign on the black corner façade, an OSDO plate beside it."),
  room: img(K, "dining-room.webp", 2000, 1333, "Dining tables before a brick-clad planter full of palms, panelled walls and a high window band."),
  longView: img(K, "dining-long-view.webp", 2000, 1333, "The length of the dining room: terrazzo tables, green banquettes and pendant lights beneath linear ceiling lights."),
  banquettes: img(K, "dining-banquettes.webp", 2000, 1333, "Banquettes along a panelled wall with a lit timber base, pendants overhead."),
  stair: img(K, "dining-stair.webp", 2000, 1333, "Dining room with a black steel stair rising behind green planters and open shelving."),
  screen: img(K, "dining-screen.webp", 2000, 1333, "Tables seen through a steel shelving screen with planters."),
  shelfPlanting: img(K, "shelf-planting.webp", 2000, 1333, "Shelving with ornaments above a row of snake plants, the dining room beyond."),
  shelfDetail: img(K, "shelf-detail.webp", 2000, 1333, "Rail shelving with a framed photograph and a model boat against a green wall."),
  pendants: img(K, "pendants-window.webp", 2000, 1333, "Three pendant lights under a slatted canopy before a full-height window."),
  kitchen: img(K, "open-kitchen.webp", 2000, 1333, "The open kitchen: a steel counter with a warm lit edge beneath an extraction hood."),
  counter: img(K, "counter-above.webp", 2000, 1333, "The service counter seen from the stair above."),
};

/* ------------------------------------------------------------ Bella Pizzeria */
const B = "bella-pizzeria";
const bella = {
  sign: img(B, "sign-wall.webp", 2400, 1600, "The backlit Bella Pizzeria sign on a hand-textured plaster wall, a long table set before it."),
  corner: img(B, "corner-lamps.webp", 1431, 2400, "A terrace corner at dusk: a table for four beside a green banquette, two lamps on steel posts above the lit textured wall."),
  counter: img(B, "terrace-counter.webp", 2000, 1335, "The rooftop terrace at dusk: banquettes along the lit textured wall, a timber counter and the Bella sign beyond."),
  banquette: img(B, "banquette-wall.webp", 2000, 1335, "A green banquette running along the textured wall towards the Bella sign."),
  dusk: img(B, "terrace-dusk.webp", 2000, 1335, "Tables along the terrace at dusk, lamps on steel posts and palm trees beyond the parapet."),
  blueHour: img(B, "terrace-blue-hour.webp", 2000, 1534, "The terrace at blue hour, warm cove light along the textured wall."),
  overview: img(B, "terrace-overview.webp", 2000, 1335, "The full length of the terrace at night, timber counter on the left and banquettes on the right."),
  signDusk: img(B, "sign-wall-dusk.webp", 2000, 1335, "The sign wall at dusk, a long table with cane-back chairs set before it."),
  signRoom: img(B, "sign-room.webp", 2000, 1335, "The covered dining area under the Bella sign, timber shelving and a pendant lamp."),
  signDetail: img(B, "sign-detail.webp", 2000, 1335, "The Bella Pizzeria lettering and logo on the textured wall."),
  lamps: img(B, "banquette-lamps.webp", 1335, 2000, "Looking down the terrace from a set table, lamps and lanterns along the parapet."),
  lampDetail: img(B, "lamp-detail.webp", 1200, 1800, "A lamp on a steel post against the evening sky."),
  lantern: img(B, "lantern.webp", 1200, 1800, "A three-headed street lantern at dusk."),
  table: img(B, "table-detail.webp", 1200, 1800, "A table for two by the green banquette, cane-back chairs on the brick-tile floor."),
  night: img(B, "terrace-night.webp", 1602, 2400, "A table by the green banquette at night, the textured wall lit along its top edge under a deep blue sky."),
  mural: img(B, "mural.webp", 2000, 1335, "A painted mural of a chef by the pizza oven beside the timber-framed doors."),
};
const bellaReel: VideoMedia = {
  kind: "video",
  src: `/media/projects/${B}/bella-reel.mp4`,
  poster: `/media/projects/${B}/bella-02.webp`,
  width: 380,
  height: 750,
  alt: "Short film moving through the Bella Pizzeria rooftop terrace.",
  autoplay: false,
  label: "Reel, preview cut",
  status: "provisional",
};

/* ------------------------------------------------- Residential Transformation */
const R = "residential-transformation";
const res = {
  planExisting: img(R, "01-existing-plan.webp", 1418, 1344, "Existing plan of the veranda.", { role: "plan", label: "Existing plan", paper: PLAN_PAPER.residential }),
  planProposed: img(R, "02-proposed-plan.webp", 1418, 1488, "Proposed plan of the veranda with new seating layout.", { role: "plan", label: "Proposed plan", paper: PLAN_PAPER.residential }),
  b1: img(R, "03-existing-entrance.webp", 1418, 1456, "Existing entrance before renovation.", { role: "before", label: "Existing entrance" }),
  b2: img(R, "04-existing-seating.webp", 1418, 1456, "Existing seating area before renovation.", { role: "before", label: "Existing seating" }),
  b3: img(R, "05-existing-veranda.webp", 1418, 1456, "Existing veranda before renovation.", { role: "before", label: "Existing veranda" }),
  a1: img(R, "06-renovated-entrance.webp", 1418, 1456, "Renovated entrance with timber screens, brick and wrought-iron gate.", { role: "after", label: "Renovated entrance" }),
  a2: img(R, "07-renovated-lounge.webp", 1418, 1456, "Renovated lounge with stone wall, timber battens and layered lighting.", { role: "after", label: "Renovated lounge" }),
  a3: img(R, "08-lighting-detail.webp", 1418, 1456, "Lantern wall light beside a timber-framed window.", { role: "after", label: "Lighting detail" }),
  a4: img(R, "09-timber-ceiling.webp", 1418, 1456, "Timber-lined ceiling with track lighting and a ceiling fan.", { role: "after", label: "Timber ceiling" }),
  a5: img(R, "10-brickwork-entry.webp", 1418, 1456, "Exposed brickwork beside a timber and glass door.", { role: "after", label: "Brickwork entry" }),
};

/* ------------------------------------------- Academy of Salon Science by Peng */
const A = "academy-of-salon-science-by-peng";
const academy = {
  receptionFront: img(A, "reception-front.webp", 709, 721, "Reception desk with sculpted stone front before arched display niches."),
  receptionAngle: img(A, "reception-angle.webp", 697, 802, "Reception seen at an angle beneath a slatted timber ceiling."),
  planA: img(A, "floor-plan-a.webp", 709, 676, "Floor plan, level A.", { role: "plan", label: "Plan A", paper: PLAN_PAPER.academy }),
  planB: img(A, "floor-plan-b.webp", 709, 675, "Floor plan, level B.", { role: "plan", label: "Plan B", paper: PLAN_PAPER.academy }),
  booths: img(A, "arched-booths.webp", 709, 720, "Arched glass booths with upholstered seating."),
  columnFront: img(A, "column-detail-front.webp", 709, 720, "Fluted columns flanking a planter before a wide window."),
  columnAngle: img(A, "column-detail-angle.webp", 709, 720, "Column detail with timber base and planter."),
  partition: img(A, "display-partition.webp", 709, 779, "Display partition with lit shelving and an arched niche."),
  manicure: img(A, "manicure-area.webp", 709, 779, "Manicure area below arched wall niches."),
  stone: img(A, "stone-and-greenery.webp", 709, 720, "Stone wall with a planted, carved planter."),
  styling: img(A, "styling-stations.webp", 709, 779, "Styling stations with mirrors and pendant lamps."),
  training: img(A, "training-and-staircase.webp", 709, 721, "Training area beside a floating staircase."),
  wash: img(A, "wash-stations.webp", 709, 720, "Row of wash stations under a stone splashback."),
};

/* ------------------------------------------------------- Creative Workspace */
const W = "creative-workspace";
const workspace = {
  main: img(W, "creative-workspace.webp", 1179, 1213, "Shared workspace with a long table, orange pendants and arched windows.", { role: "render" }),
  plan: img(W, "floor-plan.webp", 1179, 1466, "Floor plan of the workspace.", { role: "plan", label: "Plan", paper: PLAN_PAPER.workspace }),
  bench: img(W, "entry-bench.webp", 1179, 1212, "Entry bench with planting against timber slats.", { role: "render" }),
  meeting: img(W, "meeting-room.webp", 1179, 1235, "Meeting room with a pinboard wall and screen.", { role: "render" }),
  lounge: img(W, "studio-lounge.webp", 1179, 1212, "Lounge with a lettered feature wall and soft seating.", { role: "render" }),
};

const list: Project[] = [
  {
    slug: K,
    group: "completed",
    title: "KAALIYAS. Steakhouse",
    category: "Hospitality",
    featured: true,
    cover: kaaliyas.planter,
    media: [
      kaaliyas.planter, kaaliyas.booth, kaaliyas.corner, kaaliyas.entrance, kaaliyas.signage, kaaliyas.room, kaaliyas.longView, kaaliyas.banquettes,
      kaaliyas.stair, kaaliyas.screen, kaaliyas.shelfPlanting, kaaliyas.shelfDetail, kaaliyas.pendants, kaaliyas.kitchen, kaaliyas.counter,
    ],
    blocks: [
      { type: "chapter", label: "Street" },
      { type: "full", media: kaaliyas.corner },
      { type: "pair", media: [kaaliyas.entrance, kaaliyas.signage] },
      { type: "chapter", label: "Dining" },
      { type: "full", media: kaaliyas.room },
      { type: "inset", media: kaaliyas.booth, align: "left" },
      { type: "pair", media: [kaaliyas.longView, kaaliyas.banquettes] },
      { type: "pair", media: [kaaliyas.stair, kaaliyas.screen] },
      { type: "chapter", label: "Details" },
      { type: "trio", media: [kaaliyas.shelfPlanting, kaaliyas.shelfDetail, kaaliyas.pendants] },
      { type: "chapter", label: "Kitchen" },
      { type: "pair", media: [kaaliyas.kitchen, kaaliyas.counter] },
    ],
  },
  {
    slug: B,
    group: "completed",
    title: "Bella Pizzeria",
    category: "Hospitality",
    summary: "A rooftop dining space framed by warm lighting, textured walls, timber and green seating.",
    featured: true,
    cover: bella.sign,
    media: [
      bella.sign, bella.corner, bella.counter, bella.banquette, bella.dusk, bella.blueHour, bella.overview, bella.signDusk, bella.signRoom,
      bella.signDetail, bella.lamps, bella.lampDetail, bella.lantern, bella.table, bella.night, bella.mural, bellaReel,
    ],
    blocks: [
      { type: "text", text: "A rooftop dining space framed by warm lighting, textured walls, timber and green seating." },
      { type: "chapter", label: "Terrace" },
      { type: "full", media: bella.counter },
      { type: "pair", media: [bella.corner, bella.lamps] },
      { type: "full", media: bella.blueHour },
      { type: "inset", media: bella.night, align: "left" },
      { type: "pair", media: [bella.dusk, bella.banquette] },
      { type: "full", media: bella.overview },
      { type: "chapter", label: "Sign wall" },
      { type: "full", media: bella.signDusk },
      { type: "pair", media: [bella.signRoom, bella.signDetail] },
      { type: "chapter", label: "Details" },
      { type: "trio", media: [bella.lampDetail, bella.lantern, bella.table] },
      { type: "inset", media: bella.mural, align: "right" },
      { type: "video", media: bellaReel },
    ],
  },
  {
    slug: R,
    group: "completed",
    title: "Residential Transformation",
    titleNote: "Working title",
    category: "Residential renovation",
    location: "Karachi, Pakistan",
    summary: "An existing veranda reimagined as a warm seating area with timber detailing, exposed brick, stone and layered lighting.",
    featured: true,
    cover: res.a2,
    media: [res.a2, res.planExisting, res.planProposed, res.b1, res.b2, res.b3, res.a1, res.a3, res.a4, res.a5],
    transformation: {
      plans: [res.planExisting, res.planProposed],
      before: [res.b1, res.b2, res.b3],
      after: [res.a1, res.a2, res.a3, res.a4, res.a5],
    },
  },
  {
    slug: A,
    group: "study",
    title: "Academy of Salon Science by Peng",
    category: "Commercial interiors, education",
    location: "Karachi, Pakistan",
    status: "Completion to be confirmed",
    mediaNote: "Design visualisations",
    cover: academy.receptionFront,
    media: [
      academy.receptionFront,
      academy.planA,
      academy.planB,
      academy.receptionAngle,
      academy.booths,
      academy.columnFront,
      academy.columnAngle,
      academy.partition,
      academy.manicure,
      academy.stone,
      academy.styling,
      academy.training,
      academy.wash,
    ],
  },
  {
    slug: W,
    group: "study",
    title: "Creative Workspace",
    titleNote: "Working title",
    category: "Concept",
    status: "Sample render, not built work",
    mediaNote: "Rendered visualisations",
    cover: workspace.main,
    media: [workspace.main, workspace.plan, workspace.bench, workspace.meeting, workspace.lounge],
  },
];

/** Numbers run within each group: Completed 01–03, Studies 01–02. */
export const projects: Project[] = list.map((p) => {
  const group = list.filter((q) => q.group === p.group);
  return { ...p, number: p.number ?? String(group.indexOf(p) + 1).padStart(2, "0") };
});

export const completedProjects = projects.filter((p) => p.group === "completed");
export const studies = projects.filter((p) => p.group === "study");
export const featuredProjects = completedProjects.filter((p) => p.featured);
export const flagship = projects.find((p) => p.slug === K)!;

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function groupOf(p: Project) {
  return p.group === "completed" ? completedProjects : studies;
}

/** Previous and next within the project's own group, wrapping around. */
export function getNeighbours(slug: string) {
  const p = getProject(slug)!;
  const g = groupOf(p);
  const i = g.indexOf(p);
  return { prev: g[(i - 1 + g.length) % g.length], next: g[(i + 1) % g.length] };
}

export function orientationOf(m: Media): Orientation {
  const r = m.width / m.height;
  if (r > 1.1) return "landscape";
  if (r < 0.9) return "portrait";
  return "square";
}

/** Media below this width is never shown edge to edge. */
export const FULL_BLEED_MIN = 1600;

export const residentialMedia = res;
