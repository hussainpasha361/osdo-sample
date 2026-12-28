import Media from "@/components/media/Media";
import { ClipReveal } from "@/components/motion/Reveal";
import { orientationOf } from "@/content/projects";
import { shares } from "@/lib/compose";
import type { Media as M, ProjectBlock } from "@/content/types";

export function Fig({ m, sizes, ratio, className = "", label = true, style }: { m: M; sizes: string; ratio?: string; className?: string; label?: boolean; style?: React.CSSProperties }) {
  const text = label ? (m.label ?? m.caption) : m.caption;
  return (
    <figure className={className} style={style}>
      <ClipReveal>
        <Media media={m} sizes={sizes} ratio={ratio} zoom />
      </ClipReveal>
      {text ? <figcaption className="fig-note t-note">{text}</figcaption> : null}
    </figure>
  );
}

/** Drawings laid on one sheet. Hovering one brings it forward. */
export function PlanSheet({ plans, note, className = "" }: { plans: M[]; note?: string; className?: string }) {
  const paper = plans[0]?.paper;
  return (
    <div className={`plan-sheet ${className}`} style={paper ? { background: paper } : undefined}>
      <div className="grid-12 items-end gap-y-10">
        {plans.map((p, i) => (
          <figure key={p.kind === "image" ? p.src : i} className={`plan ${plans.length === 1 ? "col-span-6 md:col-start-4 md:col-span-6" : i === 0 ? "col-span-6 md:col-start-2 md:col-span-5" : "col-span-6 md:col-start-7 md:col-span-5"}`}>
            <ClipReveal>
              <Media media={p} sizes="(min-width: 768px) 42vw, 92vw" zoom />
            </ClipReveal>
            <figcaption className="plan-cap t-note">
              <span className="plan-node" aria-hidden="true" />
              {p.label ?? p.alt}
            </figcaption>
          </figure>
        ))}
        {note ? <p className="col-span-6 md:col-start-2 md:col-span-6 t-note text-graphite">{note}</p> : null}
      </div>
    </div>
  );
}

/** Renders composed or hand-authored blocks. Every layout sits on the 12-column grid. */
export default function ProjectBlocks({ blocks }: { blocks: ProjectBlock[] }) {
  return (
    <div className="pj-blocks">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "chapter":
            return (
              <div key={i} className="grid-12 pt-[clamp(32px,5vw,80px)]">
                <p className="pj-chapter col-span-full t-note">
                  <span className="plan-node" aria-hidden="true" />
                  <span>{b.label}</span>
                  {b.count ? <span className="num">({String(b.count).padStart(2, "0")})</span> : null}
                  <span className="pj-chapter-rule" aria-hidden="true" />
                </p>
              </div>
            );
          case "full":
            return <Fig key={i} m={b.media} sizes="100vw" className="pj-full" />;
          case "inset": {
            const land = orientationOf(b.media) === "landscape";
            const cls = land
              ? b.align === "right"
                ? "col-span-6 md:col-start-4 md:col-span-9"
                : "col-span-6 md:col-start-1 md:col-span-9"
              : b.align === "right"
                ? "col-span-5 col-start-2 md:col-start-7 md:col-span-5"
                : "col-span-5 md:col-start-2 md:col-span-5";
            return (
              <div key={i} className="grid-12 py-[clamp(16px,4vw,64px)]">
                <Fig m={b.media} className={cls} sizes={land ? "(min-width: 768px) 75vw, 100vw" : "(min-width: 768px) 42vw, 85vw"} />
              </div>
            );
          }
          // Side by side at one height from tablets up (.pj-row). Phones keep upright
          // pairs together and give every wide photograph the full width.
          case "pair":
          case "trio": {
            const r = shares(b.media);
            const wide = b.media.map((m) => orientationOf(m) === "landscape");
            return (
              <div key={i} className="grid-12 pj-row items-start gap-y-3">
                {b.media.map((m, k) => {
                  const beside = !wide[k] && (k === 0 ? wide[1] === false : k === 1 && !wide[0]);
                  return <Fig key={k} m={m} style={r[k]} className={beside ? "col-span-3" : "col-span-6"} sizes={`(min-width: 768px) ${b.media.length > 2 ? 40 : 60}vw, ${beside ? 50 : 100}vw`} />;
                })}
              </div>
            );
          }
          case "drawing":
            return <PlanSheet key={i} plans={[b.media]} note={b.note} />;
          case "plans":
            return <PlanSheet key={i} plans={b.media} note={b.note} />;
          case "text":
            return (
              <div key={i} className="grid-12 py-[clamp(24px,5vw,88px)]">
                <p className="col-span-6 md:col-start-4 md:col-span-6 t-m">{b.text}</p>
              </div>
            );
        }
      })}
    </div>
  );
}
