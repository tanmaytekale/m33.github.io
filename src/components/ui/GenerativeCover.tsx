import { cn } from "@/lib/utils";

const TONES: Record<string, string> = {
  ink: "linear-gradient(155deg, #2c241d 0%, #100d0a 62%, #1c1712 100%)",
  red: "linear-gradient(155deg, #b8402c 0%, #7c2016 60%, #4a130d 100%)",
  cream: "linear-gradient(155deg, #ece3d2 0%, #d8d3c7 60%, #c9c3b6 100%)",
  silver: "linear-gradient(155deg, #d8d3c7 0%, #a9a294 65%, #8b8477 100%)",
};

const RADII: Record<string, string> = {
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  none: "rounded-none",
};

// deterministic hash -> [0,1) generator, seeded so the generated
// composition is stable across renders and builds — no two items look
// alike, but the same item always looks the same.
function seeded(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return function next() {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

type GenerativeCoverProps = {
  seed: string;
  tone?: "ink" | "red" | "cream" | "silver";
  label?: string;
  caption?: string;
  aspect?: string;
  rounded?: "md" | "lg" | "xl" | "none";
  className?: string;
};

/**
 * The site's one honest visual system in place of photography we don't
 * have: a seeded, generative orbital composition. Never pretends to be a
 * photo — reads as a specimen plate / catalog mark instead. Used for
 * builders, projects and events alike so the "no photo content" problem
 * becomes a deliberate identity rather than a placeholder.
 */
export default function GenerativeCover({
  seed,
  tone = "ink",
  label,
  caption,
  aspect = "aspect-[4/5]",
  rounded = "lg",
  className,
}: GenerativeCoverProps) {
  const rand = seeded(seed);
  const isDark = tone === "ink" || tone === "red";
  const fg = isDark ? "#f4efe4" : "#1c1712";
  const mark = tone === "red" ? fg : "#c1503a";
  const ringCount = 2 + Math.floor(rand() * 2);

  const rings = Array.from({ length: ringCount }, () => ({
    rx: 18 + rand() * 26,
    ry: 11 + rand() * 22,
    rotate: rand() * 180,
    opacity: 0.14 + rand() * 0.18,
  }));

  const nodeAngle = rand() * 360;
  const nodeRing = rings[Math.floor(rand() * rings.length)];

  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div
        className={cn("relative overflow-hidden", aspect, RADII[rounded])}
        style={{ background: TONES[tone] }}
      >
        <div className="grain-local" />

        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {rings.map((ring, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="47"
              rx={ring.rx}
              ry={ring.ry}
              fill="none"
              stroke={fg}
              strokeWidth="0.35"
              strokeOpacity={ring.opacity}
              transform={`rotate(${ring.rotate} 50 47)`}
            />
          ))}
          {nodeRing && (
            <circle
              cx={50 + nodeRing.rx * Math.cos((nodeAngle * Math.PI) / 180)}
              cy={47 + nodeRing.ry * Math.sin((nodeAngle * Math.PI) / 180)}
              r="1.15"
              fill={mark}
              fillOpacity={0.9}
            />
          )}
        </svg>

        {label && (
          <span
            className="absolute bottom-4 right-5 font-mono text-[11px] uppercase tracking-wide sm:bottom-5 sm:right-6"
            style={{ color: mark, opacity: 0.75 }}
          >
            {label}
          </span>
        )}
      </div>

      {caption && (
        <figcaption className="flex items-baseline gap-3 px-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-2/60">
          <span className="h-px w-4 bg-red/50" aria-hidden="true" />
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
