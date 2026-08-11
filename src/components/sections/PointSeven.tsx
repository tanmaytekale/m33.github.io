import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";
import Button from "@/components/ui/Button";
import OrbitalField from "@/components/ui/OrbitalField";
import { TALLY_FORM_ID } from "@/lib/config";

const STATS = [
  { value: "07", label: "Builders, per cohort" },
  { value: "₹4,00,000", label: "Per team, no strings" },
  { value: "90", label: "Days to build" },
  { value: "Day 91", label: "D-Day, Bengaluru" },
];

const TIMELINE = [
  { day: "Day 00", text: "Seven teams get selected. No more, no less. You get the cash, the camera kit, and a very firm deadline." },
  { day: "Day 45", text: "Roughly the point where something breaks in a way you didn't plan for. This is normal. Keep the camera rolling." },
  { day: "Day 90", text: "Build stops. Whatever exists on the bench at midnight is what walks on stage." },
  { day: "Day 91 — D-Day", text: "You're in Bengaluru, on a stage, in front of companies, investors and whoever else decided to show up. Pitch the thing, not the plan for the thing." },
];

export default function PointSeven() {
  return (
    <section id="program" className="relative scroll-mt-24 overflow-hidden border-t border-line bg-cream-2 py-16 sm:py-24">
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
              Seven builders. Ninety days. One stage. We&apos;re calling it
              PointSeven.
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-relaxed text-ink-2/80 pretty">
            Seven stupidly ambitious ideas and the team that has balls to make it happen.
            Each team gets cash, a full video kit to document the
            entire non-linear mess of actually building something, and a hard
            deadline instead of a soft one.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span className="font-display text-3xl text-ink sm:text-4xl">{stat.value}</span>
              <span className="text-sm text-ink-2/60">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="relative flex flex-col pl-8 sm:pl-10">
          <div className="absolute bottom-2 left-1 top-2 w-px bg-red/30" aria-hidden="true" />
          {TIMELINE.map((item) => (
            <Reveal key={item.day} className="relative grid gap-1 py-5 sm:grid-cols-[160px_1fr] sm:gap-8">
              <span className="absolute -left-8 top-2 h-[8px] w-[8px] rounded-full bg-red sm:-left-10" />
              <span className="font-mono text-sm uppercase tracking-wide text-red">{item.day}</span>
              <p className="max-w-xl text-base leading-relaxed text-ink-2/80">{item.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-2/50">
              Who&apos;s eligible
            </span>
            <p className="text-base leading-relaxed text-ink-2/80">
              14 to 26. Mumbai, Bengaluru, Hyderabad today — Delhi, Chennai
              and Pune next. That band is a proxy, not the thesis: the real
              rule is we bet on builders before anyone else does.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-2/50">
              What we&apos;re actually scoring
            </span>
            <p className="text-base leading-relaxed text-ink-2/80">
              An 18-year-old at 6/10 skill but learning at 10/10 beats a
              25-year-old at 9/10 skill learning at 4/10. Trajectory beats a
              head start.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col items-start gap-4 border-t border-line pt-8">
          <p className="max-w-lg text-lg leading-relaxed text-ink-2/80">
            PointSeven isn&apos;t open yet — the community is. Join now and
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
