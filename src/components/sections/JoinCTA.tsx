import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import OrbitalField from "@/components/ui/OrbitalField";
import { TALLY_FORM_ID } from "@/lib/config";

export default function JoinCTA() {
  return (
    <section className="bg-red-texture relative overflow-hidden border-t border-line py-20 text-cream sm:py-28">
      <OrbitalField
        tone="cream"
        variant="center"
        strong
        className="pointer-events-none absolute left-1/2 top-1/2 h-[950px] w-[950px] -translate-x-1/2 -translate-y-1/2"
      />
      <Container className="relative flex flex-col items-center gap-8 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-cream/70">
          The community is open now · Point Seven comes later
        </span>
        <h2 className="max-w-3xl font-display text-5xl leading-[1.05] tracking-tight balance sm:text-6xl lg:text-7xl">
          Bad ideas welcome.
          <br />
          Boring ideas aren&apos;t.
        </h2>
        <p className="max-w-lg text-lg leading-relaxed text-cream/80">
          You don&apos;t need a finished pitch to join the room. You just
          need to be building something difficult.
        </p>
        <Button
          tallyOpen={TALLY_FORM_ID}
          size="lg"
          className="mt-2 bg-ink text-cream hover:bg-cream hover:text-ink"
        >
          Join the community
        </Button>
      </Container>
    </section>
  );
}
