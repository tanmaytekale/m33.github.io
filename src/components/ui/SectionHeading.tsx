import { cn } from "@/lib/utils";
import Tag from "./Tag";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleClassName,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && <Tag tone="red">{eyebrow}</Tag>}
      <h2
        className={cn(
          "max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-ink balance sm:text-5xl lg:text-6xl",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description && (
        <p className="max-w-xl text-lg leading-relaxed text-ink-2/80 pretty">
          {description}
        </p>
      )}
    </div>
  );
}
