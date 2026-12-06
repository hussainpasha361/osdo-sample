import { Link } from "@/components/layout/PageTransition";
import Media from "@/components/media/Media";
import { ClipReveal, Parallax, RevealText } from "@/components/motion/Reveal";
import { officePhotos } from "@/content/office";

const [arch, shelving, door, desk] = officePhotos;

/**
 * The office, seen rather than described: genuine photographs of the OSDO
 * office in a quiet editorial grid. No narrative is added until OSDO supplies one.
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
            <p className="t-kicker text-ivory/60 mb-5">The Office</p>
            <RevealText as={standalone ? "h1" : "h2"} id="office-title" className="t-xxl" text={["Inside", "OSDO"]} />
            <p className="t-m mt-6 max-w-[20ch] text-ivory/80">A look around the office.</p>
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
          <figcaption className="office-cap t-note">pantry opening, leaf shadow</figcaption>
        </figure>

        <figure className="col-span-3 md:col-span-3 md:col-start-10 md:mt-[40%]">
          <Parallax speed={6}>
            <ClipReveal drift={3}>
              <Media media={shelving} ratio="4 / 5" sizes="(min-width: 768px) 25vw, 50vw" />
            </ClipReveal>
          </Parallax>
          <figcaption className="office-cap t-note">steel and oak</figcaption>
        </figure>

        <figure className="col-span-3 md:col-span-3 md:col-start-2 md:-mt-[18%]">
          <Parallax speed={10}>
            <ClipReveal drift={3}>
              <Media media={door} ratio="3 / 4" sizes="(min-width: 768px) 25vw, 50vw" />
            </ClipReveal>
          </Parallax>
          <figcaption className="office-cap t-note">fluted wall, olive door</figcaption>
        </figure>

        <figure className="col-span-6 md:col-span-5 md:col-start-6 md:mt-6">
          <ClipReveal drift={3}>
            <Media media={desk} ratio="16 / 10" sizes="(min-width: 768px) 42vw, 100vw" />
          </ClipReveal>
          <figcaption className="office-cap t-note">planters, timber bench</figcaption>
        </figure>
      </div>
    </section>
  );
}
