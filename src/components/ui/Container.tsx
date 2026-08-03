import { cn } from "@/lib/utils";

export default function Container({
  children,
  className,
  as: Component = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}) {
  return (
    <Component className={cn("mx-auto w-full max-w-[1440px] px-6 sm:px-10 xl:px-16", className)}>
      {children}
    </Component>
  );
}
