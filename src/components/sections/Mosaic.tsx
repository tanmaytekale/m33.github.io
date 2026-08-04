import Image from "next/image";
import Container from "@/components/ui/Container";
import Marginalia from "@/components/ui/Marginalia";
import { FOUNDERS } from "@/lib/founders";

/** The room, abstracted — the deranged ones who built things that shouldn't have existed yet. */
export default function Mosaic() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-ink py-14 sm:py-20">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-cream/40">
            The room, abstracted
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-cream/25">
            {String(FOUNDERS.length).padStart(2, "0")} / {String(FOUNDERS.length).padStart(2, "0")}
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-2.5 sm:grid sm:grid-cols-5">
          {FOUNDERS.map((founder) => (
            <figure
              key={founder.name}
              className="group relative aspect-square w-[calc((100%-1.25rem)/3)] overflow-hidden rounded-md bg-ink-2 sm:w-auto"
            >
              <Image
                src={founder.src}
                alt={founder.name}
                fill
                sizes="(min-width: 640px) 20vw, 33vw"
                className="object-cover grayscale transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-red/25 mix-blend-multiply" />
              <div className="grain-local" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 px-2.5 py-2.5 sm:px-3 sm:py-3">
                <span className="font-display text-xs font-semibold leading-tight text-cream sm:text-sm">
                  {founder.name}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-cream/55 sm:text-[10px]">
                  {founder.tag}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <Marginalia rotate={2} className="self-end text-cream/40">
          not all of these are real. does it matter?
        </Marginalia>
      </Container>
    </section>
  );
}
