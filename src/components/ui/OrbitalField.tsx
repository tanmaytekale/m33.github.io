import { cn } from "@/lib/utils";

type OrbitalFieldProps = {
  className?: string;
  variant?: "corner" | "center" | "drift";
  tone?: "ink" | "cream" | "red";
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
}: OrbitalFieldProps) {
  const stroke =
    tone === "cream" ? "#f4efe4" : tone === "red" ? "#9a2b1e" : "#1c1712";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 900 900"
      className={cn("pointer-events-none overflow-visible", className)}
      fill="none"
    >
      <g opacity={0.5}>
        <ellipse
          cx="450"
          cy="450"
          rx="430"
          ry="200"
          stroke={stroke}
          strokeOpacity="0.14"
          strokeWidth="1"
          className="animate-orbital-slow"
          style={{ transformOrigin: "450px 450px" }}
        />
        <ellipse
          cx="450"
          cy="450"
          rx="360"
          ry="360"
          stroke={stroke}
          strokeOpacity="0.1"
          strokeWidth="1"
          className="animate-orbital-slower"
          style={{ transformOrigin: "450px 450px" }}
        />
        <ellipse
          cx="450"
          cy="450"
          rx="300"
          ry="130"
          stroke={stroke}
          strokeOpacity="0.18"
          strokeWidth="1"
          className="animate-orbital-slow"
          style={{ transformOrigin: "450px 450px" }}
        />
        {variant !== "drift" && (
          <ellipse
            cx="450"
            cy="450"
            rx="230"
            ry="230"
            stroke={stroke}
            strokeOpacity="0.12"
            strokeWidth="1"
            transform="rotate(60 450 450)"
          />
        )}
        {/* nodes: builders converging on the path */}
        <circle cx="880" cy="450" r="4" fill={stroke} fillOpacity="0.5" />
        <circle cx="450" cy="90" r="3" fill={stroke} fillOpacity="0.35" />
        <circle cx="150" cy="620" r="3" fill={stroke} fillOpacity="0.4" />
      </g>
    </svg>
  );
}
