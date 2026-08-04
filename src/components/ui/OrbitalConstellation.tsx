import { cn } from "@/lib/utils";

type Node = {
  label: string;
  x: number;
  y: number;
  /** where the label sits relative to the dot */
  labelDy: number;
};

const CENTER = 450;
const RADIUS = 330;

// The fields m33 backs, laid out evenly around the shared center — same
// count as the "08 fields we back" line this brand keeps repeating.
const LABELS = ["ROCKETS", "CHIPS", "ENERGY", "BRAINS", "DEFENSE", "CELLS", "SPACE", "ROBOTS"];

// Deterministic hash -> [0,1), so the "chaotic" jitter below is stable
// across server/client renders instead of actually random.
function seeded(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  h = Math.imul(h ^ (h >>> 16), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

const NODES: Node[] = LABELS.map((label, i) => {
  const baseAngle = -90 + (360 / LABELS.length) * i;
  // A little chaotic, not evenly spaced: nudge each node's angle and
  // distance from center off the perfect octagon.
  const angle = (baseAngle + (seeded(label) - 0.5) * 26) * (Math.PI / 180);
  const radius = RADIUS + (seeded(label + "r") - 0.5) * 90;
  const x = Math.round(CENTER + radius * Math.cos(angle));
  const y = Math.round(CENTER + radius * Math.sin(angle));
  return { label, x, y, labelDy: y < CENTER ? -22 : 30 };
});

type OrbitalConstellationProps = {
  className?: string;
  tone?: "ink" | "cream" | "red";
};

/**
 * The fields m33 backs, rendered as a cluster of glowing labeled nodes —
 * the whole group orbits the hero corner as one rigid body, while each
 * label counter-rotates in place so it never reads upside down.
 */
export default function OrbitalConstellation({
  className,
  tone = "cream",
}: OrbitalConstellationProps) {
  const stroke = tone === "cream" ? "#f4efe4" : tone === "red" ? "#9a2b1e" : "#1c1712";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 900 900"
      className={cn("pointer-events-none overflow-visible", className)}
      fill="none"
    >
      <g className="animate-orbital-slower" style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}>
        {NODES.map((node, i) => (
          <g
            key={node.label}
            className="animate-orbital-counter"
            style={{ transformOrigin: `${node.x}px ${node.y}px` }}
          >
            <circle
              cx={node.x}
              cy={node.y}
              r="13"
              fill={stroke}
              className="animate-node-glow"
              style={{ animationDelay: `${i * -0.5}s`, filter: "blur(4px)" }}
            />
            <circle cx={node.x} cy={node.y} r="3.5" fill={stroke} fillOpacity="0.9" />
            <text
              x={node.x}
              y={node.y + node.labelDy}
              textAnchor="middle"
              fill={stroke}
              fillOpacity="0.8"
              fontSize="30"
              letterSpacing="2"
              className="font-mono"
            >
              {node.label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
