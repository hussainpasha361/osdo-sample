import type { Drawing } from "../types";
import { ellipse } from "./helpers";

/** Bella Pizzeria rooftop terrace (bella-02.webp, 1179×653). Illustrative tracing, not a survey drawing. */
export const bellaTerraceDrawing: Drawing = {
  width: 1179,
  height: 653,
  lines: [
    // canopy and the lit sign wall
    "M420 150 L736 160",
    "M445 168 H690 M445 168 V330 M690 168 V312",
    ellipse(566, 218, 18, 18),
    // long banquette wall, converging on the sign wall
    "M0 228 L445 258",
    "M0 356 L420 294",
    "M0 366 L445 302",
    "M0 482 L440 332",
    "M0 582 L380 362",
    // timber counter and chalkboard
    "M668 318 L780 388 C800 400 820 402 976 402",
    "M668 318 L676 500 M780 390 V560 M968 402 V626",
    "M676 500 L780 560 C800 600 830 610 966 626",
    "M720 246 H950 C964 246 976 256 976 270 V396 M720 246 V318",
    // wall lamps and the street lamp
    "M216 40 L430 56 M226 40 V236",
    "M372 176 L398 142 L424 176 Z",
    "M470 208 L476 182 L484 208 Z",
    "M1060 0 V653 M1080 0 V653",
    // table and floor lines towards the vanishing point
    "M176 466 L470 386 M330 480 V640",
    "M330 653 L540 360 M560 653 L560 360 M780 653 L600 360",
  ],
  soft: [ellipse(260, 432, 34, 8), ellipse(400, 432, 34, 8), ellipse(440, 395, 26, 6)],
  notes: [
    { x: 600, y: 286, label: "textured wall" },
    { x: 688, y: 196, label: "integrated lighting" },
    { x: 722, y: 430, label: "timber counter" },
    { x: 470, y: 352, label: "banquette seating" },
    { x: 600, y: 96, label: "open-air terrace" },
  ],
};
