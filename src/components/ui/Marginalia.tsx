import { cn } from "@/lib/utils";

type MarginaliaProps = {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
  tone?: "ink" | "red";
};

/**
 * "m33 marginalia" — a recurring brand device: tiny handwritten-feeling
 * annotations scattered sparingly around the site, as if someone from m33
 * scrawled a note after the page was designed. Use rarely, never in pairs
 * on the same viewport.
 */
export default function Marginalia({
  children,
  className,
  rotate = -3,
  tone = "ink",
}: MarginaliaProps) {
  return (
    <span
      className={cn(
        "pointer-events-none inline-block select-none whitespace-nowrap font-marginalia text-2xl leading-none",
        tone === "red" ? "text-red/80" : "text-ink-2/60",
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
