import type { Drawing } from "../types";
import { ellipse, spray, verticals } from "./helpers";

/** KAALIYAS dining booth (dining-booth.webp, 1600×2400). Illustrative tracing, not a survey drawing. */
export const kaaliyasDiningDrawing: Drawing = {
  width: 1600,
  height: 2400,
  lines: [
    // ceiling recess
    "M0 250 L500 372 L1180 0",
    // clerestory window
    "M0 456 L580 560 V690 L0 572",
    // green column and the frame around the shelving opening
    "M652 580 V1400",
    "M880 600 V1400",
    "M660 572 L1600 216",
    "M880 604 L1600 420",
    // copper post
    "M1468 430 V1470",
    // upper shelf and rails
    "M880 840 L1420 768 C1530 756 1530 800 1430 806 L880 878",
    "M800 822 L1470 662",
    "M840 802 L1510 700",
    // lower shelf and rails
    "M760 1128 L1520 1116",
    "M880 1060 L1500 1000",
    "M760 1084 L1520 1046",
    // pendant
    "M684 410 V744",
    "M596 864 C602 792 640 750 684 744 C728 750 766 792 772 864 Z",
    // fluted planter
    "M740 1400 L1500 1468 V2000 C1500 2040 1480 2062 1440 2052 L760 1870 V1400",
    // banquette back
    "M0 1390 H680",
    // terrazzo table and tissue box
    "M0 1580 L930 1550 L930 1592 L120 1668 L0 1660",
    "M700 1496 H856 V1556 H700 Z",
    // front chair: back rail, seat, legs
    "M480 1684 C560 1640 760 1618 862 1632",
    "M400 1830 L840 1800 L862 1880 L420 1912 Z",
    "M520 1880 L580 2300 M840 1862 L890 2210 M400 1830 V2160",
    // rug edge
    "M480 2080 L1000 2400",
    // stair rail beyond
    "M1480 1380 L1600 1260 M1500 1500 L1600 1400",
  ],
  hidden: [
    // the frame continues behind the shelving
    "M880 1400 V1870",
  ],
  soft: [
    ...verticals(800, 1460, 60, 1500, 1960),
    ellipse(684, 866, 88, 14),
    ...spray([860, 1400], [[780, 1240], [830, 1220], [900, 1250], [930, 1300]]),
    ...spray([1030, 1430], [[990, 1260], [1040, 1220], [1090, 1250], [1120, 1300]]),
    ...spray([1160, 1440], [[1120, 1260], [1170, 1220], [1220, 1260]]),
    ...spray([1330, 1460], [[1270, 1240], [1320, 1220], [1380, 1250], [1430, 1320]]),
  ],
  notes: [
    { x: 300, y: 540, label: "clerestory window" },
    { x: 684, y: 820, label: "pendant light" },
    { x: 1180, y: 1090, label: "open shelving" },
    { x: 1120, y: 1760, label: "fluted planter" },
    { x: 300, y: 1420, label: "banquette seating" },
  ],
};
