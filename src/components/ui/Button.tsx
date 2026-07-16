import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold tracking-tight transition-all duration-200 ease-out-expo focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const sizes = {
  md: "px-5 py-2.5 min-h-[44px]",
  lg: "px-7 py-3.5 min-h-[52px] text-[0.95rem]",
} as const;

const variants: Record<Variant, string> = {
  primary:
    "bg-forest text-white shadow-sm hover:bg-forest-800 hover:shadow-md active:translate-y-px",
  secondary:
    "border border-navy/15 bg-white text-navy hover:border-navy/30 hover:bg-navy-50",
  ghost: "text-forest hover:text-forest-800",
  light:
    "border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20",
};

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
  withArrow?: boolean;
  className?: string;
}

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  withArrow = false,
  className,
}: ButtonProps) {
  const isExternal = href.startsWith("http");
  const content = (
    <>
      {children}
      {withArrow ? (
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
      ) : null}
    </>
  );
  const classes = cn("group", base, sizes[size], variants[variant], className);

  if (isExternal) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer noopener">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
