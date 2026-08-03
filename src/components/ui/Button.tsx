import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonBaseProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  disabled?: boolean;
  /** Tally form id — renders as a button that pops the Tally form open. */
  tallyOpen?: string;
};

type ButtonAsLink = ButtonBaseProps & {
  href: string;
  onClick?: () => void;
  type?: never;
};

type ButtonAsButton = ButtonBaseProps & {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit";
};

type ButtonProps = ButtonAsLink | ButtonAsButton;

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red/50 focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:opacity-40";

const sizes = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const variants = {
  primary:
    "bg-red text-cream hover:bg-red-2 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-12px_rgba(122,32,22,0.5)]",
  secondary:
    "bg-transparent text-ink border border-ink/25 hover:border-red hover:text-red hover:-translate-y-0.5",
  ghost: "bg-transparent text-ink hover:text-red px-0",
};

export default function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  href,
  onClick,
  type = "button",
  tallyOpen,
  disabled,
}: ButtonProps) {
  const classes = cn(base, sizes[size], variants[variant], className);

  if (tallyOpen) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={classes}
        data-tally-open={tallyOpen}
        data-tally-layout="modal"
        data-tally-emoji-text="🚀"
        data-tally-emoji-animation="wave"
      >
        {children}
      </button>
    );
  }

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
