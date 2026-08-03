import Link from "next/link";
import EventCover from "@/components/events/EventCover";
import Tag from "@/components/ui/Tag";
import type { EventItem } from "@/lib/eventsStore";

export default function EventCard({ event }: { event: EventItem }) {
  return (
    <Link
      href={`/events/${event.slug}`}
      className="group grid gap-6 border-t border-line py-10 first:border-t-0 first:pt-0 sm:grid-cols-[220px_1fr] sm:gap-10"
    >
      <EventCover event={event} aspect="aspect-[4/3]" rounded="md" />
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <Tag tone={event.kind === "upcoming" ? "red" : "muted"}>
            {event.kind === "upcoming" ? "Upcoming" : "Past"}
          </Tag>
          <span className="font-mono text-[11px] uppercase tracking-wide text-ink-2/50">
            {event.dateLabel}
          </span>
        </div>
        <h3 className="font-display text-3xl tracking-tight text-ink transition-colors group-hover:text-red">
          {event.title}
        </h3>
        <p className="max-w-lg text-base leading-relaxed text-ink-2/75">{event.description}</p>
        <span className="text-sm text-ink-2/55">{event.location}</span>
      </div>
    </Link>
  );
}
