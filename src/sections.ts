/**
 * the home page sections that have their own address, e.g. m33hq.com/pointseven.
 * address -> the section's id on the page. the build writes a copy of the home page for each address
 * (see vite.config.ts), so any static host serves it, and the page then scrolls to the section.
 * "events" is left out on purpose: m33hq.com/events is the full events page (events.html).
 */
export const SECTION_PATHS: Readonly<Record<string, string>> = {
  about: "m33",
  frontiers: "frontiers",
  pointseven: "pointseven",
  "for-founders": "for-founders",
  "the-room": "the-room",
  "who-we-pick": "who-we-pick",
};
