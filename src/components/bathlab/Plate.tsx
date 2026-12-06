import Image from "next/image";
import type { ImageMedia } from "@/content/types";
import { SketchObject, type SketchObjectName } from "./Sketch";

/**
 * An image slot that shows the supplied image, or until then a clearly
 * labelled illustrated plate in the intended palette.
 */
export default function Plate({
  image,
  tones,
  object = "tub",
  label,
  ratio = "4 / 5",
  sizes,
}: {
  image: ImageMedia | null;
  tones: [string, string];
  object?: SketchObjectName;
  label: string;
  ratio?: string;
  sizes: string;
}) {
  return (
    <div className="bl-plate" style={{ aspectRatio: ratio, ["--t1" as string]: tones[0], ["--t2" as string]: tones[1] }}>
      {image ? (
        <Image src={image.src} alt={image.alt} fill sizes={sizes} style={{ objectFit: "cover" }} />
      ) : (
        <>
          <SketchObject name={object} className="bl-plate-obj" />
          <span className="bl-tag bl-plate-tag">{label}</span>
        </>
      )}
    </div>
  );
}
