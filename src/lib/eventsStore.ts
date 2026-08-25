import fs from "node:fs";
import path from "node:path";

/**
 * What you actually type into content/events.json for a new event.
 * Everything else (slug, dateLabel, kind, tone) is derived automatically
 * so adding an event never means hand-computing a status or a display date.
 */
export type RawEvent = {
  /** Used to build the URL slug unless `slug` is set explicitly. */
  title: string;
  /** ISO date, e.g. "2026-09-26". Whether the event shows as "upcoming" or "past" is derived from this vs. today. */
  date: string;
  location: string;
  /** Short one-liner shown on cards. */
  description: string;
  /** Longer copy shown on the event's own page. */
  longDescription: string;
  timeRange?: string;
  /** Path under /public to a real cover image, e.g. "/events/dbb-ep1.png". Falls back to a generated cover when unset. */
  coverImage?: string;
  /** External Luma event page for registration/RSVP and the live headcount embed. */
  lumaUrl?: string;
  /** Override the auto-generated slug if you want a specific URL. */
  slug?: string;
};

export type EventItem = RawEvent & {
  id: string;
  slug: string;
  dateLabel: string;
  kind: "upcoming" | "past";
  tone: "ink" | "red" | "cream" | "silver";
};

const TONES: EventItem["tone"][] = ["ink", "red", "cream", "silver"];

const DATA_PATH = path.join(process.cwd(), "content", "events.json");

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatDateLabel(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function hashToIndex(value: string, length: number) {
  let hash = 0;
  for (let i = 0; i < value.length; i++) hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  return hash % length;
}

function deriveEvent(raw: RawEvent): EventItem {
  const slug = raw.slug ?? slugify(raw.title);
  const today = new Date().toISOString().slice(0, 10);
  return {
    ...raw,
    id: slug,
    slug,
    dateLabel: formatDateLabel(raw.date),
    kind: raw.date >= today ? "upcoming" : "past",
    tone: TONES[hashToIndex(slug, TONES.length)],
  };
}

export function readEvents(): EventItem[] {
  try {
    const raw = fs.readFileSync(DATA_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((event: RawEvent) => deriveEvent(event));
  } catch {
    return [];
  }
}

export function getEventBySlug(slug: string) {
  return readEvents().find((e) => e.slug === slug);
}

export function getUpcomingEvents() {
  return readEvents()
    .filter((e) => e.kind === "upcoming")
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function getPastEvents() {
  return readEvents()
    .filter((e) => e.kind === "past")
    .sort((a, b) => b.date.localeCompare(a.date));
}
