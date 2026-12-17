# m33 + pointseven site

One-page site for m33 with pointseven as the focus. TypeScript, React 19, Vite.
Fonts are self-hosted from npm (Bowlby One for the single title per screen, Mona Sans variable for everything else; both SIL OFL).

```
npm install
npm run dev        # http://localhost:5173
npm run build      # typechecks, then builds to dist/
```

## Where things are

| what | where |
| --- | --- |
| all copy, numbers, sources | `src/content.ts` |
| the events section (reads luma) | `src/components/Events.tsx`, `src/events.ts` |
| the luma sync | `tools/sync-luma.mjs`, `tools/serve.mjs`, `.github/workflows/deploy.yml` (every 3 hours) |
| brand tokens, layout, motion | `src/styles/site.css` |
| the orbit motif (seven teams, one warehouse) | `src/components/OrbitField.tsx` |
| the three team drawings (day 1 / day 45) | `src/components/TeamArt.tsx` |
| rough printed-edge filter for the title | `src/App.tsx` (`RoughEdgeFilter`) |

## Brand rules this follows (m33 brand bible v1.0)

- `m33` is lowercase everywhere, including file and component names.
- Red ground is the grain texture; cream and ink carry the reading. Orange appears only as a status dot and the one closing button.
- One Bowlby One title per screen (hero and close). Everything else is Mona Sans.
- No fades, no drop shadows, no boxes behind text. Things pop on hover (0.3 s, ease-out-back). Reduced motion is respected.
- Every number carries its source. Paintings carry their credit.

## Open items (search `src/content.ts` for `[add`)

- `[add link]`: the x, instagram and linkedin profiles.
- `[add when decided]`: cohort 2+ terms for patrons and teams.

## Assets that should be swapped for the originals

These were recovered from the pdfs because the `m33-brand-system-v1.0` folder wasn't reachable:

- `public/brand/m33-wordmark-cream.png`: extracted from the brand bible, exact `#FFFCE1`. Replace with `assets/brand/m33-wordmark-cream.png`.
- `public/brand/m33-red-grain-tile.jpg`: rebuilt from clean areas of the patron deck cover (mean 173.5, 31.5, 45.5, sd 7.76, matching the bible). Replace with `m33-red-grain-1000.png` and set `background-size: 1000px` in `site.css`.
- `public/brand/creation-of-adam-detail.jpg`: the bible's public-domain crop, finished with the bible's glow and grain recipe.
- The three team drawings are illustrative stand-ins, matching the "illustrative teams" in the deck. Real builder photographs replace them once teams are picked.
- `public/favicon.svg` is a placeholder (orbit motif), not the wordmark.

## view it on your pc

double-click `start.bat`. it serves the built site in `dist/` at http://localhost:4173 and opens your browser.

## change the site

`npm install`, then `npm run dev` for live editing and `npm run build` to rebuild `dist/`.

## add a photo

1. save the photo, then run `py tools/finish.py your-photo.jpg public/photos/frontier-space.jpg` (use `--cx 0.3` to move the crop left, `--cx 0.7` right).
2. in `src/content.ts`, set that slot's `src`, `alt` and `credit` in `PHOTOS`.
3. `npm run build`.

## put it on the internet

drag the `dist/` folder onto https://app.netlify.com/drop.

## Events from luma

The events section is not typed by hand. `tools/sync-luma.mjs` reads the public m33 luma calendar (`cal-zcz6b7b2O1e5V1C`, luma.com/m33hq) and writes `events.json` plus each event's luma poster into `public/events/`.

- New event on luma: it appears on the next sync, as "next" if it is in the future, with its poster.
- Event edited on luma (title, date, time, venue, sold out, poster): the next sync overwrites it. A swapped poster is downloaded again.
- Event deleted or hidden on luma: it disappears on the next sync, and its poster file is removed.
- If luma is unreachable or returns nothing, the last good copy is kept.
- The page re-reads `./events.json` on load, every 5 minutes and when the tab comes back, and moves an event from "next" to "so far" once its end time passes, so a sync is all it needs. No rebuild.

Where the sync runs:

| where | how |
| --- | --- |
| on your PC | `start.bat` runs `tools/serve.mjs`: serves `dist/` and syncs every 10 minutes. Needs node 18+. |
| public site | `.github/workflows/sync-events.yml` syncs every 30 minutes and commits changes. A host that builds on push (netlify, vercel, cloudflare pages) redeploys by itself. `netlify.toml` also syncs at the start of every build. |
| by hand | `node tools/sync-luma.mjs` (into `public/`) or `node tools/sync-luma.mjs --out dist` |

Luma's calendar endpoint cannot be called from another website's browser (no cross-origin access), which is why the sync runs on a server or the PC and the page reads the file it writes.
