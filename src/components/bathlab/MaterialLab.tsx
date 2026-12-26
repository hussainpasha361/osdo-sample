import TileWall from "./TileWall";

/** Material Lab: BathLab's surfaces, and an ink-drawn wall to try them on. */
export default function MaterialLab() {
  return (
    <section id="materials" className="bl-sec blm" aria-labelledby="blm-title">
      <div className="bl-wrap">
        <div className="blm-head">
          <div>
            <p className="bl-hand bl-kicker">material lab</p>
            <h2 id="blm-title" className="bl-display bl-h2">
              Tile it yourself
            </h2>
          </div>
          <p className="blm-lead">Pick a surface and lay it on the wall. Mix tile, stone, timber and terrazzo as you like.</p>
        </div>
        <TileWall />
      </div>
    </section>
  );
}
