import { Link } from "@/components/layout/PageTransition";
import Media from "@/components/media/Media";
import { ClipReveal, RevealText } from "@/components/motion/Reveal";
import { officeGallery, officePhotos } from "@/content/office";
import { shares } from "@/lib/compose";
import type { ImageMedia } from "@/content/types";

const [arch, meeting, corridor, studio] = officePhotos;

/**
 * Placement of the /office gallery, item by item, on phones (6 columns) and
 * tablets (12). Laptops use GALLERY_ROWS instead.
 */
const GALLERY_LAYOUT = [
  "col-span-3 md:col-span-4 md:col-start-1",
  "col-span-6 md:col-span-8",
  "col-span-6 md:col-span-6",
  "col-span-6 md:col-span-6",
  "col-span-3 md:col-span-4",
  "col-span-6 md:col-span-8",
  "col-span-3 md:col-span-4",
  "col-span-6 md:col-span-8",
  "col-span-3 md:col-span-4",
  "col-span-3 md:col-span-4",
  "col-span-3 md:col-span-4",
  "col-span-3 md:col-span-4",
  "col-span-3 md:col-span-4",
];

/** Laptops: how many photographs hang side by side in each row, at one height. */
const GALLERY_ROWS = [2, 2, 2, 2, 5];
const galleryRows = GALLERY_ROWS.map((n, r) => {
  const start = GALLERY_ROWS.slice(0, r).reduce((a, b) => a + b, 0);
  return { start, photos: officeGallery.slice(start, start + n) };
});

function Photo({ m, className, sizes, zoom, priority }: { m: ImageMedia; className: string; sizes: string; zoom: boolean; priority?: boolean }) {
  return (
    <figure className={className}>
      <ClipReveal>
        <Media media={m} ratio={`${m.width} / ${m.height}`} sizes={sizes} zoom={zoom} priority={priority} />
      </ClipReveal>
      <figcaption className="office-cap t-note">{m.caption}</figcaption>
    </figure>
  );
}

/**
 * The office, presented like one of OSDO's own projects: the whole studio at
 * full scale, the corridor beside it, two rooms below at one height. The /office
 * page opens with the same composition and continues into the fuller set. No
 * narrative is added until OSDO supplies one.
 */
export default function Office({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className={`office ${standalone ? "office--page" : ""}`} aria-labelledby="office-title" data-nav-tone="ivory" data-section="Office">
      <div className="of">
        <div className="of-head">
          <RevealText as={standalone ? "h1" : "h2"} id="office-title" className="duo of-title" text="Inside OSDO" />
          <p className="t-m of-lead">A look around our own office.</p>
          {standalone ? null : (
            <Link href="/office" className="btn-line btn-line--onolive" data-cursor="Visit the office">
              <span>Visit the office</span>
            </Link>
          )}
        </div>
        <Photo m={studio} className="of-studio" sizes="(min-width: 900px) 64vw, 100vw" zoom={standalone} priority={standalone} />
        <Photo m={corridor} className="of-corridor" sizes="(min-width: 900px) 30vw, 50vw" zoom={standalone} />
        <Photo m={meeting} className="of-meeting" sizes="(min-width: 900px) 45vw, 100vw" zoom={standalone} />
        <Photo m={arch} className="of-arch" sizes="(min-width: 900px) 20vw, 50vw" zoom={standalone} />
      </div>

      {standalone ? (
        <div className="grid-12 gap-y-10 office-gallery" role="group" aria-label="More of the office">
          {galleryRows.map(({ start, photos }) => {
            const r = shares(photos);
            return (
              <div key={start} className="office-row">
                {photos.map((m, i) => (
                  <figure key={m.src} style={r[i]} className={GALLERY_LAYOUT[start + i] ?? "col-span-6 md:col-span-6"}>
                    <ClipReveal>
                      <Media media={m} sizes={m.width > m.height ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 33vw, 50vw"} zoom />
                    </ClipReveal>
                    <figcaption className="office-cap t-note">{m.caption}</figcaption>
                  </figure>
                ))}
              </div>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}
