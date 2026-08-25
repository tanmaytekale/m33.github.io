import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/layout/PageHeader";
import Reveal from "@/components/ui/Reveal";
import EventCard from "@/components/cards/EventCard";
import NextUpHero from "@/components/events/NextUpHero";
import BigWords from "@/components/ui/BigWords";
import { getUpcomingEvents, getPastEvents } from "@/lib/eventsStore";

export const metadata: Metadata = {
  title: "Meetups · m33",
  description: "DeepTech Builders meetups, city by city. No panels, no pitches, no agenda.",
};

export default function EventsPage() {
  const upcoming = getUpcomingEvents();
  const past = getPastEvents();
  const [next, ...rest] = upcoming;

  return (
    <>
      <PageHeader
        eyebrow="Meetups"
        title="DeepTech Builders."
        description="A casual meetup for people building in deeptech, city by city. No panels. No pitches. No agenda."
      />

      {next && <NextUpHero event={next} />}

      {rest.length > 0 && (
        <section className="py-16 sm:py-20">
          <Container className="flex flex-col gap-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-2/50">
              Also upcoming
            </span>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((event, i) => (
                <Reveal key={event.slug} delay={(i % 3) * 0.06} className="h-full">
                  <EventCard event={event} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {past.length > 0 && (
        <section className="border-t border-line py-16 sm:py-20">
          <Container className="flex flex-col gap-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-2/50">
              Past meetups
            </span>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {past.map((event, i) => (
                <Reveal key={event.slug} delay={(i % 3) * 0.06} className="h-full">
                  <EventCard event={event} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {upcoming.length === 0 && past.length === 0 && (
        <Container className="py-24 text-center text-ink-2/60">
          Nothing on the calendar yet. Check back soon.
        </Container>
      )}

      <BigWords
        lines={["COME", "BUILD", "HISTORY."]}
        redIndex={2}
        fontIndex={2}
        align="center"
        note="ep0 already happened, you're late"
        className="border-t border-line"
      />
    </>
  );
}
