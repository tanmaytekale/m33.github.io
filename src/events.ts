import { useEffect, useState } from "react";
import snapshot from "../public/events.json";

/**
 * m33's events, as written by tools/sync-luma.mjs from the m33 luma calendar.
 * the page starts from the copy built into it, then asks the server for ./events.json
 * (which the sync keeps current) on load, every 5 minutes, and whenever the tab comes back.
 */

export interface Poster {
  readonly src: string;
  readonly width: number | null;
  readonly height: number | null;
}

export interface LumaEvent {
  readonly id: string;
  readonly url: string;
  readonly name: string;
  readonly start: string;
  readonly end: string | null;
  readonly timezone: string;
  readonly city: string | null;
  readonly venue: string | null;
  readonly online: boolean;
  readonly hosts: readonly string[];
  readonly free: boolean;
  readonly soldOut: boolean;
  readonly poster: Poster | null;
}

export interface EventsFeed {
  readonly calendarUrl: string;
  readonly updatedAt: string;
  readonly events: readonly LumaEvent[];
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
const str = (v: unknown): string | null => (typeof v === "string" && v.length > 0 ? v : null);
const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);

function parseEvent(v: unknown): LumaEvent | null {
  if (!isRecord(v)) return null;
  const id = str(v.id);
  const url = str(v.url);
  const name = str(v.name);
  const start = str(v.start);
  if (!id || !url || !name || !start || Number.isNaN(Date.parse(start))) return null;
  const p = v.poster;
  const posterSrc = isRecord(p) ? str(p.src) : null;
  return {
    id,
    url,
    name,
    start,
    end: str(v.end),
    timezone: str(v.timezone) ?? "Asia/Kolkata",
    city: str(v.city),
    venue: str(v.venue),
    online: v.online === true,
    hosts: Array.isArray(v.hosts) ? v.hosts.filter((h): h is string => typeof h === "string") : [],
    free: v.free !== false,
    soldOut: v.soldOut === true,
    poster: posterSrc && isRecord(p) ? { src: posterSrc, width: num(p.width), height: num(p.height) } : null,
  };
}

/** returns null for anything that is not a feed, so a bad file never blanks the page. */
export function parseFeed(v: unknown): EventsFeed | null {
  if (!isRecord(v) || !Array.isArray(v.events)) return null;
  const cal = isRecord(v.calendar) ? str(v.calendar.url) : null;
  return {
    calendarUrl: cal ?? "https://luma.com/m33hq",
    updatedAt: str(v.updatedAt) ?? "",
    events: v.events.map(parseEvent).filter((e): e is LumaEvent => e !== null),
  };
}

const BUILT_IN: EventsFeed = parseFeed(snapshot) ?? { calendarUrl: "https://luma.com/m33hq", updatedAt: "", events: [] };

export function useEvents(): { readonly feed: EventsFeed; readonly now: number } {
  const [feed, setFeed] = useState<EventsFeed>(BUILT_IN);
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    let alive = true;
    const load = async (): Promise<void> => {
      setNow(Date.now());
      try {
        const res = await fetch(`./events.json?t=${Date.now()}`, { cache: "no-store" });
        if (!res.ok) return;
        const next = parseFeed(await res.json());
        if (alive && next) setFeed((cur) => (cur.updatedAt === next.updatedAt ? cur : next));
      } catch {
        /* offline, or opened from a file: keep what the page was built with */
      }
    };
    void load();
    const timer = window.setInterval(() => void load(), 5 * 60_000);
    const onVisible = (): void => { if (document.visibilityState === "visible") void load(); };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      alive = false;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return { feed, now };
}

/** an event counts as over once its end has passed (or three hours after the start, when luma gives no end). */
export function splitEvents(events: readonly LumaEvent[], now: number): { upcoming: LumaEvent[]; past: LumaEvent[] } {
  const endOf = (e: LumaEvent): number => (e.end ? Date.parse(e.end) : Date.parse(e.start) + 3 * 3_600_000);
  const upcoming = events.filter((e) => endOf(e) >= now).sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
  const past = events.filter((e) => endOf(e) < now).sort((a, b) => Date.parse(b.start) - Date.parse(a.start));
  return { upcoming, past };
}

/* ------------------------------------------------------------- wording */

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"] as const;
const WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"] as const;

export const numberWord = (n: number): string => WORDS[n] ?? String(n);

/** m33 writes in lowercase and spells out "and". */
export const voice = (s: string): string => s.replace(/\s*&\s*/g, " and ").toLowerCase();

const CITY: Readonly<Record<string, string>> = { mumbai: "bombay", bengaluru: "bangalore" };
export const cityName = (c: string | null): string | null => (c ? (CITY[c.toLowerCase()] ?? c.toLowerCase()) : null);

function parts(iso: string, tz: string, opts: Intl.DateTimeFormatOptions): Record<string, string> {
  const out: Record<string, string> = {};
  for (const p of new Intl.DateTimeFormat("en-US", { timeZone: tz, ...opts }).formatToParts(new Date(iso))) out[p.type] = p.value;
  return out;
}

/** "05 dec 2026", in the event's own time zone. */
export function dateLabel(iso: string, tz: string): string {
  const p = parts(iso, tz, { day: "2-digit", month: "numeric", year: "numeric" });
  return `${p.day} ${MONTHS[Number(p.month) - 1] ?? ""} ${p.year}`;
}

const clock = (iso: string, tz: string): string => {
  const p = parts(iso, tz, { hour: "numeric", minute: "2-digit", hour12: true });
  return `${p.hour}:${p.minute} ${(p.dayPeriod ?? "").toLowerCase()}`;
};

/** "2:00 pm to 5:00 pm ist". */
export function timeLabel(e: LumaEvent): string {
  const zone = e.timezone === "Asia/Kolkata" ? "ist" : (parts(e.start, e.timezone, { timeZoneName: "short" }).timeZoneName ?? "").toLowerCase();
  const from = clock(e.start, e.timezone);
  return e.end ? `${from} to ${clock(e.end, e.timezone)} ${zone}` : `${from} ${zone}`;
}

/** "a, b and c". */
export function joinNames(names: readonly string[]): string {
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
