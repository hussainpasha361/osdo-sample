import type { Project } from "../types";
import { img } from "./photo";

const PAPER = "#efe6da";
const A = "academy-of-salon-science-by-peng";
const academy = {
  receptionFront: img(A, "reception-front.webp", 709, 721, "Reception desk with sculpted stone front before arched display niches."),
  receptionAngle: img(A, "reception-angle.webp", 697, 802, "Reception seen at an angle beneath a slatted timber ceiling."),
  planA: img(A, "floor-plan-a.webp", 709, 676, "Floor plan, level A.", { role: "plan", label: "Plan A", paper: PAPER }),
  planB: img(A, "floor-plan-b.webp", 709, 675, "Floor plan, level B.", { role: "plan", label: "Plan B", paper: PAPER }),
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

export const academyByPeng: Project = {
  slug: A,
  group: "study",
  kind: "commercial",
  title: "Academy of Salon Science by Peng",
  category: "Commercial interiors, education",
  location: "Karachi, Pakistan",
  status: "Completion to be confirmed",
  mediaNote: "Design visualisations",
  cover: academy.receptionFront,
  hero: academy.columnFront,
  heroWith: [academy.booths, academy.styling],
  // arrival, the working areas, the details; the plans gather on their own sheet
  media: [
    academy.receptionFront,
    academy.receptionAngle,
    academy.partition,
    academy.styling,
    academy.wash,
    academy.training,
    academy.manicure,
    academy.planA,
    academy.planB,
    academy.columnFront,
    academy.columnAngle,
    academy.booths,
    academy.stone,
  ],
};
