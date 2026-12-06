# Dendra — portfolio

Personal site for Dendra, developer & creative technologist in Bali.
Design direction: **Editorial Liquid Experience** — an editorial layout (charcoal, off-white, emerald) with Apple-style liquid glass used only for interface pieces: the floating nav, the hero lens, buttons, preview chips and the video modal.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Lenis (smooth scroll)
**Fonts:** Bricolage Grotesque (display, condensed for the masthead) · Geist (text)

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. Production check:

```bash
npm run build
```

## Where to edit things

All copy and data live in `content/`. Components never hard-code text.

| File | What it holds |
| --- | --- |
| `content/site.ts` | Name, role, location & time zone, email, contact links, nav items |
| `content/profile.ts` | Hero line, About (lede, paragraphs, journey), areas, how I work, currently exploring, beyond code |
| `content/projects.ts` | Selected work: summaries, tech, links, real figures |
| `content/shorts.ts` | Animated shorts (videos stream from kowiverse.vercel.app) |
| `content/playground.ts` | Experiments. `kind` labels each one (demo, notes, in progress…). `{g:word}` colours a word like code syntax |

Images are in `public/images/`. If you replace an image, give it a new file name so the image cache picks it up.

## Page structure (`app/page.tsx`)

Hero → About → Areas I’m exploring → Selected work → Playground → How I work → Currently exploring → Beyond code → Contact

- `components/glass/` — the glass material: `GlassFilters` (SVG displacement maps for real refraction, Chromium only; other browsers get blur), `GlassButton`.
- `components/Nav.tsx` — floating glass pill; tracks the active section and turns light over the paper section.
- `components/sections/Hero.tsx` — magazine-cover hero: masthead, cutout portrait, refracting lens (follows the mouse, draggable on touch).
- `components/sections/Playground.tsx` — draggable experiment windows (desktop), including the interactive 4-bit adder.
- Motion respects the system “reduce motion” setting (Lenis and transforms are switched off).

## Before going live

- Set `NEXT_PUBLIC_SITE_URL` in your hosting environment (e.g. Vercel) so share links use the real domain.
- Check the copy in `content/profile.ts` once more; it only states things you confirmed.

## Credits

- The interactive 3D lanyard badge (`components/lanyard/Lanyard.tsx`) is adapted from the Lanyard component in [React Bits](https://github.com/DavidHDev/react-bits) by David Haz, used under its MIT + Commons Clause license (notice kept in the file). The badge face, back and strap are drawn for this site in `components/lanyard/badgeImages.ts`.
