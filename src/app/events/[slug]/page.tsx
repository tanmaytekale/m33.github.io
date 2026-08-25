import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Container from "@/components/ui/Container";
import EventCover from "@/components/events/EventCover";
import EventInfoCard from "@/components/events/EventInfoCard";
import LumaEmbed from "@/components/events/LumaEmbed";
import Tag from "@/components/ui/Tag";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import OrbitalField from "@/components/ui/OrbitalField";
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
  return { title: `${event.title} · m33 Meetups`, description: event.description };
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
        <Container className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start lg:gap-14">
          <div className="flex flex-col gap-6">
            <Tag tone={event.kind === "upcoming" ? "red" : "muted"}>
              {event.kind === "upcoming" ? "Upcoming" : "Past"}
            </Tag>
            <h1 className="max-w-2xl font-display text-5xl tracking-tight text-ink balance sm:text-6xl lg:text-7xl">
              {event.title}
            </h1>
            <p className="max-w-2xl text-xl leading-relaxed text-ink-2/80 pretty">
              {event.longDescription}
            </p>
          </div>
          <EventInfoCard
            event={event}
            ctaHref={event.kind === "upcoming" ? event.lumaUrl : undefined}
            ctaLabel="Register on Luma →"
            className="lg:sticky lg:top-24"
          />
        </Container>
      </section>

      {event.kind === "upcoming" && event.lumaUrl ? (
        <section className="relative overflow-hidden border-t border-line bg-cream-2 py-16 sm:py-24">
          <OrbitalField
            variant="drift"
            tone="red"
            className="pointer-events-none absolute -right-[18%] -top-[28%] h-[600px] w-[600px] opacity-30"
          />
          <Container className="relative grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
            <Reveal>
              <EventCover event={event} rounded="xl" className="w-full" />
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col gap-5">
              <Tag tone="red">Live headcount</Tag>
              <h2 className="max-w-md font-display text-3xl tracking-tight text-ink balance sm:text-4xl">
                RSVPs, straight from Luma.
              </h2>
              <p className="max-w-md text-base leading-relaxed text-ink-2/70">
                The headcount below updates itself as people register. We&apos;re not typing
                that number in by hand, so it&apos;s never stale.
              </p>
              <LumaEmbed lumaUrl={event.lumaUrl} label="Live on Luma" live className="w-full" />
            </Reveal>
          </Container>
        </section>
      ) : (
        <>
          <Container className="py-16 sm:py-20">
            <Reveal className="mx-auto max-w-lg">
              <EventCover event={event} rounded="xl" />
            </Reveal>
          </Container>
          <section className="border-t border-line py-16 sm:py-20">
            <Container className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              <div className="flex flex-col gap-2 border-t border-line pt-4">
                <span className="font-mono text-[11px] uppercase tracking-wide text-ink-2/50">
                  Location
                </span>
                <span className="font-display text-3xl text-ink">{event.location}</span>
              </div>
            </Container>
          </section>
        </>
      )}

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
