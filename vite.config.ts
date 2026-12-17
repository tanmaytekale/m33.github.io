import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { SECTION_PATHS } from "./src/sections";

/**
 * writes dist/pointseven.html, dist/about.html and so on: copies of the home page, one per section address.
 * static hosts (netlify, cloudflare pages, github pages, vercel with cleanUrls) serve m33hq.com/pointseven from
 * pointseven.html, and the page scrolls itself to the section. the copies sit next to index.html, so ./assets still resolves.
 */
const sectionPages = (): Plugin => ({
  name: "m33-section-pages",
  apply: "build",
  enforce: "post", // after vite has written index.html into the bundle
  generateBundle(_options, bundle) {
    const home = bundle["index.html"];
    if (home?.type !== "asset") throw new Error("index.html missing from the build");
    for (const path of Object.keys(SECTION_PATHS)) this.emitFile({ type: "asset", fileName: `${path}.html`, source: home.source });
  },
});

export default defineConfig({
  base: "./",
  plugins: [react(), sectionPages()],
  build: {
    sourcemap: false,
    rollupOptions: {
      // two pages: the site, and the full events list. (hero-lab.html is a design draft: dev server only, never published.)
      input: { main: "index.html", events: "events.html" },
    },
  },
});
