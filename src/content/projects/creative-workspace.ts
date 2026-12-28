import type { Project } from "../types";
import { img } from "./photo";

const PAPER = "#fbebe2";
const W = "creative-workspace";
const workspace = {
  main: img(W, "creative-workspace.webp", 1179, 1213, "Shared workspace with a long table, orange pendants and arched windows.", { role: "render" }),
  plan: img(W, "floor-plan.webp", 1179, 1466, "Floor plan of the workspace.", { role: "plan", label: "Plan", paper: PAPER }),
  bench: img(W, "entry-bench.webp", 1179, 1212, "Entry bench with planting against timber slats.", { role: "render" }),
  meeting: img(W, "meeting-room.webp", 1179, 1235, "Meeting room with a pinboard wall and screen.", { role: "render" }),
  lounge: img(W, "studio-lounge.webp", 1179, 1212, "Lounge with a lettered feature wall and soft seating.", { role: "render" }),
};

export const creativeWorkspace: Project = {
  slug: W,
  group: "study",
  kind: "office",
  title: "Creative Workspace",
  titleNote: "Working title",
  category: "Concept",
  status: "Sample render, not built work",
  mediaNote: "Rendered visualisations",
  cover: workspace.main,
  media: [workspace.main, workspace.lounge, workspace.meeting, workspace.plan, workspace.bench],
};
