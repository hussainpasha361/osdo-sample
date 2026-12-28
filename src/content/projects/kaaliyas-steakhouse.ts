import type { Project } from "../types";
import { img } from "./photo";

const K = "kaaliyas-steakhouse";
const kaaliyas = {
  booth: img(K, "dining-booth.webp", 1600, 2400, "A dining booth at KAALIYAS: green banquette and terrazzo table beside a fluted green planter, open shelving and a pendant light."),
  planter: img(K, "dining-planter.webp", 2400, 1600, "Dining room under linear ceiling lights, snake plants in a fluted green planter in the foreground."),
  corner: img(K, "street-frontage.webp", 1888, 1258, "KAALIYAS on its street corner: a black glazed frontage with the restaurant's name and planting along the pavement."),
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

export const kaaliyasSteakhouse: Project = {
  slug: K,
  group: "completed",
  kind: "restaurant",
  title: "KAALIYAS. Steakhouse",
  category: "Hospitality",
  cover: kaaliyas.banquettes,
  hero: kaaliyas.booth,
  heroWith: [kaaliyas.corner, kaaliyas.shelfDetail],
  detail: kaaliyas.signage,
  more: [kaaliyas.kitchen, kaaliyas.room],
  media: [
    kaaliyas.planter, kaaliyas.corner, kaaliyas.entrance, kaaliyas.signage, kaaliyas.room, kaaliyas.booth, kaaliyas.longView, kaaliyas.banquettes,
    kaaliyas.stair, kaaliyas.screen, kaaliyas.kitchen, kaaliyas.counter, kaaliyas.shelfPlanting, kaaliyas.shelfDetail, kaaliyas.pendants,
  ],
  // from the street, through the dining room and the kitchen, to the details
  blocks: [
    { type: "chapter", label: "Street" },
    { type: "full", media: kaaliyas.corner },
    { type: "pair", media: [kaaliyas.entrance, kaaliyas.signage] },
    { type: "chapter", label: "Dining" },
    { type: "full", media: kaaliyas.room },
    { type: "pair", media: [kaaliyas.booth, kaaliyas.longView] },
    { type: "full", media: kaaliyas.planter },
    { type: "pair", media: [kaaliyas.stair, kaaliyas.screen] },
    { type: "chapter", label: "Kitchen" },
    { type: "pair", media: [kaaliyas.kitchen, kaaliyas.counter] },
    { type: "chapter", label: "Details" },
    { type: "trio", media: [kaaliyas.shelfPlanting, kaaliyas.shelfDetail, kaaliyas.pendants] },
  ],
};
