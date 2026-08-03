import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Container from "@/components/ui/Container";
import EventCover from "@/components/events/EventCover";
import Tag from "@/components/ui/Tag";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { getEventBySlug, readEvents } from "@/lib/eventsStore";
import { TALLY_FORM_ID } from "@/lib/config";

export function generateStaticParams() {
  return readEvents().map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return {};
  return { title: `${event.title} — m33 Meetups`, description: event.description };
}

export default async function EventDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  return (
    <>
      <section className="border-b border-line py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-wrap items-center gap-3">
            <Tag tone={event.kind === "upcoming" ? "red" : "muted"}>
              {event.kind === "upcoming" ? "Upcoming" : "Past"}
            </Tag>
            <span className="font-mono text-[11px] uppercase tracking-wide text-ink-2/50">
              {event.dateLabel} · {event.location}
              {event.timeRange ? ` · ${event.timeRange}` : ""}
            </span>
          </div>
          <h1 className="max-w-4xl font-display text-5xl tracking-tight text-ink balance sm:text-6xl lg:text-7xl">
            {event.title}
          </h1>
          <p className="max-w-2xl text-xl leading-relaxed text-ink-2/80 pretty">
            {event.longDescription}
          </p>
          {event.lumaUrl && (
            <a
              href={event.lumaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex w-fit items-center justify-center gap-2 rounded-full bg-red px-6 py-3 text-sm font-medium text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-2"
            >
              {event.kind === "upcoming" ? "Register on Luma →" : "View on Luma →"}
            </a>
          )}
        </Container>
      </section>

      <Container className="py-16 sm:py-20">
        <Reveal className="mx-auto max-w-lg">
          <EventCover event={event} rounded="xl" />
        </Reveal>
      </Container>

      <section className="border-t border-line py-16 sm:py-20">
        <Container className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {[
            { label: event.kind === "upcoming" ? "Registered" : "Attended", value: event.attendees },
            { label: "Location", value: event.location },
          ]
            .filter((stat) => stat.value !== undefined)
            .map((stat) => (
              <div key={stat.label} className="flex flex-col gap-2 border-t border-line pt-4">
                <span className="font-mono text-[11px] uppercase tracking-wide text-ink-2/50">
                  {stat.label}
                </span>
                <span className="font-display text-3xl text-ink">{stat.value}</span>
              </div>
            ))}
        </Container>
      </section>

      <section className="border-t border-line py-16">
        <Container className="flex flex-col items-center gap-6 text-center">
          <p className="font-display text-3xl tracking-tight text-ink balance sm:text-4xl">
            Want to be in the room next time?
          </p>
          <Button tallyOpen={TALLY_FORM_ID}>Join m33</Button>
          <Link href="/events" className="text-sm text-ink-2/60 hover:text-red">
            ← Back to all meetups
          </Link>
        </Container>
      </section>
    </>
  );
}
