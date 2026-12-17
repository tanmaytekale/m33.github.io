import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../hooks";

interface Ring {
  readonly rx: number;
  readonly ry: number;
  readonly dur: number;
  /** negative begin offsets (seconds) place nodes at different phases along the ring */
  readonly phases: readonly number[];
}

/** three rings, seven nodes: one node per team. */
const RINGS: readonly Ring[] = [
  { rx: 330, ry: 128, dur: 150, phases: [-20, -95] },
  { rx: 560, ry: 222, dur: 220, phases: [-40, -108, -176] },
  { rx: 800, ry: 330, dur: 300, phases: [-70, -215] },
];

const TILT = -16;
const ellipsePath = (rx: number, ry: number): string =>
  `M ${rx} 0 A ${rx} ${ry} 0 1 1 ${-rx} 0 A ${rx} ${ry} 0 1 1 ${rx} 0`;

/**
 * the pointseven motif: one warehouse at the centre, seven teams on three orbits.
 * drawn with plain svg, hairlines only. nodes pop in once on load, then drift slowly.
 */
export function OrbitField({ className = "orbit" }: { readonly className?: string }) {
  const reduced = usePrefersReducedMotion();
  const svg = useRef<SVGSVGElement>(null);
  let nodeIndex = 0;

  // the nodes drift only while the orbit is on screen; off screen they hold still and cost nothing.
  useEffect(() => {
    const el = svg.current;
    if (el === null || reduced || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      el.classList.toggle("is-off", entries[0]?.isIntersecting !== true);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <svg
      ref={svg}
      className={className}
      viewBox="-720 -450 1440 900"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <g transform={`rotate(${TILT})`}>
        {RINGS.map((ring) => (
          <path key={`r-${ring.rx}`} className="orbit-ring" d={ellipsePath(ring.rx, ring.ry)} />
        ))}
        {/* the warehouse */}
        <g className="orbit-core">
          <rect x="-16" y="-16" width="32" height="32" />
          <path d="M-16 -16 L16 16 M16 -16 L-16 16" />
        </g>
        {RINGS.flatMap((ring) =>
          ring.phases.map((phase) => {
            const i = nodeIndex++;
            const angle = (Math.abs(phase) / ring.dur) * Math.PI * 2;
            const still = `translate(${(ring.rx * Math.cos(angle)).toFixed(1)} ${(ring.ry * Math.sin(angle)).toFixed(1)})`;
            if (reduced) {
              return (
                <g key={`n-${i}`} transform={still}>
                  <g className="orbit-node" style={{ animationDelay: `${0.5 + i * 0.12}s` }}>
                    <circle className="orbit-halo" r="15" />
                    <circle className="orbit-dot" r="5.5" />
                  </g>
                </g>
              );
            }
            // an ellipse drift made of plain rotations, which only repaint the dots:
            // squash a circle by k, spin around the core, step out by rx, spin back, un-squash the dot.
            const k = ring.ry / ring.rx;
            const spin = { animationDuration: `${ring.dur}s`, animationDelay: `${phase}s` };
            return (
              <g key={`n-${i}`} transform={`scale(1 ${k.toFixed(4)})`}>
                <g className="orbit-spin" style={spin}>
                  <g transform={`translate(${ring.rx} 0)`}>
                    <g className="orbit-spin orbit-unspin" style={spin}>
                      <g transform={`scale(1 ${(1 / k).toFixed(4)})`}>
                        <g className="orbit-node" style={{ animationDelay: `${0.5 + i * 0.12}s` }}>
                          <circle className="orbit-halo" r="15" />
                          <circle className="orbit-dot" r="5.5" />
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            );
          }),
        )}
      </g>
    </svg>
  );
}
