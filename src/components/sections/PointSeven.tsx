import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";
import Button from "@/components/ui/Button";
import OrbitalField from "@/components/ui/OrbitalField";
import { TALLY_FORM_ID } from "@/lib/config";

const STATS = [
  { value: "07", label: "Teams, per cohort" },
  { value: "45", label: "Days to build" },
  { value: "Hyderabad", label: "One shared warehouse" },
  { value: "24/7", label: "Machine + fab access" },
];

const TIMELINE = [
  { day: "Select", text: "Seven teams building aerospace and defense hardware get picked. No more, no less." },
  { day: "Build", text: "Every team moves into the same warehouse and builds under one roof, with access to every machine they need." },
  { day: "Access", text: "Fabrication, electronics, testing rigs, and operators who've actually shipped hardware before, all on tap." },
  { day: "Operate", text: "We run procurement and logistics, and handle the compliance that comes with testing and running an aerospace and defense company." },
  { day: "Demo", text: "Forty-five days later, the teams show what they built." },
];

export default function PointSeven() {
  return (
    <section id="program" className="relative scroll-mt-18 overflow-hidden border-t border-line bg-cream-2 py-16 sm:py-24">
      <OrbitalField
        variant="corner"
        tone="red"
        className="pointer-events-none absolute -right-[22%] -top-[26%] h-[650px] w-[650px] opacity-30"
      />
      <Container className="relative flex flex-col gap-10">
        <Reveal className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <Tag tone="red">The program</Tag>
            <Tag>Opens later</Tag>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-2/40">
              Cohort 01
            </span>
          </div>
          <div className="flex flex-wrap items-end gap-6">
            <span className="font-display text-7xl leading-none tracking-tight text-red sm:text-8xl">
              .7
            </span>
            <h2 className="max-w-xl font-display text-3xl leading-[1.1] tracking-tight text-ink balance sm:text-4xl">
              Seven builders. Forty-five days. One warehouse. We&apos;re
              calling it PointSeven.
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-relaxed text-ink-2/80 pretty">
            PointSeven is a residency for aerospace and defense builders.
            Seven teams move into the same warehouse, get access to every
            machine they need, and draw from a shared capital pool. We handle
            the compliance that comes with testing and running an aerospace
            and defense company, so the team just builds.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2 text-center">
              <span className="font-display text-3xl text-ink sm:text-4xl">{stat.value}</span>
              <span className="text-sm text-ink-2/60">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="relative flex flex-col pl-8 sm:pl-10">
          <div className="absolute bottom-2 left-1 top-2 w-px bg-red/30" aria-hidden="true" />
          {TIMELINE.map((item) => (
            <Reveal key={item.day} className="relative grid gap-1 py-5 sm:grid-cols-[160px_1fr] sm:gap-8">
              <span className="absolute -left-8 top-6 h-[8px] w-[8px] rounded-full bg-red sm:-left-10" />
              <span className="font-mono text-sm uppercase tracking-wide text-red">{item.day}</span>
              <p className="max-w-xl text-base leading-relaxed text-ink-2/80">{item.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-col items-start gap-4 border-t border-line pt-8">
          <p className="max-w-lg text-lg leading-relaxed text-ink-2/80">
            PointSeven isn&apos;t open yet, but the community is. Join now and
            you&apos;ll be first to know the moment applications open.
          </p>
          <Button tallyOpen={TALLY_FORM_ID} size="lg">
            Join the community
          </Button>
        </div>
      </Container>
    </section>
  );
}
