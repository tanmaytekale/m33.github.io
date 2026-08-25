import { cn } from "@/lib/utils";

type OrbitalFieldProps = {
  className?: string;
  variant?: "corner" | "center" | "drift";
  tone?: "ink" | "cream" | "red";
  /** Noticeably faster rotation for a hero-style focal placement — every other use stays at the default slow ambient speed. */
  fast?: boolean;
  /** Bolder strokes and brighter nodes for a focal placement — every other use stays at the default quiet texture. */
  strong?: boolean;
};

/**
 * The recurring m33 brand motif: thin orbital paths converging.
 * Purely decorative (aria-hidden) — placed with intent per-section,
 * never tiled as generic background pattern.
 */
export default function OrbitalField({
  className,
  variant = "corner",
  tone = "ink",
  fast = false,
  strong = false,
}: OrbitalFieldProps) {
  const stroke =
    tone === "cream" ? "#f4efe4" : tone === "red" ? "#9a2b1e" : "#1c1712";
  const slowDuration = fast ? "55s" : undefined;
  const slowerDuration = fast ? "80s" : undefined;
  const strokeWidth = strong ? "1.2" : "1";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 900 900"
      className={cn("pointer-events-none overflow-visible", className)}
      fill="none"
    >
      <g opacity={strong ? 0.62 : 0.5}>
        <ellipse
          cx="450"
          cy="450"
          rx="430"
          ry="200"
          stroke={stroke}
          strokeOpacity={strong ? 0.22 : 0.14}
          strokeWidth={strokeWidth}
          className="animate-orbital-slow"
          style={{ transformOrigin: "450px 450px", animationDuration: slowDuration }}
        />
        <ellipse
          cx="450"
          cy="450"
          rx="360"
          ry="360"
          stroke={stroke}
          strokeOpacity={strong ? 0.17 : 0.1}
          strokeWidth={strokeWidth}
          className="animate-orbital-slower"
          style={{ transformOrigin: "450px 450px", animationDuration: slowerDuration }}
        />
        <ellipse
          cx="450"
          cy="450"
          rx="300"
          ry="130"
          stroke={stroke}
          strokeOpacity={strong ? 0.27 : 0.18}
          strokeWidth={strokeWidth}
          className="animate-orbital-slow"
          style={{ transformOrigin: "450px 450px", animationDuration: slowDuration }}
        />
        {fast && (
          <>
            <circle r="5" fill={stroke}>
              <animateMotion
                dur="16s"
                repeatCount="indefinite"
                path="M 880,450 A 430,200 0 1,1 20,450 A 430,200 0 1,1 880,450"
              />
            </circle>
            <circle r="9" fill={stroke} fillOpacity="0.35" style={{ filter: "blur(3px)" }}>
              <animateMotion
                dur="16s"
                repeatCount="indefinite"
                path="M 880,450 A 430,200 0 1,1 20,450 A 430,200 0 1,1 880,450"
              />
            </circle>
            <circle r="4" fill={stroke}>
              <animateMotion
                dur="24s"
                repeatCount="indefinite"
                keyPoints="1;0"
                keyTimes="0;1"
                path="M 450,90 A 360,360 0 1,1 449,90 A 360,360 0 1,1 450,90"
              />
            </circle>
          </>
        )}
        {variant !== "drift" && (
          <ellipse
            cx="450"
            cy="450"
            rx="230"
            ry="230"
            stroke={stroke}
            strokeOpacity={strong ? 0.19 : 0.12}
            strokeWidth={strokeWidth}
            transform="rotate(60 450 450)"
          />
        )}
        {/* nodes: builders converging on the path */}
        <circle cx="880" cy="450" r={strong ? 5 : 4} fill={stroke} fillOpacity={strong ? 0.65 : 0.5} />
        <circle cx="450" cy="90" r={strong ? 4 : 3} fill={stroke} fillOpacity={strong ? 0.5 : 0.35} />
        <circle cx="150" cy="620" r={strong ? 4 : 3} fill={stroke} fillOpacity={strong ? 0.55 : 0.4} />
      </g>
    </svg>
  );
}
