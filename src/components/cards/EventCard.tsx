import Link from "next/link";
import EventCover from "@/components/events/EventCover";
import Tag from "@/components/ui/Tag";
import type { EventItem } from "@/lib/eventsStore";

export default function EventCard({ event }: { event: EventItem }) {
  return (
    <Link
      href={`/events/${event.slug}`}
      className="group flex h-full flex-col gap-4 rounded-2xl border border-line bg-paper p-4 shadow-[0_1px_2px_rgba(28,23,18,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(28,23,18,0.28)]"
    >
      <EventCover event={event} aspect="aspect-square" rounded="lg" />
      <div className="flex flex-1 flex-col gap-2 px-1 pb-1">
        <div className="flex flex-wrap items-center gap-2">
          <Tag tone={event.kind === "upcoming" ? "red" : "muted"}>
            {event.kind === "upcoming" ? "Upcoming" : "Past"}
          </Tag>
          <span className="font-mono text-[11px] uppercase tracking-wide text-ink-2/50">
            {event.dateLabel}
          </span>
        </div>
        <h3 className="font-display text-2xl tracking-tight text-ink transition-colors group-hover:text-red">
          {event.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-ink-2/70">{event.description}</p>
        <span className="mt-auto text-xs text-ink-2/55">{event.location}</span>
      </div>
    </Link>
  );
}
