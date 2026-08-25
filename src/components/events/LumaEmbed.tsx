import { cn } from "@/lib/utils";

/** Live Luma event widget — RSVP count and details come straight from Luma, no manual upkeep. */
export default function LumaEmbed({
  lumaUrl,
  className,
  height = 460,
  label,
  live = true,
}: {
  lumaUrl: string;
  className?: string;
  height?: number;
  /** Small header strip above the embed, e.g. "Live headcount". Omit for no header. */
  label?: string;
  /** Show a pulsing dot next to the label — for upcoming events, not past ones. */
  live?: boolean;
}) {
  const slug = lumaUrl.replace(/\/+$/, "").split("/").pop();
  if (!slug) return null;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_24px_48px_-28px_rgba(28,23,18,0.35)]",
        className,
      )}
    >
      {label && (
        <div className="flex items-center gap-2 border-b border-line bg-cream-2 px-5 py-3">
          {live && (
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red" />
            </span>
          )}
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-2/60">
            {label}
          </span>
        </div>
      )}
      <iframe
        src={`https://lu.ma/embed/event/${slug}/simple`}
        width="100%"
        height={height}
        frameBorder="0"
        allow="fullscreen"
        loading="lazy"
        title="Event registration on Luma"
        className="block w-full"
      />
    </div>
  );
}
