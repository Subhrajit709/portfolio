# Subhrajit Sahoo · Portfolio

Personal site. Next.js 16 (App Router), React 19, Tailwind CSS 4, Motion and Lenis. Fully static.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint       # eslint
npm run typecheck  # tsc
```

Node 20.9 or newer.

## Where things live

| Path | What |
| --- | --- |
| `content/site.ts` | **All the copy**: profile, hero, about, what the mascot says, the project chapters, jobs, all work, stack, schooling. Edit this, not the components. In bubble and about text, `[[double brackets]]` mark highlighted words. |
| `components/Mascot.tsx` | The pixel portrait that follows you down the page. A canvas dithers `public/me/tone.png` live (8×8 Bayer), shifts the light with the pointer, can be dragged on desktop and tapped on phones, and talks in a speech bubble. Any component can make it speak with `mascotSay()` from `client-state.ts`. |
| `components/Chapter.tsx` | One scroll-driven project chapter: sticky stage with browser and phone mockups, screens that change per line, speech bubbles in the mascot's column. |
| `components/DitherCover.tsx` | The ordered-dither veil that makes screenshots "develop" when they come into view. |
| `components/*.tsx` | One file per section. |
| `app/layout.tsx` | Fonts (Funnel Display, Space Grotesk), metadata, JSON-LD. |
| `app/opengraph-image.tsx` | Generated social preview card. |
| `public/work/` | Project screenshots (desktop 1440×900, phone 585×1266, WebP). |
| `public/me/` | `tone.png` is the mascot's tone map (grey = brightness, alpha = cut-out). `dither.png` is a pre-rendered copy for the social card. |
| `public/Subhrajit_Sahoo_Resume.pdf` | The résumé behind the round button and the contact links. Replace the file to update it. |

## Adding a project chapter

Add an entry to `CHAPTERS` in `content/site.ts`: three lines of copy, three desktop and three phone screenshots,
a background colour, `fg` (`"paper"` or `"ink"` text), an `accent` for highlighted words (it sits on a light bubble,
so keep it dark enough to read), and `side` for which side the devices go on. The mascot takes the other side.

## Deploying

Set `NEXT_PUBLIC_SITE_URL` to the production URL (used for canonical links, the sitemap and Open Graph).
Without it the site falls back to `https://portfolio-tau-plum-50.vercel.app`.

## Notes

- Everything respects `prefers-reduced-motion`: smooth scrolling is off, the portrait is a still frame, and screens skip the dither veil.
- The portrait canvas redraws at about 25 fps and stops while the tab is hidden.
- Screens and cards on the page go through `next/image`, so they ship as AVIF or WebP at the right size.
