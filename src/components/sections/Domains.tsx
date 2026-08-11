import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const DOMAINS = [
  {
    name: "Space Technologies",
    note: "launch systems and orbital infrastructure — the stuff that makes us multi-planetary.",
  },
  {
    name: "Robotics & Autonomous Systems",
    note: "industrial and humanoid machines that extend what a human can do.",
  },
  {
    name: "Aerospace & Aviation",
    note: "aircraft, eVTOL, and the avionics engineering the future of flight.",
  },
  {
    name: "Advanced Manufacturing",
    note: "smart factories and industrial AI — what builds the things that build the future.",
  },
  {
    name: "Energy & Power Systems",
    note: "nuclear, fusion, storage — the abundant-energy problem, actually being worked on.",
  },
  {
    name: "Defense & Strategic Technologies",
    note: "autonomous, sensing, and secure-comms systems for national security.",
  },
  {
    name: "Computing Infrastructure",
    note: "semiconductors and AI accelerators — the physical floor everything else runs on.",
  },
  {
    name: "Biotechnology & Bioengineering",
    note: "synthetic biology and precision medicine engineering human health.",
  },
  {
    name: "Brain-Computer Interfaces & Neurotechnology",
    note: "neural implants and interfaces that augment human cognition.",
  },
  {
    name: "Advanced Materials & Instrumentation",
    note: "the composites and sensors every other breakthrough quietly depends on.",
  },
];

export default function Domains() {
  return (
    <section id="domains" className="relative scroll-mt-24 overflow-hidden border-t border-line py-16 sm:py-24">
      <Container className="relative flex flex-col gap-12">
        <SectionHeading
          eyebrow="What we back"
          title="Ten frontiers. Hard, capital-intensive, and slow to reward anyone without an institution behind them."
          description="Exactly the conditions where removing obstacles matters most."
        />

        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {DOMAINS.map((d, i) => (
            <Reveal
              key={d.name}
              delay={(i % 2) * 0.05}
              className="flex gap-4 border-t border-line pt-4"
            >
              <span className="font-mono text-sm text-red/70">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex flex-col gap-1">
                <span className="font-display text-lg text-ink">{d.name}</span>
                <span className="text-sm leading-relaxed text-ink-2/70">{d.note}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
