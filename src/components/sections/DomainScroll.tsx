"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "@/components/ui/Container";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// GSAP's ScrollTrigger pin reparents DOM nodes into a "pin-spacer" wrapper
// outside React's bookkeeping. Plain useEffect cleanup runs after React's
// own unmount DOM removal, so ctx.revert() undoes that reparenting too
// late and React throws "removeChild: not a child of this node" on route
// change. useLayoutEffect cleanup runs synchronously during the same
// removal pass, in the right order. Falls back to useEffect on the server,
// where useLayoutEffect just warns and does nothing anyway.
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const WORDS = ["ROCKETS", "ROBOTS", "BRAINS", "CHIPS", "CELLS", "???"];
const CAPTIONS = [
  "Launch systems and orbital infrastructure: the stuff that makes us multi-planetary.",
  "Industrial and humanoid machines that extend what a human can do.",
  "Neural implants and interfaces that augment human cognition.",
  "Semiconductors and AI accelerators: the physical floor everything else runs on.",
  "Synthetic biology and precision medicine engineering human health.",
  "The frontier nobody's named yet. Maybe that's you.",
];
const RED = "#9a2b1e";
const DEFAULT_SLOT = 820;
const BG_SPEED = 0.55;

function clamp(min: number, v: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function focusStyles(dist: number) {
  return {
    scale: clamp(0.34, 1 - dist * 0.62, 1),
    opacity: clamp(0.06, 1 - dist * 0.85, 1),
    blur: clamp(0, dist * 10, 11),
  };
}

function captionOpacity(dist: number) {
  return clamp(0, 1 - dist * 3, 1);
}

/**
 * A horizontal film-reel: scroll moves a strip of giant words sideways
 * through a fixed center "gate." Whichever word is passing through the
 * gate is full-size and sharp; everything else recedes — smaller, dimmer,
 * out of focus. A faint second strip drifts behind at a slower speed for
 * depth, a soft light-leak pulses as each word hits center, and a one-line
 * caption surfaces only while its word is in focus.
 */
export default function DomainScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const bgTrackRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const bgWordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const captionRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const glowRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const bgTrack = bgTrackRef.current;
    if (!section || !track || !bgTrack) return;

    const slot = Math.max(560, Math.min(window.innerWidth * 0.9, 980));

    wordRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, {
        xPercent: -50,
        yPercent: -50,
        x: 0,
        left: `calc(50% + ${i * slot}px)`,
      });
    });

    bgWordRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, {
        xPercent: -50,
        yPercent: -50,
        x: 0,
        left: `calc(50% + ${(i + 0.5) * slot}px)`,
      });
    });

    captionRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, {
        xPercent: -50,
        x: 0,
        left: `calc(50% + ${i * slot}px)`,
      });
    });

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: `+=${WORDS.length * 80}%`,
        pin: true,
        scrub: 0.2,
        onUpdate(self) {
          const progress = self.progress * (WORDS.length - 1);
          gsap.set(track, { x: -progress * slot });
          gsap.set(bgTrack, { x: -progress * slot * BG_SPEED });

          wordRefs.current.forEach((el, i) => {
            if (!el) return;
            const dist = Math.abs(i - progress);
            const { scale, opacity, blur } = focusStyles(dist);
            const isMystery = i === WORDS.length - 1;
            gsap.set(el, {
              scale,
              opacity,
              filter: `blur(${blur}px)`,
              color: isMystery && dist < 0.5 ? RED : undefined,
            });

            const caption = captionRefs.current[i];
            if (caption) {
              gsap.set(caption, { opacity: captionOpacity(dist) });
            }
          });

          const distToNearest = Math.abs(progress - Math.round(progress));
          if (glowRef.current) {
            gsap.set(glowRef.current, { opacity: clamp(0, 0.35 - distToNearest * 0.7, 0.35) });
          }

          const idx = Math.round(clamp(0, progress, WORDS.length - 1));
          if (counterRef.current) {
            counterRef.current.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(
              WORDS.length,
            ).padStart(2, "0")}`;
          }
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen overflow-hidden border-t border-line bg-cream"
    >
      {/* soft light-leak that pulses as a word passes dead-center */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
        style={{
          background: "radial-gradient(circle, var(--color-paper) 0%, transparent 70%)",
        }}
      />

      {/* viewfinder gate */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[34vw] max-h-[13rem] w-[78vw] max-w-[34rem] -translate-x-1/2 -translate-y-1/2"
      >
        <span className="absolute left-0 top-0 h-6 w-6 border-l border-t border-ink/25" />
        <span className="absolute right-0 top-0 h-6 w-6 border-r border-t border-ink/25" />
        <span className="absolute bottom-0 left-0 h-6 w-6 border-b border-l border-ink/25" />
        <span className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-ink/25" />
      </div>

      <Container className="relative h-full overflow-hidden">
        {/* background reel — faint, blurred, drifting slower for depth */}
        <div ref={bgTrackRef} className="absolute inset-0" aria-hidden="true">
          {WORDS.map((w, i) => (
            <span
              key={`bg-${w}`}
              ref={(el) => {
                bgWordRefs.current[i] = el;
              }}
              className="absolute top-[calc(50%-8rem)] whitespace-nowrap font-display text-[10vw] font-semibold leading-none tracking-tight text-ink/15 blur-[2px] sm:text-[5.5rem]"
              style={{
                left: `calc(50% + ${(i + 0.5) * DEFAULT_SLOT}px)`,
                transform: "translate(-50%, -50%)",
              }}
            >
              {w}
            </span>
          ))}
        </div>

        <div ref={trackRef} className="absolute inset-0">
          {WORDS.map((w, i) => {
            const { scale, opacity, blur } = focusStyles(i);
            return (
              <span
                key={w}
                ref={(el) => {
                  wordRefs.current[i] = el;
                }}
                className="absolute top-1/2 whitespace-nowrap font-display text-[16vw] font-semibold leading-none tracking-tight text-ink sm:text-[9rem]"
                style={{
                  left: `calc(50% + ${i * DEFAULT_SLOT}px)`,
                  transform: `translate(-50%, -50%) scale(${scale})`,
                  transformOrigin: "center",
                  opacity,
                  filter: `blur(${blur}px)`,
                }}
              >
                {w}
              </span>
            );
          })}

          {WORDS.map((w, i) => (
            <span
              key={`caption-${w}`}
              ref={(el) => {
                captionRefs.current[i] = el;
              }}
              className="absolute top-[calc(50%+7rem)] w-72 whitespace-normal text-center text-sm leading-relaxed text-ink-2/70 sm:w-96 sm:text-base"
              style={{
                left: `calc(50% + ${i * DEFAULT_SLOT}px)`,
                transform: "translate(-50%, 0)",
                opacity: captionOpacity(i),
              }}
            >
              {CAPTIONS[i]}
            </span>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[18%] flex justify-center gap-[6px]"
        >
          {Array.from({ length: 48 }, (_, i) => (
            <span key={i} className="h-3 w-2 rounded-[2px] bg-ink/10" />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[18%] flex justify-center gap-[6px]"
        >
          {Array.from({ length: 48 }, (_, i) => (
            <span key={i} className="h-3 w-2 rounded-[2px] bg-ink/10" />
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-10 z-10 flex items-center justify-between px-6 sm:bottom-12 sm:px-10 xl:px-16">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-2/40">
            The frontier · scroll
          </span>
          <span ref={counterRef} className="font-mono text-xs uppercase tracking-[0.14em] text-ink-2/40">
            01 / 06
          </span>
        </div>
      </Container>
    </section>
  );
}
