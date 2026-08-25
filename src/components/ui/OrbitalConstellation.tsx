import { cn } from "@/lib/utils";

type Node = {
  label: string;
  x: number;
  y: number;
  /** where the label sits relative to the dot */
  labelDy: number;
  glowR: number;
};

type Spark = { x: number; y: number; r: number; delay: number };
type Dust = { x: number; y: number; r: number; opacity: number; delay: number };

const CENTER = 450;
const RADIUS = 330;
const SPARK_RADIUS = 175;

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
  return { label, x, y, labelDy: y < CENTER ? -22 : 30, glowR: 13 + (seeded(label + "gr") - 0.5) * 6 };
});

// A ring of small unlabeled sparks orbiting inside the main cluster, closer
// to the center and faster — a second layer of motion for depth/parallax
// against the slower outer ring of labeled nodes.
const SPARK_COUNT = 7;
const SPARKS: Spark[] = Array.from({ length: SPARK_COUNT }, (_, i) => {
  const seed = `spark${i}`;
  const baseAngle = (360 / SPARK_COUNT) * i;
  const angle = (baseAngle + (seeded(seed) - 0.5) * 40) * (Math.PI / 180);
  const radius = SPARK_RADIUS + (seeded(seed + "r") - 0.5) * 60;
  return {
    x: Math.round(CENTER + radius * Math.cos(angle)),
    y: Math.round(CENTER + radius * Math.sin(angle)),
    r: 3 + seeded(seed + "s") * 3,
    delay: seeded(seed + "d") * -4,
  };
});

// Faint scattered dust further out — pure texture, no orbit, just a slow
// independent twinkle so the field doesn't read as flat.
const DUST_COUNT = 14;
const DUST: Dust[] = Array.from({ length: DUST_COUNT }, (_, i) => {
  const seed = `dust${i}`;
  const angle = seeded(seed) * 360 * (Math.PI / 180);
  const radius = 360 + seeded(seed + "r") * 90;
  return {
    x: Math.round(CENTER + radius * Math.cos(angle)),
    y: Math.round(CENTER + radius * Math.sin(angle)),
    r: 1 + seeded(seed + "s") * 1.5,
    opacity: 0.15 + seeded(seed + "o") * 0.25,
    delay: seeded(seed + "d") * -6,
  };
});

type OrbitalConstellationProps = {
  className?: string;
  tone?: "ink" | "cream" | "red";
};

/**
 * The fields m33 backs, rendered as a cluster of glowing labeled nodes —
 * the whole group orbits the hero corner as one rigid body, while each
 * label counter-rotates in place so it never reads upside down. A faster
 * inner ring of unlabeled sparks and a field of slow-twinkling dust add
 * depth without competing with the labels for attention.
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
      {/* faint orbit path traces, grounding the ring shapes the nodes travel */}
      <circle cx={CENTER} cy={CENTER} r={RADIUS} stroke={stroke} strokeOpacity="0.07" strokeWidth="1" />
      <circle cx={CENTER} cy={CENTER} r={SPARK_RADIUS} stroke={stroke} strokeOpacity="0.06" strokeWidth="1" />

      {DUST.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill={stroke}
          fillOpacity={d.opacity}
          className="animate-node-glow"
          style={{ animationDelay: `${d.delay}s`, animationDuration: "7s" }}
        />
      ))}

      <g
        className="animate-orbital-slower"
        style={{ transformOrigin: `${CENTER}px ${CENTER}px`, animationDuration: "130s" }}
      >
        {/* thin spokes tying each node back to the shared center */}
        {NODES.map((node) => (
          <line
            key={`spoke-${node.label}`}
            x1={CENTER}
            y1={CENTER}
            x2={node.x}
            y2={node.y}
            stroke={stroke}
            strokeOpacity="0.09"
            strokeWidth="1"
          />
        ))}

        {NODES.map((node, i) => (
          <g
            key={node.label}
            className="animate-orbital-counter"
            style={{ transformOrigin: `${node.x}px ${node.y}px`, animationDuration: "130s" }}
          >
            <circle
              cx={node.x}
              cy={node.y}
              r={node.glowR}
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

      {/* inner ring of unlabeled sparks — faster and counter-rotating for parallax */}
      <g
        className="animate-orbital-slow"
        style={{ transformOrigin: `${CENTER}px ${CENTER}px`, animationDuration: "45s" }}
      >
        {SPARKS.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill={stroke}
            fillOpacity="0.75"
            className="animate-node-glow"
            style={{ animationDelay: `${s.delay}s`, animationDuration: "3s" }}
          />
        ))}
      </g>
    </svg>
  );
}
