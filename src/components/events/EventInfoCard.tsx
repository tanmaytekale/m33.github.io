import { cn } from "@/lib/utils";
import type { EventItem } from "@/lib/eventsStore";

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="h-4 w-4">
      <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
      <path d="M8 3v4M16 3v4M3.5 10h17" strokeLinecap="round" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="h-4 w-4">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="h-4 w-4">
      <path d="M12 21s7-6.5 7-11.5a7 7 0 1 0-14 0C5 14.5 12 21 12 21Z" strokeLinejoin="round" />
      <circle cx="12" cy="9.5" r="2.25" />
    </svg>
  );
}

function InfoRow({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream-2 text-ink-2">
        {icon}
      </span>
      <span className="text-sm leading-snug text-ink-2/85">{children}</span>
    </div>
  );
}

type EventInfoCardProps = {
  event: EventItem;
  /** External register/view link — omit when this card lives inside an already-clickable parent (e.g. a card that links to the event page) to avoid nesting links. */
  ctaHref?: string;
  ctaLabel?: string;
  className?: string;
};

/**
 * A self-contained "when, where, go" panel — the Luma pattern of pairing
 * the event's key facts with the register action in one bordered card,
 * instead of scattering them as inline meta text.
 */
export default function EventInfoCard({ event, ctaHref, ctaLabel, className }: EventInfoCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-2xl border border-line bg-paper p-5 shadow-[0_20px_40px_-28px_rgba(28,23,18,0.35)]",
        className,
      )}
    >
      <InfoRow icon={<CalendarIcon />}>{event.dateLabel}</InfoRow>
      {event.timeRange && <InfoRow icon={<ClockIcon />}>{event.timeRange}</InfoRow>}
      <InfoRow icon={<PinIcon />}>{event.location}</InfoRow>
      {ctaHref && (
        <a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-red px-5 py-3 text-sm font-medium text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-2"
        >
          {ctaLabel}
        </a>
      )}
    </div>
  );
}
