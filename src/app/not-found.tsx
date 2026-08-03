import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import OrbitalField from "@/components/ui/OrbitalField";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden border-b border-line py-24">
      <OrbitalField
        variant="center"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-70"
      />
      <Container className="relative flex flex-col items-center gap-8 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-red">404</span>
        <h1 className="max-w-2xl font-display text-4xl leading-[1.05] tracking-tight text-ink balance sm:text-6xl">
          This page doesn&apos;t exist yet.
        </h1>
        <p className="max-w-md text-lg leading-relaxed text-ink-2/75">
          Neither did rockets, once.
        </p>
        <Button href="/">Back home</Button>
      </Container>
    </section>
  );
}
