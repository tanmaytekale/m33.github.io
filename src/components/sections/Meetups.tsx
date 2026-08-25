import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";
import Button from "@/components/ui/Button";
import OrbitalField from "@/components/ui/OrbitalField";
import EventCard from "@/components/cards/EventCard";
import { getUpcomingEvents, getPastEvents } from "@/lib/eventsStore";

export default function Meetups() {
  const upcoming = getUpcomingEvents();
  const past = getPastEvents();
  const featured = [...upcoming, ...past].slice(0, 3);
  const totalHosted = past.length;

  return (
    <section id="meetups" className="relative scroll-mt-18 overflow-hidden border-t border-line py-16 sm:py-24">
      <OrbitalField
        variant="drift"
        className="pointer-events-none absolute -right-[18%] -bottom-[35%] h-[600px] w-[600px] opacity-30"
      />
      <Container className="relative flex flex-col gap-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <Tag tone="red">Meetups</Tag>
              {totalHosted > 0 && (
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-2/40">
                  {totalHosted} hosted so far
                </span>
              )}
            </div>
            <h2 className="max-w-xl font-display text-4xl leading-[1.08] tracking-tight text-ink balance sm:text-5xl">
              We get in a room and build.
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-ink-2/80 pretty">
              No panels, no pitches, no agenda. Just people building across
              robotics, aerospace, biotech, chips, energy and defense, in one
              room, talking about what they&apos;re actually working on.
            </p>
          </div>
          <Button href="/events" variant="secondary">
            All meetups
          </Button>
        </div>

        {featured.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((event, i) => (
              <Reveal key={event.slug} delay={(i % 3) * 0.06} className="h-full">
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="border-t border-line pt-10 text-ink-2/60">
            Nothing on the calendar yet. The first one is coming together. Check back soon.
          </p>
        )}
      </Container>
    </section>
  );
}
