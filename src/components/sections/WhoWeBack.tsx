import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Marginalia from "@/components/ui/Marginalia";
import { cn } from "@/lib/utils";

const ARCHETYPES = [
  {
    name: "The Builder",
    note: "started at fourteen. owns a soldering iron. breaks things on the way to making them work.",
  },
  {
    name: "The Researcher",
    note: "reads papers for fun. obsessed with one field, on purpose.",
  },
  {
    name: "The Hacker",
    note: "reverse-engineers everything they touch. automates their own life by default.",
  },
  {
    name: "The Generalist",
    note: "rockets one minute, typography the next. never just one thing.",
  },
];

const SCORES = [
  { label: "Ambition", value: 5 },
  { label: "Curiosity", value: 5 },
  { label: "Taste", value: 4 },
  { label: "Execution", value: 4 },
  { label: "Technical depth", value: 4 },
  { label: "Polymath", value: 4 },
];

export default function WhoWeBack() {
  return (
    <section id="who" className="relative scroll-mt-24 overflow-hidden border-t border-line py-16 sm:py-24">
      <Container className="relative flex flex-col gap-14">
        <SectionHeading
          eyebrow="Who we back"
          title="Not résumés. Not pedigree. People who build the craziest shit."
          description="Credentials are a lagging indicator — by the time they exist, everyone else has already noticed the builder too. We're looking earlier than that: for ambition, taste, and the kind of obsession that doesn't ask permission."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ARCHETYPES.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.05} className="flex flex-col gap-2 border-t border-line pt-5">
              <span className="font-display text-xl text-ink">{a.name}</span>
              <span className="text-sm leading-relaxed text-ink-2/70">{a.note}</span>
            </Reveal>
          ))}
        </div>

        <Reveal className="flex flex-col gap-6 border-t border-line pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl text-ink">How we actually score it</h3>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-2/50">
              never asked directly — inferred from evidence
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {SCORES.map((s) => (
              <div key={s.label} className="flex items-center justify-between gap-4">
                <span className="text-sm text-ink-2/80">{s.label}</span>
                <div className="flex gap-1" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, i) => (
                    <span
                      key={i}
                      className={cn("h-2 w-2 rounded-full", i < s.value ? "bg-red" : "bg-ink/15")}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-2/50">
            priority order: ambition → curiosity → polymath → taste
          </p>

          <Marginalia rotate={-2} className="self-start text-ink-2/50">
            not a real founder&apos;s file, we promise.
          </Marginalia>
        </Reveal>
      </Container>
    </section>
  );
}
