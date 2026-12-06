# BathLab asset manifest

These are the exact assets the implemented BathLab pages (`/bathlab`) and the OSDO homepage introduction are built to receive. Until each one arrives, its slot shows a labelled, illustrated placeholder, so nothing needs to be generated before review.

## How to deliver

- Put the files in `public/media/bathlab/` using the filenames below.
- Set the matching field in `src/content/bathlab.ts` (for example `bathlabHero.space`, `concepts[0].image`, `materials[2].image`). Each entry takes `{ kind: "image", src, width, height, alt, status: "final" }`.
- Format: WebP (quality 80–85) for photographic renders. Use PNG only where transparency is marked as required. Use SVG for line illustrations wherever possible.
- **Labelling:** every render and before/after pair is a design concept, not a completed BathLab project, and the site labels it that way. Please don't include people, branded fittings, logos or text in the images.

## Shared art direction

- **Palette:** BathLab blue `#3274E2` (taken from the supplied logo), paper white `#F8F7F2`, ceramic white `#FCFCFC`, powder blue `#DDE8F9`, ink `#191B1E`. Blue and paper white lead the identity, but **not every bathroom should be blue**. Concepts should introduce natural stone, timber, terrazzo, metal and warm neutrals.
- **Illustrations:** a contemporary designer's sketchbook.
  - Slightly imperfect hand-drawn ink lines in BathLab blue on paper white, with a consistent line weight (about 2–3 px at 1600 px wide).
  - Considered hatching for shadow and light paper grain.
  - No cartoon styling and no vector clip-art look.
- **Renders:** photorealistic architectural interiors.
  - Soft natural daylight from a window, eye-level camera (about 1.2 m), 24–28 mm equivalent lens, verticals kept straight.
  - Calm, uncluttered styling. Practical, buildable designs alongside a few more expressive premium ones.
- **Matching pairs:** where a sketch and a render are paired, they show the same room: same camera, layout and proportions. Generate the render first, then trace or redraw the sketch over it (or the reverse), so the Sketch/Space wipe lines up.

## Assets

| # | Filename | Section (component) | Aspect | Resolution | Composition | Colour / light | Matching pair | Transparency | Motion / Flow |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `hero-sketch.svg` (or `.png`) | BathLab hero, Sketch view (`BathLabHero`) | 3:2 desktop; the stage crops to 4:3 on phones, so keep the key objects in the central 4:3 area | 2400 × 1600 (PNG) or SVG | One-point perspective bathroom: freestanding tub under a window, vanity with basin and tap, round mirror, walk-in shower with glass screen, wall and floor tiles, a plant, a towel rail. Leave about 8% clear margin | Blue ink on paper white, light hatching | **Yes**, must match #2 exactly | Optional (transparent background preferred if PNG) | Optional: line-by-line draw-on is built in for SVG |
| 2 | `hero-space.webp` | BathLab hero, Space view | 3:2, same crop rules as #1 | 2400 × 1600 | The same room as #1, photorealistic | Daylight from the window, warm-neutral materials with one blue accent (for example glazed tiles) | **Yes**, must match #1 | No | Optional 4–6 s Flow clip: a slow push-in on the room (only if it adds something; poster = this image) |
| 3 | `concept-blue.webp` | Design Concepts card 1, "The Blue Edition" | 4:5 | 1600 × 2000 | Bathroom with glazed blue tile, white sanitaryware, brushed nickel | Bright, clean daylight | No | No | None |
| 4 | `concept-stone.webp` | Card 2, "The Stone Edition" | 4:5 | 1600 × 2000 | Honed natural stone walls, a carved stone basin, warm light | Warm late-afternoon light | No | No | None |
| 5 | `concept-industrial.webp` | Card 3, "The Industrial Edition" | 4:5 | 1600 × 2000 | Concrete, black steel, exposed pipework, a walk-in shower | Cool overcast light with a warm practical lamp | No | No | None |
| 6 | `concept-compact.webp` | Card 4, "The Compact Edition" | 4:5 | 1600 × 2000 | A small, efficient bathroom (about 2 × 2.4 m), wall-hung WC and vanity, niche storage | Soft even light, light timber and pale tile | No | No | None |
| 7 | `transform-01-before.webp` | Transformations slider, Existing (`Transformations`) | 16:9 desktop; the slider crops to 4:3 on phones | 2400 × 1350 | A dated, ordinary existing bathroom, from a fixed camera position | Flat, slightly dull light | **Yes**, same camera as #8 | No | None |
| 8 | `transform-01-after.webp` | Transformations slider, Proposed | 16:9 | 2400 × 1350 | The same room redesigned. Identical camera, walls, window and door positions | Bright daylight | **Yes**, same camera as #7 | No | None |
| 9–14 | `material-ceramic.webp`, `material-stone.webp`, `material-terrazzo.webp`, `material-glass.webp`, `material-metal.webp`, `material-timber.webp` | Material Lab, one image per option (`MaterialLab`) | 3:2 desktop; crops to 4:3 on phones | 2400 × 1600 each | **One** bathroom rendered six times. Only the dominant surface material changes; camera, layout, fittings and lighting stay identical | Same lighting in all six | **Yes**: all six share one camera and layout | No | None (images crossfade) |
| 15 | `homepage-intro.svg` (or `.png`) | OSDO homepage BathLab introduction (`BathLabIntro`) | 3:2 | 2400 × 1600 or SVG | Optional: a dedicated bathroom sketch for the OSDO homepage, if it should differ from the hero sketch. It may reuse #1 | Blue ink on paper white | Optional | Preferred | Draw-on is built in for SVG |
| 16–21 | `object-tap.svg`, `object-tub.svg`, `object-basin.svg`, `object-mirror.svg`, `object-shower.svg`, `object-tiles.svg` | What is BathLab, Process and footer icons | 1:1 | SVG (or 800 × 800 PNG) | A single object, centred, about 10% margin | Blue ink only, no fill | No | **Yes** | Draw-on is built in for SVG |
| 22 | `og-bathlab.jpg` | Social sharing image for `/bathlab` | 1.91:1 | 1200 × 630 | The hero sketch or render with the BathLab logo | Brand palette | No | No | None |

### Optional

- A single short Flow video (4–6 s) for the hero Space view (#2), only if it genuinely improves the experience. Deliver it as H.264 MP4, 1920 × 1280, under 4 MB, silent, with #2 as its poster.
- No other video is needed.

## Where each slot lives in code

| Slot | Content field | Component |
|---|---|---|
| Hero sketch / space | `bathlabHero.sketch`, `bathlabHero.space` | `src/components/bathlab/BathLabHero.tsx` |
| Concepts | `concepts[i].image` | `src/components/bathlab/Concepts.tsx` |
| Transformation | `transformations[0].before / .after` | `src/components/bathlab/Transformations.tsx` |
| Materials | `materials[i].image` | `src/components/bathlab/MaterialLab.tsx` |
| Object icons | `SketchObject` paths (replace with supplied SVGs) | `src/components/bathlab/Sketch.tsx` |
