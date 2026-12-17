#!/usr/bin/env node
/**
 * serves dist/ on http://localhost:4173 and re-reads the m33 luma calendar every 10 minutes,
 * so a new or edited event shows up on the open page without a rebuild. needs node 18+ only.
 *   node tools/serve.mjs [--port 4173] [--every 10] [--host 127.0.0.1]
 * it only answers this computer (127.0.0.1) unless you pass --host 0.0.0.0 to show it on your network.
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { syncOnce } from "./sync-luma.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const arg = (name, fallback) => { const i = process.argv.indexOf(name); return i > -1 ? process.argv[i + 1] : fallback; };
const port = Number(arg("--port", 4173));
const everyMin = Number(arg("--every", 10));
const host = arg("--host", "127.0.0.1");

// the same protection a real host should send (see public/_headers).
// the sha256 is the google tag manager snippet in index.html and events.html: change the snippet, change the hash.
const SECURITY = {
  "content-security-policy":
    "default-src 'self'; script-src 'self' 'sha256-WFRMLsMGdvJeEZAYZrUympeBpc2cT0AELK1vPulFTTM=' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://images.lumacdn.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com; font-src 'self'; connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "DENY",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "cross-origin-opener-policy": "same-origin",
};

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".woff2": "font/woff2", ".woff": "font/woff", ".ico": "image/x-icon",
};

async function sync() {
  try {
    const r = await syncOnce({ out: dist });
    console.log(`${new Date().toLocaleTimeString()}  luma: ${r.count} events${r.changed ? ", updated" : ", no change"}`);
  } catch (err) {
    console.warn(`${new Date().toLocaleTimeString()}  luma sync skipped: ${err.message}`);
  }
}

createServer(async (req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { allow: "GET, HEAD", ...SECURITY }).end();
    return;
  }
  let rel;
  try {
    rel = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname);
  } catch {
    res.writeHead(400, { "content-type": "text/plain", ...SECURITY }).end("bad request"); // a broken %-code must not crash the server
    return;
  }
  if (rel.length > 1 && rel.endsWith("/")) {
    // /pointseven/ -> /pointseven, so the page's ./assets links still point at the right folder
    res.writeHead(301, { location: rel.replace(/\/+$/, "") + (new URL(req.url ?? "/", "http://localhost").search), ...SECURITY }).end();
    return;
  }
  if (rel === "/") rel += "index.html";
  if (!path.extname(rel)) rel += ".html";
  const file = path.normalize(path.join(dist, rel));
  if (!file.startsWith(dist + path.sep) || rel.includes("\0")) { res.writeHead(403, SECURITY).end(); return; }
  try {
    const info = await stat(file);
    if (!info.isFile()) throw new Error("not a file");
    const modified = new Date(Math.floor(info.mtimeMs / 1000) * 1000);
    const hashed = rel.startsWith("/assets/"); // vite names these by their content, so they never change
    const headers = {
      "content-type": TYPES[path.extname(file).toLowerCase()] ?? "application/octet-stream",
      "cache-control": rel === "/events.json" ? "no-store" : hashed || rel.startsWith("/events/") ? "public, max-age=31536000, immutable" : "no-cache",
      "last-modified": modified.toUTCString(),
      ...SECURITY,
    };
    const since = req.headers["if-modified-since"];
    if (since && rel !== "/events.json" && new Date(since) >= modified) {
      res.writeHead(304, headers).end(); // unchanged: the browser keeps its copy instead of downloading it again
      return;
    }
    res.writeHead(200, headers);
    res.end(req.method === "HEAD" ? undefined : await readFile(file));
  } catch {
    res.writeHead(404, { "content-type": "text/plain", ...SECURITY }).end("not found");
  }
}).listen(port, host, () => console.log(`m33 site: http://localhost:${port}  (luma checked every ${everyMin} min, close this window to stop)`));

await sync();
setInterval(sync, everyMin * 60_000);
