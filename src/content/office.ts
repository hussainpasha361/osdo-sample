import type { ImageMedia, Media } from "./types";

/**
 * THE OFFICE
 *
 * Photographs: OSDO's own full-resolution shoot of the office (Drive folder
 * "OSDO Office"), resized to WebP. Near-identical frames in the shoot are
 * used once only. The reel is still the Instagram screen recording,
 * so it stays "provisional".
 */

export const officeFilm: Media = {
  kind: "video",
  src: "/media/studio/office-reel.mp4",
  poster: "/media/studio/office-reel-poster.jpg",
  width: 332,
  height: 488,
  alt: "A walk through the OSDO office: timber joinery, steel shelving, planters and warm lighting.",
  loop: true,
  status: "provisional",
};

const photo = (file: string, width: number, height: number, alt: string, caption: string, extra: Partial<ImageMedia> = {}): ImageMedia => ({
  kind: "image",
  src: `/media/studio/${file}`,
  width,
  height,
  alt,
  caption,
  status: "final",
  ...extra,
});

/** The four photographs in the office section (homepage and /office), in layout order. */
export const officePhotos: ImageMedia[] = [
  photo("office-arch.webp", 1333, 2000, "An arched opening into the red pantry, a potted palm and a lit bench beside it.", "arched pantry opening", { focus: "50% 45%" }),
  photo("office-shelving.webp", 1335, 2000, "Black steel shelving over oak cabinets, a dome pendant and a seat with bolster cushions.", "steel and oak"),
  photo("office-corridor.webp", 1333, 2000, "A corridor along a steel-framed glass partition leading to the green front door.", "glass partition, green door", { focus: "50% 40%" }),
  photo("office-studio.webp", 2400, 1602, "The studio: oak desks with mesh chairs, a pinboard wall, framed prints and an arched niche.", "desks, pinboard, arched niche"),
];

/** The fuller set shown on the /office page, after the four above. */
export const officeGallery: ImageMedia[] = [
  photo("office-glass-partition.webp", 2000, 1335, "A steel-framed glass partition along the corridor, a green door to one side and a bench at the far end.", "steel and glass"),
  photo("office-lounge.webp", 2000, 1335, "A green leather sofa against an exposed brick wall, a palm and a cane-back chair.", "brick wall, green sofa"),
  photo("office-meeting-room.webp", 2000, 1335, "The meeting room behind a black steel and glass partition, a brick wall on the left.", "meeting room"),
  photo("office-meeting-table.webp", 2000, 1335, "The meeting table under a linear light, a green sofa and a pinboard behind.", "meeting table"),
  photo("office-reading.webp", 1333, 2000, "Two of the team looking through a magazine on the bolster bench beneath a dome pendant.", "on the bench"),
  photo("office-shelving-arch.webp", 2000, 1335, "Steel shelving with oak cabinets, a bench and planting, the red pantry through an arch.", "shelving and the arch"),
  photo("office-pantry.webp", 1335, 2000, "The pantry: a red wall with open shelves over oak cabinets, seen through an arch.", "the pantry"),
  photo("office-bench-palm.webp", 2000, 1333, "A long bench with terracotta bolster cushions, a palm casting shadows on the wall.", "bench and palm shadow"),
  photo("office-entrance.webp", 1202, 1800, "The green front door with a welcome mat, a plant in a woven pot beside it.", "front door"),
  photo("office-bench.webp", 1800, 1800, "An oak bench with bolster cushions and planting before vertical blinds.", "oak bench"),
  photo("office-desk-detail.webp", 1200, 1800, "A desk corner with framed graphic prints and a woven basket on a timber shelf.", "desk corner"),
  photo("office-shelf-detail.webp", 1200, 1800, "Timber objects and a ribbed pot on the steel shelving.", "on the shelves"),
  photo("office-washroom.webp", 1202, 1800, "The washroom: a terrazzo wall, a vessel basin on a timber shelf and a mirror in an orange frame.", "washroom"),
];
