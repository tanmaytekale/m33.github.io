import { cn } from "@/lib/utils";

type TagProps = {
  children: React.ReactNode;
  className?: string;
  tone?: "ink" | "red" | "muted";
};

/** Small engineering-inspired annotation, e.g. "Builder #042", "Prototype v0.3". */
export default function Tag({ children, className, tone = "muted" }: TagProps) {
  const colors =
    tone === "red"
      ? "text-red border-red/30"
      : tone === "ink"
        ? "text-ink border-ink/25"
        : "text-ink-2/65 border-red/20";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em]",
        colors,
        className,
      )}
    >
      {children}
    </span>
  );
}
