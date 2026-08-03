import fs from "node:fs";
import path from "node:path";

export type EventItem = {
  id: string;
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  location: string;
  kind: "upcoming" | "past";
  description: string;
  longDescription: string;
  timeRange?: string;
  attendees?: number;
  tone: "ink" | "red" | "cream" | "silver";
  /** Path under /public to a real cover image, e.g. "/events/dbb-ep1.png". Falls back to the generative cover when unset. */
  coverImage?: string;
  /** External Luma event page for registration/RSVP. */
  lumaUrl?: string;
};

const DATA_PATH = path.join(process.cwd(), "content", "events.json");

export function readEvents(): EventItem[] {
  try {
    const raw = fs.readFileSync(DATA_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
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
