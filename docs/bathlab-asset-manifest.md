# BathLab asset manifest

BathLab has no completed projects and no project drawings yet, so the BathLab pages (`/bathlab`) and the OSDO homepage introduction are designed to be **complete without any images**. Colour, type and the tile graphics carry the identity. Nothing below is required for launch. It lists the optional images that can be added later, if and when they are wanted.

## What is built in (no assets needed)

- **Palette:** BathLab blue `#3274E2` (from the logo) with glazed-tile colours: sun `#FFC83D`, coral `#FF6B4A`, mint `#7FD8B6`, blush `#F8C7D1`, navy `#14224D` and paper `#FBF8F1`. These are defined in `src/content/bathlab.ts` (`bathlabPalette`).
- **Tile graphics:** geometric glazed-tile motifs (circle, quarter, arch, half, stripes, dots, diamond). They are drawn in code and used in the hero wall, the homepage panel, the footer and the OSDO ⇄ BathLab transition.
- **Material samples:** ceramic, stone, terrazzo, glass, brushed metal and timber, rendered as CSS textures in the Material Lab.
- **Directions:** each of the four editions is shown as a colour palette.

## Optional images (add later if wanted)

| # | Filename | Where | Aspect / size | Notes |
|---|---|---|---|---|
| 1–4 | `direction-blue.webp`, `direction-stone.webp`, `direction-industrial.webp`, `direction-compact.webp` | Directions cards (`directions[i].image`) | 4:5, 1600 × 2000 | Mood images of materials and colour (a close-up of tile, stone, steel or timber), **not** a finished room or project. No people, logos or text. |
| 5–10 | `material-ceramic.webp` … `material-timber.webp` | Material Lab (`materials[i].image`) | 4:3, 2400 × 1800 | A close-up material sample photograph that replaces the CSS texture. Even, soft light, no fittings or rooms. |
| 11 | `og-bathlab.jpg` | Social sharing image for `/bathlab` | 1200 × 630 | The BathLab logo on blue with a few tiles. Can also be generated from the hero. |

### How to add one

1. Put the file in `public/media/bathlab/`.
2. Set the matching field in `src/content/bathlab.ts` to `{ kind: "image", src, width, height, alt, status: "final" }`.

Format: WebP, quality 80–85.

### Please avoid

Anything that looks like a completed bathroom, a before/after or a project drawing. BathLab has not done projects yet, and the site does not claim any.
