import GenerativeCover from "@/components/ui/GenerativeCover";
import { cn } from "@/lib/utils";
import type { EventItem } from "@/lib/eventsStore";

const RADII: Record<string, string> = {
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  none: "rounded-none",
};

export default function EventCover({
  event,
  aspect = "aspect-[4/3]",
  rounded = "md",
  className,
}: {
  event: EventItem;
  aspect?: string;
  rounded?: "md" | "lg" | "xl" | "none";
  className?: string;
}) {
  if (event.coverImage) {
    // Real cover art is a square poster graphic — contain it on its own
    // dark plate instead of cropping it into whatever aspect the caller
    // wants, so the design never gets cut off mid-word.
    return (
      <div
        className={cn("relative aspect-square w-full overflow-hidden bg-ink", RADII[rounded], className)}
      >
        <div className="grain-local" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={event.coverImage}
          alt={event.title}
          className="absolute inset-0 h-full w-full object-contain p-2 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <GenerativeCover seed={event.slug} tone={event.tone} aspect={aspect} rounded={rounded} className={className} />
  );
}
