import type { Drawing } from "../types";
import { ellipse, spray } from "./helpers";

/** KAALIYAS open kitchen (open-kitchen.webp, 1024×1536). Illustrative tracing, not a survey drawing. */
export const kaaliyasKitchenDrawing: Drawing = {
  width: 1024,
  height: 1536,
  lines: [
    // perforated duct: outer and inner steel rims sweeping down to the mezzanine
    "M852 72 C660 -2 430 18 345 122 L122 760",
    "M850 92 C662 20 440 40 362 138 L142 760",
    "M846 236 C650 176 432 190 362 322 L206 690",
    "M846 252 C652 194 440 208 376 336 L222 690",
    // ceiling cassettes
    "M0 12 L226 62 L162 246 L0 214",
    "M520 232 L866 286 L738 420 L470 364 Z",
    "M560 262 L828 300 L716 392 L548 352 Z",
    // ceiling edge
    "M870 244 L1024 302",
    // mezzanine slab and rail
    "M120 690 L745 768 L835 746 L985 724",
    "M150 462 L740 564",
    "M150 462 V646 M440 528 V690 M740 564 V716",
    "M150 520 L740 606 M150 578 L740 650",
    // kitchen pass-through
    "M108 940 V1104 M708 790 L716 952",
    "M500 990 L612 954 M566 1078 L716 1046",
    // curved steel counter: top edge, thickness, front joints and plinth
    "M0 1192 L140 1196 C262 1170 334 1150 404 1150 L702 1104 L946 1112",
    "M0 1228 L140 1232 C262 1206 336 1186 410 1186 L704 1140 L946 1148",
    "M140 1232 V1472 M422 1186 V1360 M704 1140 V1510",
    "M0 1496 L222 1476",
    // corner of the terracotta wall
    "M986 724 L1016 1036",
  ],
  soft: [
    ellipse(300, 148, 13, 13),
    ellipse(176, 368, 13, 13),
    ellipse(578, 456, 13, 13),
    ellipse(278, 632, 70, 16),
    ellipse(530, 682, 70, 16),
    ...spray([278, 620], [[210, 560], [250, 540], [300, 545], [345, 575], [230, 590]]),
    ...spray([530, 668], [[460, 600], [505, 585], [560, 590], [610, 615], [480, 630]]),
  ],
  notes: [
    { x: 620, y: 112, label: "perforated duct" },
    { x: 578, y: 456, label: "downlight" },
    { x: 596, y: 590, label: "steel rail" },
    { x: 560, y: 1168, label: "curved steel counter" },
    { x: 900, y: 600, label: "terracotta plaster" },
  ],
};
