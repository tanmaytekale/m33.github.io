import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const DOMAINS = [
  {
    name: "Space Technologies",
    note: "launch systems and orbital infrastructure: the stuff that makes us multi-planetary.",
  },
  {
    name: "Robotics & Autonomous Systems",
    note: "industrial and humanoid machines that extend what a human can do.",
  },
  {
    name: "Defense & Strategic Technologies",
    note: "autonomous, sensing, and secure-comms systems for national security.",
  },
  {
    name: "Biotechnology & Bioengineering",
    note: "synthetic biology and precision medicine engineering human health.",
  },
  {
    name: "Brain-Computer Interfaces & Neurotechnology",
    note: "neural implants and interfaces that augment human cognition.",
  },
];

export default function Domains() {
  return (
    <section id="domains" className="relative scroll-mt-18 overflow-hidden border-t border-line py-16 sm:py-24">
      <Container className="relative flex flex-col gap-12">
        <SectionHeading
          eyebrow="What we back"
          title="Five frontiers. Hard, capital-intensive, and slow to reward anyone without an institution behind them."
          description="Exactly the conditions where removing obstacles matters most."
        />

        <div className="flex flex-col">
          {DOMAINS.map((d, i) => (
            <Reveal
              key={d.name}
              delay={i * 0.04}
              className="grid grid-cols-[3rem_1fr] items-baseline gap-x-4 gap-y-1 border-t border-line py-5 sm:grid-cols-[3rem_20rem_1fr] sm:gap-x-6 sm:py-6"
            >
              <span className="font-mono text-sm text-red/70">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-lg text-ink">{d.name}</span>
              <span className="col-start-2 row-start-2 text-sm leading-relaxed text-ink-2/70 sm:col-start-auto sm:row-start-auto">
                {d.note}
              </span>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
