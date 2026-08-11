import Container from "@/components/ui/Container";
import Marginalia from "@/components/ui/Marginalia";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const LINES = ["FIND THE BUILDERS.", "REMOVE THE OBSTACLES.", "MOVE HUMANITY FORWARD."];

/** The opening thesis, stated as plainly as the source document states it. */
export default function Manifesto() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-ink py-16 sm:py-24">
      <Container className="relative flex flex-col gap-8">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-cream/40">
          Not an investment thesis
        </span>

        <div className="flex flex-col">
          {LINES.map((line, i) => (
            <Reveal key={line} delay={i * 0.12}>
              <span
                className={cn(
                  "block font-display font-semibold leading-[0.92] tracking-tight text-[11vw] sm:text-7xl lg:text-[6.2rem]",
                  i === 2 ? "text-red" : "text-cream",
                )}
              >
                {line}
              </span>
            </Reveal>
          ))}
        </div>

        <Marginalia rotate={-2} className="self-start text-cream/50">
          a belief about how humanity moves forward.
        </Marginalia>
      </Container>
    </section>
  );
}
