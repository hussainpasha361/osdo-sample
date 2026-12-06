import type { Drawing } from "../types";
import { ellipse, spray } from "./helpers";

/** Residential Transformation, renovated entrance (06-renovated-entrance.webp, 1418×1456). Illustrative tracing. */
const coursing = Array.from({ length: 9 }, (_, i) => {
  const y = 290 + i * 60;
  return `M0 ${y + 18} L600 ${y}`;
});

export const residentialEntranceDrawing: Drawing = {
  width: 1418,
  height: 1456,
  lines: [
    // soffit and the brick wall's corner
    "M0 204 L130 264 L660 216 L940 196",
    "M600 226 V780",
    // recessed doorway and hanging lantern
    "M655 250 H940 M655 250 V460 M655 460 L940 456",
    "M800 250 V320 M742 322 H864 L840 440 H762 Z",
    "M680 500 H940 M680 500 V780 M795 506 V780 M910 506 V780",
    // stone pier, its courses and the lantern on top
    "M578 780 H930 L925 815 L582 808 Z",
    "M610 815 V1456 M925 815 V1140",
    "M610 935 H925 M610 1060 H925 M610 1185 H760",
    "M742 600 L780 546 L820 600 Z M726 614 H836 L810 740 H746 Z M742 740 L752 780 H806 L816 740",
    // timber screen
    "M952 56 V1050 M985 56 V1050",
    "M1006 48 V1110 M1040 48 V1110",
    "M1070 40 V1150 M1100 40 V1150",
    "M1130 36 V1160 M1162 36 V1160",
    "M1200 30 V1180 M1228 30 V1180",
    // wrought-iron gate: fixed leaf and open leaf
    "M45 760 C150 702 300 672 375 670 M45 760 V1300 M372 670 V1300 M45 1298 H366",
    "M456 672 C520 688 570 716 600 750 M456 672 V1340 M600 750 V1400 M456 1340 L600 1400",
    // framed panel and console
    "M306 620 L500 640 V836 L310 830 Z",
    "M290 852 L612 846",
  ],
  soft: [
    ...coursing,
    ellipse(150, 1200, 40, 40),
    ellipse(298, 1228, 36, 36),
    ellipse(205, 905, 46, 52),
    ellipse(528, 1130, 30, 36),
    ellipse(528, 1290, 28, 34),
    "M1236 60 C1300 10 1380 40 1360 110 C1345 160 1280 150 1290 110",
    "M1236 330 C1300 280 1390 300 1380 380 C1372 430 1306 420 1312 380",
    "M1304 412 V1300",
    ...spray([1050, 1456], [[880, 1180], [960, 1120], [1080, 1090], [1210, 1140], [1320, 1230], [1380, 1330], [820, 1290]]),
    ...spray([90, 900], [[10, 640], [70, 600], [160, 650], [240, 700], [20, 760]]),
  ],
  notes: [
    { x: 520, y: 360, label: "exposed brick" },
    { x: 1086, y: 560, label: "timber screen" },
    { x: 802, y: 382, label: "lantern lighting" },
    { x: 700, y: 1000, label: "stone pier" },
    { x: 528, y: 1080, label: "wrought-iron gate" },
  ],
};
