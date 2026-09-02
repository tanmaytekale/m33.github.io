import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import OrbitalField from "@/components/ui/OrbitalField";
import OrbitalConstellation from "@/components/ui/OrbitalConstellation";
import RedRule from "@/components/ui/RedRule";
import Marginalia from "@/components/ui/Marginalia";
import { TALLY_FORM_ID } from "@/lib/config";

const HEADLINE = "Community of the Most Ambitious DeepTech Builders";

function AnimatedHeadline({ text }: { text: string }) {
  const words = text.split(" ");
  const children: React.ReactNode[] = [];

  words.forEach((word, i) => {
    if (i > 0) children.push(" ");
    children.push(
      <span
        key={i}
        className="inline-block -mb-[0.2em] overflow-hidden pb-[0.2em] align-bottom"
      >
        <span
          className="word-rise inline-block"
          style={{ animationDelay: `${i * 60}ms` }}
        >
          {word}
        </span>
      </span>,
    );
  });

  return <>{children}</>;
}

export default function Hero() {
  return (
    <section className="bg-red-texture relative flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden py-12 text-cream sm:py-16">
      <Container className="relative flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="flex flex-1 flex-col gap-6">
          <h1 className="max-w-4xl font-display text-[13vw] font-semibold leading-[0.95] tracking-tight text-cream balance sm:text-6xl lg:text-[6.4rem]">
            <AnimatedHeadline text={HEADLINE} />
          </h1>

          <RedRule width="w-32" className="bg-cream" />

          <p className="max-w-xl text-lg leading-relaxed text-cream/80 pretty sm:text-xl">
            A community of super ambitious builders, founders, designers,
            and thinkers brought together to work on the next generation of
            technology for humanity.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button
              tallyOpen={TALLY_FORM_ID}
              size="lg"
              className="bg-cream text-ink hover:bg-ink hover:text-cream"
            >
              Join the community
            </Button>
            <Button
              href="#program"
              variant="secondary"
              size="lg"
              className="border-cream/35 text-cream hover:border-cream hover:text-cream"
            >
              See what&apos;s coming
            </Button>
          </div>

          <Marginalia
            rotate={-2}
            className="max-w-[240px] whitespace-normal self-start text-cream/50 sm:max-w-none sm:whitespace-nowrap"
          >
            also: kardashev type II eventually. we&apos;re at about 0.7 right now.
          </Marginalia>
        </div>

        <div className="pointer-events-none relative mx-auto h-80 w-80 shrink-0 sm:h-[26rem] sm:w-[26rem] lg:mx-0 lg:h-[600px] lg:w-[600px]">
          {/* the star this whole ring system is quietly orbiting — kardashev II, eventually */}
          <div
            aria-hidden="true"
            className="animate-node-glow absolute left-1/2 top-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full blur-lg sm:h-14 sm:w-14 lg:h-16 lg:w-16"
            style={{
              background:
                "radial-gradient(circle, #f4efe4 0%, rgba(244,239,228,0.35) 55%, transparent 75%)",
            }}
          />
          <OrbitalField tone="cream" variant="corner" fast className="absolute inset-0 h-full w-full opacity-60" />
          <OrbitalConstellation tone="cream" className="absolute inset-0 h-full w-full opacity-90" />
        </div>
      </Container>
    </section>
  );
}
