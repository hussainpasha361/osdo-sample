import type { Drawing } from "../types";
import { ellipse } from "./helpers";

/** Bella Pizzeria terrace corner (corner-lamps.webp, 1431×2400). Illustrative tracing, not a survey drawing. */
export const bellaCornerDrawing: Drawing = {
  width: 1431,
  height: 2400,
  lines: [
    // left lamp post and arm
    "M104 444 V956 M164 444 V956",
    "M104 444 L566 270 V310 L164 500",
    "M482 330 V500",
    "M440 540 C418 562 400 620 396 680 L570 680 C566 620 548 562 524 540 Z",
    // right lamp post and arm
    "M1124 520 V970 M1160 520 V970",
    "M996 208 L1124 528 M1024 200 L1160 530",
    "M1026 230 V490",
    "M980 540 C952 568 940 610 936 650 L1114 650 C1110 610 1098 568 1070 540 Z",
    // parapet walls meeting at the corner, with the lit cove
    "M0 940 L550 1040 L1431 956",
    "M550 1040 V1500",
    // handrail and banquette
    "M0 1210 L560 1196",
    "M0 1232 L570 1220 V1400 L0 1470",
    "M0 1500 L480 1460",
    "M0 1660 L220 1580",
    // skirting along the right wall
    "M660 1540 L1431 1700",
    // table: top, edge and pedestal
    "M306 1436 L570 1336 L960 1352 L600 1496 Z",
    "M306 1436 V1462 L600 1522 L960 1378 V1352",
    "M610 1500 V1860",
    "M456 1860 L700 1900 L660 1945 L450 1890 Z",
    // front chair: legs
    "M140 2110 L236 1720 M660 1970 L600 1740 M386 2280 L410 1750",
    // right chairs: legs
    "M690 1980 L710 1720 M1036 2060 L1010 1670",
    "M1096 1740 L1076 1560 M770 1810 L800 1560",
  ],
  soft: [
    // lamp rims and bulbs
    ellipse(483, 684, 87, 22),
    ellipse(1025, 654, 89, 22),
    ellipse(483, 650, 12, 16),
    ellipse(1025, 622, 12, 16),
    // the cove light, just under the parapet coping
    "M0 978 L550 1062 L1431 1000",
    // cane chair backs and seats
    "M216 1560 C204 1500 300 1490 420 1510 C482 1522 484 1560 472 1640 C460 1720 420 1730 300 1722 C232 1716 216 1700 216 1560",
    ellipse(430, 1672, 160, 50),
    ellipse(860, 1630, 150, 44),
    ellipse(1010, 1530, 40, 110),
    ellipse(920, 1530, 110, 32),
    // brick-tile floor
    "M0 2140 L420 1990 M100 2400 L760 2080 M700 2400 L1431 2060",
  ],
  notes: [
    { x: 1000, y: 1250, label: "textured wall" },
    { x: 300, y: 976, label: "integrated lighting" },
    { x: 1025, y: 720, label: "lamps on steel posts" },
    { x: 200, y: 1380, label: "banquette seating" },
    { x: 1000, y: 2160, label: "brick-tile floor" },
  ],
};
