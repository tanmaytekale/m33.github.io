# m33

The marketing site for m33 — a community for deeptech builders. Built with
Next.js (App Router) and Tailwind CSS, deployed as a static export to GitHub
Pages at [m33hq.com](https://m33hq.com).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

- `src/app` — routes (App Router). `page.tsx` is the homepage; `events/` is
  the meetups listing and per-event pages.
- `src/components` — `sections/` (page-level blocks), `ui/` (shared
  primitives like `Button`, `BigWords`, `OrbitalField`), `events/` and
  `cards/` (event-specific pieces), `layout/` (navbar, footer, page header).
- `src/lib` — `eventsStore.ts` reads meetup data from `content/events.json`;
  `config.ts` holds the Tally form ID; `founders.ts` is the roster shown in
  the "room, abstracted" section.
- `content/events.json` — the source of truth for meetups (past + upcoming).
  Edit this file and rebuild to add or change an event — there is no admin
  UI, since the site is a static export with no server to back one.

## Editing meetups

Add or edit an entry in `content/events.json` (see `EventItem` in
`src/lib/eventsStore.ts` for the shape), then rebuild. Each event gets its
own static page at `/events/<slug>`, pre-rendered at build time via
`generateStaticParams`.

## Deployment

This is a fully static export (`output: "export"` in `next.config.ts`) —
no API routes, no server-rendered pages. `npm run build` produces the site
in `out/`.

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and
publishes `out/` to GitHub Pages. The `public/CNAME` file keeps the custom
domain (`m33hq.com`) pointed at the deploy.
