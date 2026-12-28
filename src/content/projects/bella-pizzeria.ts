import type { Project } from "../types";
import { img } from "./photo";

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

export const bellaPizzeria: Project = {
  slug: B,
  group: "completed",
  kind: "restaurant",
  title: "Bella Pizzeria",
  category: "Hospitality",
  summary: "A rooftop dining space framed by warm lighting, textured walls, timber and green seating.",
  cover: bella.counter,
  hero: bella.corner,
  heroWith: [bella.signDetail, bella.dusk],
  detail: bella.night,
  more: [bella.sign, bella.mural],
  media: [
    bella.counter, bella.dusk, bella.corner, bella.lamps, bella.night, bella.blueHour, bella.banquette, bella.overview, bella.sign, bella.signDusk,
    bella.signRoom, bella.lampDetail, bella.lantern, bella.table, bella.signDetail, bella.mural,
  ],
  // the terrace from end to end, then the sign wall, then the details
  blocks: [
    { type: "chapter", label: "Terrace" },
    { type: "full", media: bella.dusk },
    { type: "trio", media: [bella.corner, bella.lamps, bella.night] },
    { type: "pair", media: [bella.blueHour, bella.banquette] },
    { type: "full", media: bella.overview },
    { type: "chapter", label: "Sign wall" },
    { type: "full", media: bella.sign },
    { type: "pair", media: [bella.signDusk, bella.signRoom] },
    { type: "chapter", label: "Details" },
    { type: "trio", media: [bella.lampDetail, bella.lantern, bella.table] },
    { type: "pair", media: [bella.signDetail, bella.mural] },
  ],
};
