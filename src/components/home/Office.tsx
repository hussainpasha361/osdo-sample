import { Link } from "@/components/layout/PageTransition";
import Media from "@/components/media/Media";
import { ClipReveal, Parallax, RevealText } from "@/components/motion/Reveal";
import { officeGallery, officePhotos } from "@/content/office";

const [arch, shelving, corridor, studio] = officePhotos;

/**
 * Placement of the /office gallery, item by item: an asymmetric editorial
 * sequence, wide frames alternating sides with portraits dropped between them.
 * Phone classes first (6 columns), then desktop (12).
 */
const GALLERY_LAYOUT = [
  "col-span-6 md:col-span-7 md:col-start-1",
  "col-span-5 col-start-2 md:col-span-5 md:col-start-8 md:mt-[22%]",
  "col-span-6 md:col-span-6 md:col-start-2",
  "col-span-5 md:col-span-5 md:col-start-8 md:mt-[12%]",
  "col-span-4 md:col-span-4 md:col-start-1",
  "col-span-6 md:col-span-7 md:col-start-6 md:mt-[20%]",
  "col-span-4 col-start-3 md:col-span-4 md:col-start-3",
  "col-span-6 md:col-span-6 md:col-start-7 md:mt-[24%]",
  "col-span-3 md:col-span-3 md:col-start-1 md:mt-[10%]",
  "col-span-3 mt-[30%] md:col-span-4 md:col-start-5 md:mt-0",
  "col-span-3 md:col-span-3 md:col-start-10 md:mt-[30%]",
  "col-span-3 mt-[25%] md:col-span-3 md:col-start-3 md:mt-0",
  "col-span-4 col-start-2 md:col-span-3 md:col-start-7 md:mt-[14%]",
];

/**
 * The office, seen rather than described: OSDO's own photographs of the office
 * in a quiet editorial grid. The /office page continues into the fuller set.
 * No narrative is added until OSDO supplies one.
 */
export default function Office({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      className={`office ${standalone ? "pt-[calc(var(--nav-h)+clamp(48px,8vw,120px))]" : ""}`}
      aria-labelledby="office-title"
      data-nav-tone="ivory"
      data-section="Office"
    >
      <div className="grid-12 gap-y-14 relative">
        <div className="col-span-6 md:col-span-4 flex flex-col justify-between gap-10">
          <div>
            <p className="t-kicker text-ivory mb-5">The Office</p>
            <RevealText as={standalone ? "h1" : "h2"} id="office-title" className="t-xxl" text={["Inside", "OSDO"]} />
            <p className="t-m mt-6 max-w-[20ch] text-ivory/95">A look around the office.</p>
          </div>
          {!standalone ? (
            <Link href="/office" className="btn-line btn-line--onolive self-start" data-cursor="Visit the office">
              <span>Visit the office</span>
            </Link>
          ) : null}
        </div>

        <figure className="col-span-6 md:col-span-4 md:col-start-6">
          <ClipReveal drift={3}>
            <Media media={arch} ratio="4 / 5" sizes="(min-width: 768px) 33vw, 100vw" />
          </ClipReveal>
          <figcaption className="office-cap t-note">{arch.caption}</figcaption>
        </figure>

        <figure className="col-span-3 md:col-span-3 md:col-start-10 md:mt-[40%]">
          <Parallax speed={6}>
            <ClipReveal drift={3}>
              <Media media={shelving} ratio="4 / 5" sizes="(min-width: 768px) 25vw, 50vw" />
            </ClipReveal>
          </Parallax>
          <figcaption className="office-cap t-note">{shelving.caption}</figcaption>
        </figure>

        <figure className="col-span-3 md:col-span-3 md:col-start-2 md:-mt-[18%]">
          <Parallax speed={10}>
            <ClipReveal drift={3}>
              <Media media={corridor} ratio="3 / 4" sizes="(min-width: 768px) 25vw, 50vw" />
            </ClipReveal>
          </Parallax>
          <figcaption className="office-cap t-note">{corridor.caption}</figcaption>
        </figure>

        <figure className="col-span-6 md:col-span-5 md:col-start-6 md:mt-6">
          <ClipReveal drift={3}>
            <Media media={studio} ratio="16 / 10" sizes="(min-width: 768px) 42vw, 100vw" />
          </ClipReveal>
          <figcaption className="office-cap t-note">{studio.caption}</figcaption>
        </figure>
      </div>

      {standalone ? (
        <div className="grid-12 gap-y-14 office-gallery" aria-label="More of the office">
          {officeGallery.map((m, i) => (
            <figure key={m.src} className={GALLERY_LAYOUT[i] ?? "col-span-6 md:col-span-6"}>
              <ClipReveal drift={3}>
                <Media media={m} sizes={m.width > m.height ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 33vw, 66vw"} />
              </ClipReveal>
              <figcaption className="office-cap t-note">{m.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : null}
    </section>
  );
}
