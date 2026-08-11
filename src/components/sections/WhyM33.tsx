import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";
import Marginalia from "@/components/ui/Marginalia";
import OrbitalField from "@/components/ui/OrbitalField";

export default function WhyM33() {
  return (
    <section id="why" className="relative scroll-mt-24 overflow-hidden border-t border-line py-16 sm:py-24">
      <OrbitalField
        variant="drift"
        className="pointer-events-none absolute -left-[20%] -bottom-[30%] h-[600px] w-[600px] opacity-40"
      />
      <Container className="relative grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
        <Reveal className="flex flex-col gap-6">
          <Tag tone="red">Why m33</Tag>
          <h2 className="max-w-xl font-display text-4xl leading-[1.08] tracking-tight text-ink balance sm:text-5xl">
            Slide decks get funded every day in this country. Machines almost
            never do.
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-ink-2/80 pretty">
            Deeptech doesn&apos;t fail in a boardroom. It fails on a
            workbench, at 2am, when the thing you built almost works and
            almost takes your eyebrows off with it.
          </p>
          <p className="max-w-md text-lg leading-relaxed text-ink-2/80 pretty">
            m33 exists for the people who&apos;d rather be in that room than
            the one with the term sheet. Show us the thing that&apos;s
            half-built in your garage. We&apos;ll worry about the pitch
            later — or not at all.
          </p>
          <p className="max-w-md text-lg leading-relaxed text-ink-2/80 pretty">
            This started with a lunar rover, not a strategy memo. Building
            one in India, we kept hitting a wall that had nothing to do with
            talent — nobody takes a serious bet on a young builder before
            they&apos;ve already proven themselves. Then we saw the US do
            the opposite: same age, same rawness, a real bet made years
            earlier. So we asked the only question worth asking — why
            don&apos;t we have this here?
          </p>
          <p className="max-w-md text-lg leading-relaxed text-ink-2/80 pretty">
            Every fund on earth is built on the same assumption: capital
            creates companies. We don&apos;t buy it. Builders create
            companies — capital, mentors and infrastructure just decide how
            fast. So we start with the builder, not the pitch, and spend the
            rest of our time removing what&apos;s in their way.
          </p>

          <Marginalia
            rotate={2}
            className="max-w-[260px] whitespace-normal self-start text-ink-2/50 sm:max-w-none sm:whitespace-nowrap"
          >
            also: mach 33 is the escape velocity of earth on sea level.
          </Marginalia>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/creation-of-adam.png"
            alt="Detail of Michelangelo's Creation of Adam — two hands almost touching"
            className="aspect-[4/5] w-full rounded-2xl object-cover"
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-2/45">
            Fig. 01 — closest thing we have to a mission statement
          </span>
        </Reveal>
      </Container>
    </section>
  );
}
