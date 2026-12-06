import type { Drawing } from "../types";
import { ellipse, frond } from "./helpers";

/** Academy of Salon Science by Peng, column detail (column-detail-front.webp, 709×720). Visualisation; illustrative tracing. */
const ribs = Array.from({ length: 13 }, (_, i) => {
  const t = i / 12;
  const x0 = 304 + t * 150;
  const x1 = 150 + t * 410;
  const y1 = 40 - Math.sin(t * Math.PI) * 26;
  return `M${x0.toFixed(1)} 98 Q${(x0 + (x1 - x0) * 0.35).toFixed(1)} 62 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
});

export const pengColumnDrawing: Drawing = {
  width: 709,
  height: 720,
  lines: [
    // column shaft and flared capital
    "M300 98 V566 M458 98 V566",
    "M300 98 C268 70 200 48 120 44",
    "M458 98 C492 70 560 50 640 44",
    "M120 44 C220 94 560 94 709 52",
    // timber base
    ellipse(379, 566, 88, 12),
    "M291 568 V662 M467 568 V662",
    "M291 662 C320 678 440 678 467 662",
    // windows either side
    "M0 168 H300 M0 426 H300 M120 168 V426 M228 168 V426",
    "M458 168 H709 M458 426 H709 M545 168 V426 M655 168 V426",
    "M0 98 H300 M458 98 H709",
    // carved planter and floor
    "M0 498 H250 V656 H0 M0 516 H250",
    "M250 598 H291 M467 598 H709",
  ],
  soft: [
    ...ribs,
    ...frond([150, 500], [120, 400], [40, 290], 46),
    ...frond([150, 500], [190, 400], [205, 300], 44),
    ...frond([150, 500], [210, 450], [245, 430], 34),
    ...frond([150, 500], [80, 450], [20, 420], 38),
    ellipse(600, 272, 7, 7),
    ellipse(626, 280, 7, 7),
    ellipse(666, 272, 7, 7),
    ellipse(690, 268, 7, 7),
  ],
  notes: [
    { x: 380, y: 58, label: "fluted capital" },
    { x: 380, y: 330, label: "sculptural column" },
    { x: 379, y: 618, label: "timber base" },
    { x: 130, y: 580, label: "carved stone planter" },
    { x: 506, y: 262, label: "glazing" },
  ],
};
