import Media from "@/components/media/Media";
import { ClipReveal, RevealText } from "@/components/motion/Reveal";
import { site } from "@/content/site";
import { team, teamPhoto } from "@/content/team";

/**
 * Meet the Team: an editorial, asymmetric arrangement of portraits with
 * minimal names and roles. Shows clearly marked placeholders in preview,
 * and hides entirely on the live site until OSDO supplies the team.
 */
export default function Team() {
  const preview = team.length === 0;
  if (preview && site.live) return null;
  const slots = preview ? [0, 1, 2] : team.map((_, i) => i);
  // A small team sits beside its heading on wide screens rather than below it.
  const split = !preview && !teamPhoto && team.length <= 2;

  return (
    <section className={`team${split ? " team--split" : ""}`} aria-labelledby="team-title" data-section="Team">
      <div className="grid-12 team-head">
        <div className="col-span-6 md:col-span-6">
          <p className="t-kicker text-graphite mb-4">The people behind OSDO</p>
          <RevealText as="h2" id="team-title" className="t-xxl" text={["Meet", "the Team"]} />
        </div>
        {preview ? (
          <p className="col-span-6 md:col-span-4 md:col-start-9 self-end team-pending t-small">
            Preview placeholder. Team photographs, names and roles will be added when OSDO supplies them. This section stays hidden on the live site until then.
          </p>
        ) : null}
      </div>

      {teamPhoto ? (
        <div className="wrap team-group">
          <ClipReveal drift={3}>
            <Media media={teamPhoto} ratio="16 / 9" sizes="100vw" />
          </ClipReveal>
        </div>
      ) : null}

      <ul className={`team-grid team-grid--${Math.min(slots.length, 4)}`}>
        {slots.map((i) => {
          const m = team[i];
          return (
            <li key={i} className="team-card">
              {m?.portrait ? (
                <ClipReveal drift={3}>
                  <Media media={m.portrait} ratio="4 / 5" sizes="(min-width: 768px) 30vw, 70vw" className="team-portrait" />
                </ClipReveal>
              ) : (
                <div className="team-ph" aria-hidden={!preview}>
                  <span className="t-note">Portrait to come</span>
                </div>
              )}
              <div className="team-cap">
                {m ? (
                  <>
                    <span className="team-name">{m.name}</span>
                    {m.role ? <span className="t-note text-graphite">{m.role}</span> : null}
                  </>
                ) : (
                  <>
                    <span className="team-name team-name--ph">Name</span>
                    <span className="t-note text-graphite">Role</span>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
