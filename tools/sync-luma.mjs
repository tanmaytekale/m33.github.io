#!/usr/bin/env node
/**
 * pulls the m33 calendar from luma into two things the site serves as plain files:
 *   <out>/events.json          every public event, normalised
 *   <out>/events/<id>-<hash>.* each event's luma poster, saved as it is on luma
 *
 * no dependencies, node 18+. run it by hand, from tools/serve.mjs, from netlify, or from the
 * github action in .github/workflows/sync-events.yml.
 *
 *   node tools/sync-luma.mjs                 writes into public/
 *   node tools/sync-luma.mjs --out dist      writes into dist/ (what tools/serve.mjs does)
 *   node tools/sync-luma.mjs --soft          a luma failure logs a warning and exits 0
 *   node tools/sync-luma.mjs --raw <dir>     offline: read <dir>/future.json, past.json, posters/
 *
 * a changed event or a swapped poster on luma shows up on the next run. an event that is
 * deleted or hidden on luma disappears on the next run. nothing is written when nothing changed.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const CALENDAR = { id: "cal-zcz6b7b2O1e5V1C", slug: "m33hq", name: "m33" };
const API = "https://api.lu.ma/calendar/get-items";
const CDN = "https://images.lumacdn.com/";
const POSTER_WIDTH = 900;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/* ------------------------------------------------------------------ network */

async function getBytes(url, tries = 3) {
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(25_000), headers: { "user-agent": "m33-site-sync" } });
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      return new Uint8Array(await res.arrayBuffer());
    } catch (err) {
      last = err;
      await new Promise((r) => setTimeout(r, 600 * (i + 1)));
    }
  }
  throw new Error(`${url}: ${last instanceof Error ? last.message : last}`);
}

async function listEntries(period, raw) {
  if (raw) return JSON.parse(await readFile(path.join(raw, `${period}.json`), "utf8")).entries ?? [];
  const entries = [];
  let cursor = null;
  for (let page = 0; page < 20; page++) {
    const q = new URLSearchParams({ calendar_api_id: CALENDAR.id, period, pagination_limit: "50" });
    if (cursor) q.set("pagination_cursor", cursor);
    const body = JSON.parse(new TextDecoder().decode(await getBytes(`${API}?${q}`)));
    entries.push(...(body.entries ?? []));
    cursor = body.next_cursor ?? null;
    if (!body.has_more || !cursor) break;
  }
  return entries;
}

/* ------------------------------------------------------------ image helpers */

/** png, jpeg or webp, read from the first bytes. luma's cdn does not always honour a format request. */
export function sniffImage(b) {
  const u32 = (o) => ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0;
  if (b.length > 24 && u32(0) === 0x89504e47) return { ext: "png", width: u32(16), height: u32(20) };
  if (b.length > 4 && b[0] === 0xff && b[1] === 0xd8) {
    let o = 2;
    while (o + 9 < b.length) {
      if (b[o] !== 0xff) { o++; continue; }
      const m = b[o + 1];
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
        return { ext: "jpg", height: (b[o + 5] << 8) | b[o + 6], width: (b[o + 7] << 8) | b[o + 8] };
      }
      o += 2 + ((b[o + 2] << 8) | b[o + 3]);
    }
    return { ext: "jpg", width: null, height: null };
  }
  if (b.length > 30 && String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP") {
    const kind = String.fromCharCode(...b.slice(12, 16));
    if (kind === "VP8X") return { ext: "webp", width: 1 + (b[24] | (b[25] << 8) | (b[26] << 16)), height: 1 + (b[27] | (b[28] << 8) | (b[29] << 16)) };
    if (kind === "VP8 ") return { ext: "webp", width: (b[26] | (b[27] << 8)) & 0x3fff, height: (b[28] | (b[29] << 8)) & 0x3fff };
    if (kind === "VP8L") { const v = b[21] | (b[22] << 8) | (b[23] << 16) | (b[24] << 24); return { ext: "webp", width: (v & 0x3fff) + 1, height: ((v >> 14) & 0x3fff) + 1 }; }
    return { ext: "webp", width: null, height: null };
  }
  return null;
}

/* --------------------------------------------------------------- normalise */

const clean = (s) => (typeof s === "string" ? s.trim() : "");

function venueOf(ev) {
  if (ev.location_type === "online") return "online";
  const a = ev.geo_address_info;
  return clean(a?.address) || null;
}

function normalise(entry) {
  const ev = entry.event ?? {};
  return {
    id: ev.api_id,
    slug: ev.url,
    url: `https://luma.com/${ev.url}`,
    name: clean(ev.name),
    start: ev.start_at,
    end: ev.end_at ?? null,
    timezone: ev.timezone ?? "Asia/Kolkata",
    city: clean(ev.geo_address_info?.city) || null,
    venue: venueOf(ev),
    online: ev.location_type === "online",
    hosts: (entry.hosts ?? []).map((h) => clean(h.name)).filter(Boolean),
    free: entry.ticket_info?.is_free ?? true,
    soldOut: entry.registration_availability === "sold-out" || entry.ticket_info?.is_sold_out === true,
    approval: entry.ticket_info?.require_approval === true,
    cover: ev.cover_url ?? null,
  };
}

/* ------------------------------------------------------------------- posters */

async function savePoster(e, outDir, raw, previous) {
  if (!e.cover) return null;
  const coverPath = e.cover.replace(CDN, "");
  const tag = createHash("sha1").update(coverPath).digest("hex").slice(0, 8);
  const old = previous?.poster;
  // same poster as last time and the file is still there: nothing to download
  if (old && old.tag === tag && old.src.startsWith("./events/")) {
    try {
      await readFile(path.join(outDir, "events", path.basename(old.src)));
      return old;
    } catch {
      /* file went missing: fetch it again */
    }
  }
  try {
    const bytes = raw
      ? new Uint8Array(await readFile(path.join(raw, "posters", `${coverPath.replace(/\//g, "_")}.webp`)))
      : await getBytes(`${CDN}cdn-cgi/image/fit=scale-down,width=${POSTER_WIDTH},quality=80,format=webp/${coverPath}`);
    const info = sniffImage(bytes);
    if (!info) throw new Error("not an image");
    const file = `${e.id}-${tag}.${info.ext}`;
    await mkdir(path.join(outDir, "events"), { recursive: true });
    await writeFile(path.join(outDir, "events", file), bytes);
    return { src: `./events/${file}`, width: info.width, height: info.height, tag };
  } catch (err) {
    console.warn(`  poster for "${e.name}" not saved (${err.message}); linking to luma's copy instead`);
    return { src: e.cover, width: null, height: null, tag };
  }
}

/* ---------------------------------------------------------------------- run */

/** @returns {Promise<{changed:boolean, count:number}>} */
export async function syncOnce({ out = path.join(root, "public"), raw = null } = {}) {
  const outDir = path.resolve(out);
  const jsonPath = path.join(outDir, "events.json");

  let previous = null;
  try { previous = JSON.parse(await readFile(jsonPath, "utf8")); } catch { /* first run */ }
  const prevById = new Map((previous?.events ?? []).map((e) => [e.id, e]));

  const entries = [...(await listEntries("future", raw)), ...(await listEntries("past", raw))];
  const seen = new Set();
  const events = [];
  for (const entry of entries) {
    const ev = entry.event;
    if (!ev?.api_id || seen.has(ev.api_id)) continue;
    if (ev.visibility && ev.visibility !== "public") continue;
    seen.add(ev.api_id);
    events.push(normalise(entry));
  }

  // luma returning nothing while we hold events is more likely an outage than every event being deleted
  if (events.length === 0 && (previous?.events?.length ?? 0) > 0) {
    throw new Error("luma returned no events; keeping the last good copy");
  }

  events.sort((a, b) => a.start.localeCompare(b.start));
  for (const e of events) {
    e.poster = await savePoster(e, outDir, raw, prevById.get(e.id));
    delete e.cover;
  }

  const body = { calendar: { ...CALENDAR, url: `https://luma.com/${CALENDAR.slug}` }, events };
  const same = previous && JSON.stringify({ calendar: previous.calendar, events: previous.events }) === JSON.stringify(body);
  if (same) return { changed: false, count: events.length };

  await mkdir(outDir, { recursive: true });
  await writeFile(jsonPath, JSON.stringify({ ...body, updatedAt: new Date().toISOString() }, null, 2) + "\n");

  // drop posters no event points at any more
  const keep = new Set(events.map((e) => e.poster && path.basename(e.poster.src)));
  try {
    for (const f of await readdir(path.join(outDir, "events"))) if (!keep.has(f)) await rm(path.join(outDir, "events", f));
  } catch { /* no events folder yet */ }

  return { changed: true, count: events.length };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const arg = (name) => { const i = process.argv.indexOf(name); return i > -1 ? process.argv[i + 1] : null; };
  const soft = process.argv.includes("--soft");
  try {
    const r = await syncOnce({ out: arg("--out") ?? path.join(root, "public"), raw: arg("--raw") });
    console.log(r.changed ? `luma: ${r.count} events, updated` : `luma: ${r.count} events, no change`);
  } catch (err) {
    console.error(`luma sync failed: ${err.message}`);
    process.exit(soft ? 0 : 1);
  }
}
