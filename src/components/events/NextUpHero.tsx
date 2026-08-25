import Link from "next/link";
import EventCover from "@/components/events/EventCover";
import EventInfoCard from "@/components/events/EventInfoCard";
import Tag from "@/components/ui/Tag";
import type { EventItem } from "@/lib/eventsStore";

export default function NextUpHero({ event }: { event: EventItem }) {
  return (
    <Link
      href={`/events/${event.slug}`}
      className="group grid gap-0 border-b border-line bg-ink text-cream lg:grid-cols-2"
    >
      <div className="p-6 sm:p-10">
        <EventCover event={event} aspect="aspect-square" rounded="xl" className="w-full" />
      </div>

      <div className="flex flex-col justify-center gap-6 p-6 sm:p-14">
        <Tag tone="red" className="w-fit border-cream/40 text-cream">
          Next up
        </Tag>
        <h2 className="font-display text-4xl uppercase leading-[0.95] tracking-tight text-cream sm:text-5xl lg:text-6xl">
          {event.title}
        </h2>
        <p className="max-w-lg text-lg leading-relaxed text-cream/80">{event.description}</p>

        <EventInfoCard event={event} className="max-w-sm" />

        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-medium text-ink transition-transform duration-300 group-hover:-translate-y-0.5">
          [ Come build ]
        </span>
      </div>
    </Link>
  );
}
