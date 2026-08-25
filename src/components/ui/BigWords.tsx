import { cn } from "@/lib/utils";
import Container from "@/components/ui/Container";
import OrbitalField from "@/components/ui/OrbitalField";
import Marginalia from "@/components/ui/Marginalia";
import ScrambleText from "@/components/ui/ScrambleText";

type BigWordsProps = {
  lines: string[];
  className?: string;
  tone?: "ink" | "cream";
  align?: "left" | "center";
  /** index of a line to render muted/questioning, e.g. "???" */
  mutedIndex?: number;
  /** index of a line to render in the red accent color */
  redIndex?: number;
  /** index of a line to render in the São Torpes accent font instead of the default display face */
  fontIndex?: number;
  /** a small handwritten aside placed near the type */
  note?: string;
  /** "xl" for 2-4 word statements, "lg" for longer word stacks */
  size?: "xl" | "lg";
  /** decode each line out of scrambled characters, one by one, as the section scrolls into view (and again on hover) */
  scramble?: boolean;
};

/**
 * A typography-as-visual moment — words occupy almost the entire
 * viewport. Used sparingly, once or twice a page at most.
 */
export default function BigWords({
  lines,
  className,
  tone = "ink",
  align = "left",
  mutedIndex,
  redIndex,
  fontIndex,
  note,
  size = "xl",
  scramble = false,
}: BigWordsProps) {
  const sizeClass =
    size === "xl" ? "text-[16vw] sm:text-[10vw] lg:text-[9vw]" : "text-[13vw] sm:text-[6.5vw] lg:text-[5.5vw]";

  return (
    <section className={cn("relative overflow-hidden py-16 sm:py-24", className)}>
      <OrbitalField
        tone={tone === "cream" ? "ink" : "red"}
        variant="center"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-[0.15]"
      />
      <Container className="relative">
        <div className={cn("flex flex-col", align === "center" && "items-center text-center")}>
          {lines.map((line, i) => (
            <span
              key={i}
              className={cn(
                "font-display font-semibold leading-[0.86] tracking-tight",
                sizeClass,
                tone === "cream" ? "text-cream" : "text-ink",
                redIndex === i && "text-red",
                mutedIndex === i && (tone === "cream" ? "text-cream/25" : "text-ink/20"),
                fontIndex === i && "font-sao",
                scramble && "cursor-default transition-transform duration-300 hover:scale-[1.02]",
              )}
            >
              {scramble ? <ScrambleText text={line} delay={i * 220} /> : line}
            </span>
          ))}
        </div>
        {note && (
          <Marginalia
            rotate={-3}
            className={cn(
              "mt-6 block w-fit",
              align === "center" && "mx-auto",
              tone === "cream" ? "text-cream/50" : "text-ink-2/50",
            )}
          >
            {note}
          </Marginalia>
        )}
      </Container>
    </section>
  );
}
