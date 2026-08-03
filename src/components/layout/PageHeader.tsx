import Container from "@/components/ui/Container";
import Tag from "@/components/ui/Tag";
import OrbitalField from "@/components/ui/OrbitalField";
import RedRule from "@/components/ui/RedRule";
import { cn } from "@/lib/utils";

export default function PageHeader({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden border-b border-line py-14 sm:py-20", className)}>
      <OrbitalField
        variant="corner"
        className="pointer-events-none absolute -right-[24%] -top-[30%] h-[700px] w-[700px] opacity-60"
      />
      <Container className="relative flex flex-col gap-7">
        <Tag tone="red">{eyebrow}</Tag>
        <h1 className="max-w-3xl font-display text-5xl leading-[1.02] tracking-tight text-ink balance sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <RedRule />
        {description && (
          <p className="max-w-xl text-lg leading-relaxed text-ink-2/80 pretty">{description}</p>
        )}
      </Container>
    </section>
  );
}
