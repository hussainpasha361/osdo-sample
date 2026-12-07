# OSDO architecture firm website: handoff

Handoff from the cloud session "OSDO architecture firm website" (7 Dec 2026). Read this first, then wait for the user's next instruction. Don't deploy and don't change anything until asked.

## Project

Website for OSDO (Ovais & Shahzad Design Office), an architecture and interior design office, plus its sub-brand **BathLab by OSDO** (bathroom design and renovation). Commissioned through AXERO Design.

- **Repo:** `hussainpasha361/osdo-sample`. Work on branch `claude/redesign-bathlab`. `main` is production.
- **Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind v4, GSAP (ScrollTrigger, SplitText), Lenis smooth scroll, next/font.
- **Vercel:** project `prj_Ylis8XwBNZ1PWsRRGNlJbTSShQiD`, team `team_v3CExsgo4qAf1nuLsO80tluc`.
  - Production: https://osdo-sample.vercel.app (auto-deploys from `main`).
  - Branch preview: https://osdo-sample-git-claude-redesign-bathlab-axero5.vercel.app (needs a Vercel login).

## Deployment state

- Production, `main` and the branch head are all at commit **fc3c9bd** (Vercel deployment `dpl_FQDzJTW8S2Zn6VowquPt2kHJj7i3`, READY). Every page was checked after deploying.
- To deploy when the user says **"Deploy"**: fast-forward `main` to the branch head, wait for the Vercel production deployment to reach READY, then check the main routes (`/`, `/bathlab`, `/projects`, `/office`, `/contact`, `/approach`).

## Standing rules from the user

- **Never deploy** unless the user explicitly says "Deploy".
- **Don't invent company information:** contacts, team names, bios or portraits, dates, client details, reel URLs. Anything missing stays hidden or is labelled as pending.
- **No CMS, database, login system or paid services** unless the user approves them.
- **Search engines stay blocked until launch** (noindex plus robots disallow). Launch is switched on with the environment variables `NEXT_PUBLIC_SITE_LIVE=true` and `NEXT_PUBLIC_SITE_URL`. Optional: `NEXT_PUBLIC_GA_ID` and `NEXT_PUBLIC_GSC_VERIFICATION`. Neither Google service has been set up or tested.
- **Image provenance:**
  - The KAALIYAS images are AI-enhanced. Keep that internal, with no visible label.
  - The Peng images are visualisations, labelled "Design visualisations".
  - The BathLab renders and the before/after film are design concepts, labelled as such and never presented as completed projects.
- **Type:**
  - The written OSDO wordmark is League Spartan, black or off-white only.
  - BathLab headings use Anton, a licensed stand-in for Impact. Body text is Manrope. Handwritten notes use Caveat, self-hosted in `src/fonts`.
- **Colours:**
  - OSDO: ivory, olive, burnt orange, charcoal and timber.
  - BathLab: cream, white and ink blue only. The user rejected yellow and childish illustrations.
- **Phones:** the user reviews mostly on a phone and sends screenshots. Check phone layouts (e.g. Playwright iPhone 13) as well as desktop.
- **Wording:** the user asked for Unslop on the site wording. Keep the brief's own wording ("Bathrooms, reimagined.", the BathLab summary, the process step titles).

## What's built

### OSDO (`src/app/(osdo)`)

**Homepage, top to bottom:**
1. **Loading screen:** the original constructed-letter loader on olive. Shown once per browser session.
2. **Hero:**
   - The KAALIYAS line drawing over its photo.
   - The constructed League Spartan OSDO wordmark on construction guides. The guides continue above the letters and fade upward.
   - Drafting tools (ruler, compass, set square) moving on a framed sheet, and a "Selected projects" index.
   - On scroll, the wordmark folds into the logo and lands in the nav. KAALIYAS then settles into a row of four project panes on charcoal, and each drawing turns into its photo.
   - Drawing labels are callout tags, laid out so they never overlap (`src/components/home/DrawingPhoto.tsx`).
3. **Project previews:** View Full Project Catalogue, then the editorial project previews (steel-grid frames, timber fluting, orange numbers).
4. **Office** (olive).
5. **Films** (charcoal).
6. **Plan to Space:** a floor plan turns into an isometric room as you scroll.
7. **BathLab intro panel** (blue).
8. **Team:** placeholder cards, hidden on the live site until real content arrives.
9. **Start a Project** (orange).
10. **Footer** (olive) with the interactive constructed wordmark.

**Other pages:** `/projects`, `/projects/[slug]`, `/office`, `/contact`, `/approach`.

**Throughout:**
- Paper-grain textures on every background: warm cream on ivory, stronger on olive, orange and charcoal, and a navy grain on blue.
- The nav has OSDO and BathLab brand buttons.

### BathLab (`/bathlab`, its own layout and `src/app/bathlab/bathlab.css`)

**Sections, top to bottom:**
1. **Hero:** the supplied render, with handwritten notes that write themselves onto it.
2. **What is BathLab:** ink sketches cut from the supplied sketch sheet.
3. **Sketch to Space:** a pinned section where a pen line turns an ink-sketch version of a render into the render.
4. **Before & after:** the concept film. It autoplays muted while on screen and has no controls.
5. **Concepts:** three concept renders.
6. **Material Lab:** ink swatches.
7. **Process:** five steps, each with its own self-drawing ink sketch.
8. **Contact:** a contact form. It is not connected yet.
9. **Footer:** ink blue.

**Motion:** every section has its own scroll entrance and a short pinned pause (desktop only).

### Shared

- **Gateway transition between OSDO and BathLab** (`src/components/gateway/Gateway.tsx`): the current page breaks apart and tiles rebuild the other brand.
- **Phone motion:** phones get lighter motion via `liteMotion()` in `src/lib/gsap.ts`, with no clip-path reveals, no pinned pauses and nothing moving sideways.
- **BathLab asset list:** `docs/bathlab-asset-manifest.md`.

## Still needed from OSDO

- Contact email, phone, full address and a Google Maps embed link. These are hidden until supplied.
- An Instagram reel URL for each film. Cards open the OSDO profile until then.
- Team names, roles and photos.
- BathLab contact details and confirmation of the five process steps.

## Open items

- **Design skills:** the brief asked for Hallmark, Astryx, Hairline, 21st.dev, Unslop, Anthropic Frontend Design and Impeccable, plus a reference called "AXERO Colour Direction V3".
  - Only Unslop was available in the cloud session, and it was used for a copy pass.
  - Hallmark, Astryx and Hairline weren't installed. 21st.dev is in the Anthropic plugin directory but wasn't switched on.
  - "AXERO Colour Direction V3" wasn't found anywhere. If the user provides it, check the site's colours against it.
- **Mobile speed:** the homepage scores lower than BathLab on phones in Lighthouse, mainly because the loader caption fades in late. Making it visible from the start was offered and not yet approved.
- **"Start a Project" slats:** the cream slats lifting away can look like a glitch midway. This was flagged to the user and left unchanged.
- **Pauses on the OSDO homepage:** the pinned pauses between sections were removed there because they caused layout jumps. BathLab keeps them.

## Local commands

```bash
npm install
npm run build
npx next start -p 3002
```

- Restart the production server with `pkill -f next-server` (on Windows, stop the Node process).
- After editing images in `public/`, clear the image cache: delete `.next/cache/images`.
